import {
  InMemoryRoomRepository,
  RoomRepository,
} from "../rooms/infra/repositories/rooms.repository";
import { ReservationsController } from "./application/controllers/reservations.controller";
import { ReservationsService } from "./application/use-cases/reservations.service";
import {
  InMemoryReservationRepository,
  ReservationRepository,
} from "./infra/repositories/reservations.repository";

export function createReservationsModule(
  roomRepository: RoomRepository = new InMemoryRoomRepository(),
  reservationRepository: ReservationRepository = new InMemoryReservationRepository(),
  now: () => Date = () => new Date(),
) {
  const service = new ReservationsService(
    reservationRepository,
    roomRepository,
    now,
  );
  const controller = new ReservationsController(service);
  return { repository: reservationRepository, service, controller };
}
