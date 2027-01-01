import {
  HttpRequest,
  HttpResponse,
  ok,
  requireAdminAuth,
  toErrorResponse,
} from "../../../../shared/application/http.types";
import { NotFoundError } from "../../../../shared/domain/errors";
import {
  createRoomStrategy,
  listRoomsStrategy,
  updateRoomStrategy,
} from "../../domain/strategies/rooms.strategy";
import { RoomsService } from "../use-cases/rooms.service";

export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  async list(req: HttpRequest): Promise<HttpResponse> {
    try {
      const filters = listRoomsStrategy.validate(req.query ?? {});
      const rooms = await this.roomsService.listRooms(filters);
      return ok(rooms, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async getById(req: HttpRequest): Promise<HttpResponse> {
    try {
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Room id is required.");
      const room = await this.roomsService.getRoomById(id);
      return ok(room, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async create(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const dto = createRoomStrategy.validate(req.body);
      const created = await this.roomsService.createRoom(dto);
      return ok(created, 201);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async update(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Room id is required.");
      const dto = updateRoomStrategy.validate(req.body);
      const updated = await this.roomsService.updateRoom(id, dto);
      return ok(updated, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }
}
