import {
  calculateNights,
  formatDateUtc,
  parseIsoDateToUtcMs,
} from "../../../../shared/domain/date-utils";
import {
  ConflictError,
  NotFoundError,
  UnprocessableEntityError,
} from "../../../../shared/domain/errors";
import { ROOM_CAPACITY } from "../../../rooms/domain/types/rooms.types";
import { calculateDirectRateBrl } from "../../../rooms/infra/mappers/rooms.mapper";
import { RoomRepository } from "../../../rooms/infra/repositories/rooms.repository";
import {
  CreateReservationRequestDto,
  ListReservationsQueryDto,
} from "../../domain/dto/reservations-request.dto";
import { ReservationResponseDto } from "../../domain/dto/reservations-response.dto";
import {
  ALLOWED_RESERVATION_TRANSITIONS,
  ReservationStatus,
} from "../../domain/types/reservations.types";
import { ReservationMapper } from "../../infra/mappers/reservations.mapper";
import { ReservationRepository } from "../../infra/repositories/reservations.repository";

export class ReservationsService {
  constructor(
    private readonly reservationRepository: ReservationRepository,
    private readonly roomRepository: RoomRepository,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async createPreReservation(
    input: CreateReservationRequestDto,
  ): Promise<ReservationResponseDto> {
    const todayIso = formatDateUtc(this.now());
    const todayMs = parseIsoDateToUtcMs(todayIso);
    const checkInMs = parseIsoDateToUtcMs(input.checkIn);

    if (checkInMs < todayMs) {
      throw new UnprocessableEntityError(
        "Check-in date cannot be in the past.",
        [{ field: "checkIn", message: "Must be today or a future date." }],
      );
    }

    const nights = calculateNights(input.checkIn, input.checkOut);
    const maxCapacity = ROOM_CAPACITY[input.roomCategory];

    if (input.guestCount > maxCapacity) {
      throw new UnprocessableEntityError(
        `Room category '${input.roomCategory}' supports at most ${maxCapacity} guests.`,
        [
          {
            field: "guestCount",
            message: `Exceeds maximum capacity of ${maxCapacity} for ${input.roomCategory}.`,
          },
        ],
      );
    }

    const availableRooms = await this.roomRepository.findAvailableByCategory(
      input.roomCategory,
    );
    const selectedRoom = availableRooms[0];
    if (!selectedRoom) {
      throw new ConflictError(
        `No available rooms found for category '${input.roomCategory}'.`,
      );
    }

    const nightlyRateBrl = calculateDirectRateBrl(selectedRoom.baseRateBrl);
    const estimatedTotalBrl = Math.round(nights * nightlyRateBrl * 100) / 100;

    const created = await this.reservationRepository.create({
      roomId: selectedRoom.id,
      roomCategory: input.roomCategory,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      nights,
      guestCount: input.guestCount,
      guestName: input.guestName,
      guestPhone: input.guestPhone,
      notes: input.notes,
      nightlyRateBrl,
      estimatedTotalBrl,
    });

    return ReservationMapper.toResponseDto(created);
  }

  async listReservations(
    filters?: ListReservationsQueryDto,
  ): Promise<ReservationResponseDto[]> {
    const items = await this.reservationRepository.findAll(filters);
    return items.map(ReservationMapper.toResponseDto);
  }

  async getReservationById(id: string): Promise<ReservationResponseDto> {
    const item = await this.reservationRepository.findById(id);
    if (!item) {
      throw new NotFoundError(`Reservation '${id}' was not found.`);
    }
    return ReservationMapper.toResponseDto(item);
  }

  async updateReservationStatus(
    id: string,
    nextStatus: ReservationStatus,
  ): Promise<ReservationResponseDto> {
    const existing = await this.reservationRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Reservation '${id}' was not found.`);
    }

    const allowed = ALLOWED_RESERVATION_TRANSITIONS[existing.status];
    if (!allowed.includes(nextStatus)) {
      throw new ConflictError(
        `Cannot transition reservation from '${existing.status}' to '${nextStatus}'.`,
      );
    }

    const updated = await this.reservationRepository.updateStatus(id, nextStatus);
    if (!updated) {
      throw new NotFoundError(`Reservation '${id}' was not found.`);
    }

    return ReservationMapper.toResponseDto(updated);
  }
}
