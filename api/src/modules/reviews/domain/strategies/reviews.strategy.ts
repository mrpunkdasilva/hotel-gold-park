import { z } from "zod";
import { ZodValidationStrategy } from "../../../../shared/domain/validation.strategy";
import { REVIEW_STATUSES, REVIEW_TRIAGE_OUTCOMES } from "../types/reviews.types";

const createReviewSchema = z.object({
  reservationId: z.string().trim().min(1).max(80).optional(),
  guestName: z.string().trim().min(2).max(80).optional(),
  rating: z
    .number()
    .int("Rating must be an integer between 1 and 5.")
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating must be at most 5."),
  comment: z.string().trim().max(1000).optional(),
});

const listReviewsSchema = z.object({
  triage: z.enum(REVIEW_TRIAGE_OUTCOMES).optional(),
  status: z.enum(REVIEW_STATUSES).optional(),
});

const resolveReviewSchema = z.object({
  resolutionNote: z.string().trim().max(500).optional(),
});

export const createReviewStrategy = new ZodValidationStrategy(
  createReviewSchema,
  "Invalid review payload.",
);

export const listReviewsStrategy = new ZodValidationStrategy(
  listReviewsSchema,
  "Invalid review filter parameters.",
);

export const resolveReviewStrategy = new ZodValidationStrategy(
  resolveReviewSchema,
  "Invalid review resolution payload.",
);
