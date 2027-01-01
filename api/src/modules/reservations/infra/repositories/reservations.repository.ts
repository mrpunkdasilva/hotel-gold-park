import { randomUUID } from "node:crypto";
import { RoomCategory } from "../../../rooms/domain/types/rooms.types";
import { ListReservationsQueryDto } from "../../domain/dto/reservations-request.dto";
import {
  ReservationEntity,
  ReservationStatus,
} from "../../domain/types/reservations.types";

export interface CreateReservationRecord {
  roomId: string;
  roomCategory: RoomCategory;
  checkIn: string;
  checkOut: string;
  nights: number;
  guestCount: number;
  guestName: string;
  guestPhone: string;
  notes?: string;
  nightlyRateBrl: number;
  estimatedTotalBrl: number;
}

export interface ReservationRepository {
  findAll(filters?: ListReservationsQueryDto): Promise<ReservationEntity[]>;
  findById(id: string): Promise<ReservationEntity | null>;
  create(input: CreateReservationRecord): Promise<ReservationEntity>;
  updateStatus(
    id: string,
    status: ReservationStatus,
  ): Promise<ReservationEntity | null>;
}

export class InMemoryReservationRepository implements ReservationRepository {
  private readonly items = new Map<string, ReservationEntity>();

  async findAll(
    filters?: ListReservationsQueryDto,
  ): Promise<ReservationEntity[]> {
    const all = Array.from(this.items.values());
    return all.filter((item) => {
      if (filters?.status && item.status !== filters.status) return false;
      if (filters?.roomCategory && item.roomCategory !== filters.roomCategory) {
        return false;
      }
      return true;
    });
  }

  async findById(id: string): Promise<ReservationEntity | null> {
    return this.items.get(id) ?? null;
  }

  async create(input: CreateReservationRecord): Promise<ReservationEntity> {
    const now = new Date().toISOString();
    const entity: ReservationEntity = {
      id: randomUUID(),
      ...input,
      status: "PENDING",
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(entity.id, entity);
    return entity;
  }

  async updateStatus(
    id: string,
    status: ReservationStatus,
  ): Promise<ReservationEntity | null> {
    const existing = this.items.get(id);
    if (!existing) return null;

    const updated: ReservationEntity = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }
}
