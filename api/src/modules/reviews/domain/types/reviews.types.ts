export const REVIEW_TRIAGE_OUTCOMES = [
  "GOOGLE_REDIRECT",
  "INTERNAL_FEEDBACK",
] as const;
export type ReviewTriageOutcome = (typeof REVIEW_TRIAGE_OUTCOMES)[number];

export const REVIEW_STATUSES = [
  "PUBLISHED_TO_GOOGLE",
  "PENDING_MANAGEMENT",
  "RESOLVED",
] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export const GOOGLE_RATING_THRESHOLD = 4;

export interface ReviewEntity {
  id: string;
  reservationId?: string;
  guestName?: string;
  rating: number;
  comment?: string;
  triage: ReviewTriageOutcome;
  status: ReviewStatus;
  resolutionNote?: string;
  createdAt: string;
  updatedAt: string;
}
