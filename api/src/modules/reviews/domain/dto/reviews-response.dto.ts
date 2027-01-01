import { ReviewStatus, ReviewTriageOutcome } from "../types/reviews.types";

export interface ReviewResponseDto {
  id: string;
  reservationId?: string;
  guestName?: string;
  rating: number;
  comment?: string;
  triage: ReviewTriageOutcome;
  status: ReviewStatus;
  googleReviewUrl?: string;
  resolutionNote?: string;
  createdAt: string;
  updatedAt: string;
}
