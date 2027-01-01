import { describe, expect, it } from "vitest";
import { createApiApp } from "../../src/app";
import { ApiErrorEnvelope, ApiSuccessEnvelope } from "../../src/shared/application/http.types";

const ADMIN_HEADERS = { "x-admin-token": "goldpark-admin-dev-token" };
const FIXED_NOW = () => new Date("2027-05-01T12:00:00.000Z");

describe("Hotel Gold Park API — Integration Flows", () => {
  it("handles health check and public rooms listing", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    const health = app.health();
    expect(health.status).toBe(200);
    expect(health.body).toEqual({ data: { status: "ok" } });

    const roomsRes = await app.rooms.controller.list({
      query: { category: "DOUBLE" },
    });
    expect(roomsRes.status).toBe(200);
    const roomsBody = roomsRes.body as ApiSuccessEnvelope<unknown[]>;
    expect(roomsBody.data).toHaveLength(1);
  });

  it("enforces admin authentication on protected /admin endpoints", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    const unauthRoomCreate = await app.rooms.controller.create({
      body: {
        code: "105",
        name: "Quarto Duplo",
        category: "DOUBLE",
        baseRateBrl: 230,
      },
    });
    expect(unauthRoomCreate.status).toBe(401);
    expect((unauthRoomCreate.body as ApiErrorEnvelope).error.code).toBe(
      "UNAUTHORIZED",
    );

    const unauthReservationsList = await app.reservations.controller.list({});
    expect(unauthReservationsList.status).toBe(401);

    const unauthQuotesList = await app.corporateQuotes.controller.list({});
    expect(unauthQuotesList.status).toBe(401);

    const unauthReviewsList = await app.reviews.controller.list({});
    expect(unauthReviewsList.status).toBe(401);
  });

  it("runs full reservation -> admin status lifecycle -> post-checkout review flow", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    // 1. Public guest creates a direct pre-reservation
    const createRes = await app.reservations.controller.create({
      body: {
        roomCategory: "DOUBLE",
        checkIn: "2027-05-15",
        checkOut: "2027-05-17",
        guestCount: 2,
        guestName: "Carlos Silva",
        guestPhone: "(11) 99999-0000",
      },
    });
    expect(createRes.status).toBe(201);
    const created = (createRes.body as ApiSuccessEnvelope<{ id: string }>).data;

    // 2. Admin confirms, checks in, and checks out
    for (const status of ["CONFIRMED", "CHECKED_IN", "CHECKED_OUT"]) {
      const patchRes = await app.reservations.controller.updateStatus({
        headers: ADMIN_HEADERS,
        params: { id: created.id },
        body: { status },
      });
      expect(patchRes.status).toBe(200);
    }

    // 3. Guest submits post-checkout review (rating 2 -> internal feedback)
    const reviewRes = await app.reviews.controller.create({
      body: {
        reservationId: created.id,
        guestName: "Carlos",
        rating: 2,
        comment: "Barulho no corredor à noite.",
      },
    });
    expect(reviewRes.status).toBe(201);
    const review = (
      reviewRes.body as ApiSuccessEnvelope<{
        id: string;
        triage: string;
        googleReviewUrl?: string;
      }>
    ).data;
    expect(review.triage).toBe("INTERNAL_FEEDBACK");
    expect(review.googleReviewUrl).toBeUndefined();

    // 4. Admin resolves internal feedback
    const resolveRes = await app.reviews.controller.resolve({
      headers: ADMIN_HEADERS,
      params: { id: review.id },
      body: { resolutionNote: "Offered discount voucher on next direct stay." },
    });
    expect(resolveRes.status).toBe(200);
  });

  it("returns 400 VALIDATION_ERROR on malformed Zod payloads", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    const invalidQuote = await app.corporateQuotes.controller.create({
      body: {
        companyName: "A",
        roomCount: 0,
        needsVanParking: false,
        vanCount: 2,
      },
    });
    expect(invalidQuote.status).toBe(400);
    const errBody = invalidQuote.body as ApiErrorEnvelope;
    expect(errBody.error.code).toBe("VALIDATION_ERROR");
    expect(errBody.error.details?.length).toBeGreaterThan(0);
  });
});
