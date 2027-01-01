import { RoomCategory, RoomStatus } from "../types/rooms.types";

export interface ListRoomsQueryDto {
  category?: RoomCategory;
  status?: RoomStatus;
}

export interface CreateRoomRequestDto {
  code: string;
  name: string;
  category: RoomCategory;
  baseRateBrl: number;
  status?: RoomStatus;
  amenities?: string[];
  internalNotes?: string;
}

export interface UpdateRoomRequestDto {
  name?: string;
  baseRateBrl?: number;
  status?: RoomStatus;
  amenities?: string[];
  internalNotes?: string;
}
