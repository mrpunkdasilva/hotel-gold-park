import { RoomCategory } from "../../../rooms/domain/types/rooms.types";
import { ReservationStatus } from "../types/reservations.types";

export interface ReservationResponseDto {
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
  whatsappMessage: string;
  whatsappUrl: string;
  createdAt: string;
  updatedAt: string;
}
