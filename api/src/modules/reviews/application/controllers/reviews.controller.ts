import {
  HttpRequest,
  HttpResponse,
  ok,
  requireAdminAuth,
  toErrorResponse,
} from "../../../../shared/application/http.types";
import { NotFoundError } from "../../../../shared/domain/errors";
import {
  createReviewStrategy,
  listReviewsStrategy,
  resolveReviewStrategy,
} from "../../domain/strategies/reviews.strategy";
import { ReviewsService } from "../use-cases/reviews.service";

export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  async create(req: HttpRequest): Promise<HttpResponse> {
    try {
      const dto = createReviewStrategy.validate(req.body);
      const created = await this.reviewsService.submitReview(dto);
      return ok(created, 201);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async list(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const filters = listReviewsStrategy.validate(req.query ?? {});
      const items = await this.reviewsService.listReviews(filters);
      return ok(items, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async resolve(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Review id is required.");
      const dto = resolveReviewStrategy.validate(req.body ?? {});
      const resolved = await this.reviewsService.resolveInternalFeedback(id, dto);
      return ok(resolved, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }
}
