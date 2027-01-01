import { randomUUID } from "node:crypto";
import {
  ListCorporateQuotesQueryDto,
  UpdateCorporateQuoteRequestDto,
} from "../../domain/dto/corporate-quotes-request.dto";
import {
  CorporateQuoteEntity,
  CorporateRoomCategory,
} from "../../domain/types/corporate-quotes.types";

export interface CreateCorporateQuoteRecord {
  companyName: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  roomCount: number;
  roomCategory: CorporateRoomCategory;
  checkIn: string;
  checkOut: string;
  nights: number;
  needsVanParking: boolean;
  vanCount: number;
  needsNfe: boolean;
  notes?: string;
  estimatedBaseTotalBrl: number;
}

export interface CorporateQuoteRepository {
  findAll(filters?: ListCorporateQuotesQueryDto): Promise<CorporateQuoteEntity[]>;
  findById(id: string): Promise<CorporateQuoteEntity | null>;
  create(input: CreateCorporateQuoteRecord): Promise<CorporateQuoteEntity>;
  update(
    id: string,
    input: UpdateCorporateQuoteRequestDto,
  ): Promise<CorporateQuoteEntity | null>;
}

export class InMemoryCorporateQuoteRepository
  implements CorporateQuoteRepository
{
  private readonly items = new Map<string, CorporateQuoteEntity>();

  async findAll(
    filters?: ListCorporateQuotesQueryDto,
  ): Promise<CorporateQuoteEntity[]> {
    const all = Array.from(this.items.values());
    return all.filter((item) => {
      if (filters?.status && item.status !== filters.status) return false;
      if (
        filters?.needsNfe !== undefined &&
        item.needsNfe !== filters.needsNfe
      ) {
        return false;
      }
      if (
        filters?.needsVanParking !== undefined &&
        item.needsVanParking !== filters.needsVanParking
      ) {
        return false;
      }
      return true;
    });
  }

  async findById(id: string): Promise<CorporateQuoteEntity | null> {
    return this.items.get(id) ?? null;
  }

  async create(
    input: CreateCorporateQuoteRecord,
  ): Promise<CorporateQuoteEntity> {
    const now = new Date().toISOString();
    const entity: CorporateQuoteEntity = {
      id: randomUUID(),
      ...input,
      status: "NEW",
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(entity.id, entity);
    return entity;
  }

  async update(
    id: string,
    input: UpdateCorporateQuoteRequestDto,
  ): Promise<CorporateQuoteEntity | null> {
    const existing = this.items.get(id);
    if (!existing) return null;

    const updated: CorporateQuoteEntity = {
      ...existing,
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.quotedTotalBrl !== undefined
        ? { quotedTotalBrl: input.quotedTotalBrl }
        : {}),
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }
}
