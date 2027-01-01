import { ReviewStatus, ReviewTriageOutcome } from "../types/reviews.types";

export interface CreateReviewRequestDto {
  reservationId?: string;
  guestName?: string;
  rating: number;
  comment?: string;
}

export interface ListReviewsQueryDto {
  triage?: ReviewTriageOutcome;
  status?: ReviewStatus;
}

export interface ResolveReviewRequestDto {
  resolutionNote?: string;
}
