import { RoomCategory } from "../../../rooms/domain/types/rooms.types";
import { ReservationStatus } from "../types/reservations.types";

export interface CreateReservationRequestDto {
  roomCategory: RoomCategory;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  guestName: string;
  guestPhone: string;
  notes?: string;
}

export interface ListReservationsQueryDto {
  status?: ReservationStatus;
  roomCategory?: RoomCategory;
}

export interface UpdateReservationStatusRequestDto {
  status: ReservationStatus;
}
