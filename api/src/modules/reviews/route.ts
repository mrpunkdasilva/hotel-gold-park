import { ReviewsController } from "./application/controllers/reviews.controller";
import { ReviewsService } from "./application/use-cases/reviews.service";
import {
  InMemoryReviewRepository,
  ReviewRepository,
} from "./infra/repositories/reviews.repository";

export function createReviewsModule(
  repository: ReviewRepository = new InMemoryReviewRepository(),
) {
  const service = new ReviewsService(repository);
  const controller = new ReviewsController(service);
  return { repository, service, controller };
}
