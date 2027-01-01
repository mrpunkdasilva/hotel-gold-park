import { describe, expect, it } from "vitest";
import {
  ReviewsService,
  determineReviewTriage,
} from "../../src/modules/reviews/application/use-cases/reviews.service";
import { InMemoryReviewRepository } from "../../src/modules/reviews/infra/repositories/reviews.repository";
import { ConflictError } from "../../src/shared/domain/errors";

describe("ReviewsService & triage rules", () => {
  it("triages ratings 4 and 5 to GOOGLE_REDIRECT with googleReviewUrl", async () => {
    expect(determineReviewTriage(4).triage).toBe("GOOGLE_REDIRECT");
    expect(determineReviewTriage(5).triage).toBe("GOOGLE_REDIRECT");

    const service = new ReviewsService(new InMemoryReviewRepository());
    const review = await service.submitReview({
      rating: 5,
      guestName: "Fernanda",
      comment: "Ótimo café da manhã e atendimento!",
    });

    expect(review.triage).toBe("GOOGLE_REDIRECT");
    expect(review.status).toBe("PUBLISHED_TO_GOOGLE");
    expect(review.googleReviewUrl).toContain("http");
  });

  it("triages ratings 1, 2, and 3 to INTERNAL_FEEDBACK without googleReviewUrl", async () => {
    for (const rating of [1, 2, 3]) {
      expect(determineReviewTriage(rating).triage).toBe("INTERNAL_FEEDBACK");
    }

    const service = new ReviewsService(new InMemoryReviewRepository());
    const review = await service.submitReview({
      rating: 2,
      comment: "Chuveiro demorou para esquentar.",
    });

    expect(review.triage).toBe("INTERNAL_FEEDBACK");
    expect(review.status).toBe("PENDING_MANAGEMENT");
    expect(review.googleReviewUrl).toBeUndefined();
  });

  it("allows management to resolve internal feedback, but rejects resolving Google redirects", async () => {
    const service = new ReviewsService(new InMemoryReviewRepository());

    const internal = await service.submitReview({
      rating: 3,
      comment: "Wi-Fi oscilou no quarto 201.",
    });
    const resolved = await service.resolveInternalFeedback(internal.id, {
      resolutionNote: "Router reset and guest contacted.",
    });

    expect(resolved.status).toBe("RESOLVED");
    expect(resolved.resolutionNote).toBe("Router reset and guest contacted.");

    const google = await service.submitReview({ rating: 5 });
    await expect(
      service.resolveInternalFeedback(google.id, {
        resolutionNote: "Should fail",
      }),
    ).rejects.toThrow(ConflictError);
  });
});
