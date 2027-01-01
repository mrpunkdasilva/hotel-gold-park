import { randomUUID } from "node:crypto";
import { ListReviewsQueryDto } from "../../domain/dto/reviews-request.dto";
import {
  ReviewEntity,
  ReviewStatus,
  ReviewTriageOutcome,
} from "../../domain/types/reviews.types";

export interface CreateReviewRecord {
  reservationId?: string;
  guestName?: string;
  rating: number;
  comment?: string;
  triage: ReviewTriageOutcome;
  status: ReviewStatus;
}

export interface ReviewRepository {
  findAll(filters?: ListReviewsQueryDto): Promise<ReviewEntity[]>;
  findById(id: string): Promise<ReviewEntity | null>;
  create(input: CreateReviewRecord): Promise<ReviewEntity>;
  resolve(id: string, resolutionNote?: string): Promise<ReviewEntity | null>;
}

export class InMemoryReviewRepository implements ReviewRepository {
  private readonly items = new Map<string, ReviewEntity>();

  async findAll(filters?: ListReviewsQueryDto): Promise<ReviewEntity[]> {
    const all = Array.from(this.items.values());
    return all.filter((item) => {
      if (filters?.triage && item.triage !== filters.triage) return false;
      if (filters?.status && item.status !== filters.status) return false;
      return true;
    });
  }

  async findById(id: string): Promise<ReviewEntity | null> {
    return this.items.get(id) ?? null;
  }

  async create(input: CreateReviewRecord): Promise<ReviewEntity> {
    const now = new Date().toISOString();
    const entity: ReviewEntity = {
      id: randomUUID(),
      ...input,
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(entity.id, entity);
    return entity;
  }

  async resolve(
    id: string,
    resolutionNote?: string,
  ): Promise<ReviewEntity | null> {
    const existing = this.items.get(id);
    if (!existing) return null;

    const updated: ReviewEntity = {
      ...existing,
      status: "RESOLVED",
      ...(resolutionNote !== undefined ? { resolutionNote } : {}),
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }
}
