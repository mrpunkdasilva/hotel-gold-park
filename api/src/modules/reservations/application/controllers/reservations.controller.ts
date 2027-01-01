import {
  HttpRequest,
  HttpResponse,
  ok,
  requireAdminAuth,
  toErrorResponse,
} from "../../../../shared/application/http.types";
import { NotFoundError } from "../../../../shared/domain/errors";
import {
  createReservationStrategy,
  listReservationsStrategy,
  updateReservationStatusStrategy,
} from "../../domain/strategies/reservations.strategy";
import { ReservationsService } from "../use-cases/reservations.service";

export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  async create(req: HttpRequest): Promise<HttpResponse> {
    try {
      const dto = createReservationStrategy.validate(req.body);
      const created = await this.reservationsService.createPreReservation(dto);
      return ok(created, 201);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async list(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const filters = listReservationsStrategy.validate(req.query ?? {});
      const items = await this.reservationsService.listReservations(filters);
      return ok(items, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async getById(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Reservation id is required.");
      const item = await this.reservationsService.getReservationById(id);
      return ok(item, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async updateStatus(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Reservation id is required.");
      const dto = updateReservationStatusStrategy.validate(req.body);
      const updated = await this.reservationsService.updateReservationStatus(
        id,
        dto.status,
      );
      return ok(updated, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }
}
