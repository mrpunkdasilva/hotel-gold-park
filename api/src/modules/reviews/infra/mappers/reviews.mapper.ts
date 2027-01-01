import { ReviewResponseDto } from "../../domain/dto/reviews-response.dto";
import { ReviewEntity } from "../../domain/types/reviews.types";

const DEFAULT_GOOGLE_REVIEW_URL = "https://g.page/r/hotel-gold-park/review";

export class ReviewMapper {
  static toResponseDto(
    entity: ReviewEntity,
    googleReviewUrl: string = process.env.GOOGLE_REVIEWS_URL ??
      DEFAULT_GOOGLE_REVIEW_URL,
  ): ReviewResponseDto {
    return {
      id: entity.id,
      ...(entity.reservationId ? { reservationId: entity.reservationId } : {}),
      ...(entity.guestName ? { guestName: entity.guestName } : {}),
      rating: entity.rating,
      ...(entity.comment ? { comment: entity.comment } : {}),
      triage: entity.triage,
      status: entity.status,
      ...(entity.triage === "GOOGLE_REDIRECT" ? { googleReviewUrl } : {}),
      ...(entity.resolutionNote
        ? { resolutionNote: entity.resolutionNote }
        : {}),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
