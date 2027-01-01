import { RoomCategory } from "../../../rooms/domain/types/rooms.types";

export const RESERVATION_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "CHECKED_IN",
  "CHECKED_OUT",
  "CANCELLED",
] as const;
export type ReservationStatus = (typeof RESERVATION_STATUSES)[number];

export const ALLOWED_RESERVATION_TRANSITIONS: Record<
  ReservationStatus,
  readonly ReservationStatus[]
> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["CHECKED_IN", "CANCELLED"],
  CHECKED_IN: ["CHECKED_OUT"],
  CHECKED_OUT: [],
  CANCELLED: [],
};

export const HOTEL_WHATSAPP_NUMBER = "5511981473600";

export interface ReservationEntity {
  id: string;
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
  status: ReservationStatus;
  createdAt: string;
  updatedAt: string;
}
