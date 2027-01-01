export const ROOM_CATEGORIES = ["DOUBLE", "TRIPLE"] as const;
export type RoomCategory = (typeof ROOM_CATEGORIES)[number];

export const ROOM_STATUSES = ["AVAILABLE", "OCCUPIED", "MAINTENANCE"] as const;
export type RoomStatus = (typeof ROOM_STATUSES)[number];

export const ROOM_CAPACITY: Record<RoomCategory, number> = {
  DOUBLE: 2,
  TRIPLE: 3,
};

export const DIRECT_BOOKING_DISCOUNT_RATE = 0.1; // 10% direct rate advantage vs. OTA

export interface RoomEntity {
  id: string;
  code: string;
  name: string;
  category: RoomCategory;
  maxGuests: number;
  baseRateBrl: number;
  status: RoomStatus;
  amenities: string[];
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}
