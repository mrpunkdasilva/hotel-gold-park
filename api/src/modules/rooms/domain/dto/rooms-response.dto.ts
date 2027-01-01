import { RoomCategory, RoomStatus } from "../types/rooms.types";

export interface RoomResponseDto {
  id: string;
  code: string;
  name: string;
  category: RoomCategory;
  maxGuests: number;
  baseRateBrl: number;
  directRateBrl: number;
  status: RoomStatus;
  amenities: string[];
  updatedAt: string;
}
