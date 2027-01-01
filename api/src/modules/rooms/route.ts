import { RoomsController } from "./application/controllers/rooms.controller";
import { RoomsService } from "./application/use-cases/rooms.service";
import {
  InMemoryRoomRepository,
  RoomRepository,
} from "./infra/repositories/rooms.repository";

export function createRoomsModule(
  repository: RoomRepository = new InMemoryRoomRepository(),
) {
  const service = new RoomsService(repository);
  const controller = new RoomsController(service);
  return { repository, service, controller };
}
