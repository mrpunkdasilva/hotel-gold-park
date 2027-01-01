import { ConflictError, NotFoundError } from "../../../../shared/domain/errors";
import {
  CreateReviewRequestDto,
  ListReviewsQueryDto,
  ResolveReviewRequestDto,
} from "../../domain/dto/reviews-request.dto";
import { ReviewResponseDto } from "../../domain/dto/reviews-response.dto";
import {
  GOOGLE_RATING_THRESHOLD,
  ReviewStatus,
  ReviewTriageOutcome,
} from "../../domain/types/reviews.types";
import { ReviewMapper } from "../../infra/mappers/reviews.mapper";
import { ReviewRepository } from "../../infra/repositories/reviews.repository";

export function determineReviewTriage(rating: number): {
  triage: ReviewTriageOutcome;
  status: ReviewStatus;
} {
  if (rating >= GOOGLE_RATING_THRESHOLD) {
    return {
      triage: "GOOGLE_REDIRECT",
      status: "PUBLISHED_TO_GOOGLE",
    };
  }
  return {
    triage: "INTERNAL_FEEDBACK",
    status: "PENDING_MANAGEMENT",
  };
}

export class ReviewsService {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  async submitReview(
    input: CreateReviewRequestDto,
  ): Promise<ReviewResponseDto> {
    const { triage, status } = determineReviewTriage(input.rating);

    const created = await this.reviewRepository.create({
      reservationId: input.reservationId,
      guestName: input.guestName,
      rating: input.rating,
      comment: input.comment,
      triage,
      status,
    });

    return ReviewMapper.toResponseDto(created);
  }

  async listReviews(
    filters?: ListReviewsQueryDto,
  ): Promise<ReviewResponseDto[]> {
    const items = await this.reviewRepository.findAll(filters);
    return items.map((item) => ReviewMapper.toResponseDto(item));
  }

  async resolveInternalFeedback(
    id: string,
    input: ResolveReviewRequestDto,
  ): Promise<ReviewResponseDto> {
    const existing = await this.reviewRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Review '${id}' was not found.`);
    }

    if (existing.triage !== "INTERNAL_FEEDBACK") {
      throw new ConflictError(
        "Only internal feedback reviews (rating <= 3) can be resolved.",
      );
    }

    const updated = await this.reviewRepository.resolve(id, input.resolutionNote);
    if (!updated) {
      throw new NotFoundError(`Review '${id}' was not found.`);
    }

    return ReviewMapper.toResponseDto(updated);
  }
}
