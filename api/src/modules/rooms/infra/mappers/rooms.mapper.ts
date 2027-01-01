import { RoomResponseDto } from "../../domain/dto/rooms-response.dto";
import {
  DIRECT_BOOKING_DISCOUNT_RATE,
  RoomEntity,
} from "../../domain/types/rooms.types";

export function calculateDirectRateBrl(baseRateBrl: number): number {
  return Math.round(baseRateBrl * (1 - DIRECT_BOOKING_DISCOUNT_RATE) * 100) / 100;
}

export class RoomMapper {
  static toResponseDto(entity: RoomEntity): RoomResponseDto {
    // Explicit allowlist: internalNotes and createdAt are excluded from public DTOs
    return {
      id: entity.id,
      code: entity.code,
      name: entity.name,
      category: entity.category,
      maxGuests: entity.maxGuests,
      baseRateBrl: entity.baseRateBrl,
      directRateBrl: calculateDirectRateBrl(entity.baseRateBrl),
      status: entity.status,
      amenities: [...entity.amenities],
      updatedAt: entity.updatedAt,
    };
  }
}
