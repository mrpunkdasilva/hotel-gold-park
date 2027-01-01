import { describe, expect, it } from "vitest";
import { createApiApp } from "../../src/app";
import { ApiSuccessEnvelope } from "../../src/shared/application/http.types";

const ADMIN_HEADERS = { "x-admin-token": "goldpark-admin-dev-token" };
const FIXED_NOW = () => new Date("2027-05-01T12:00:00.000Z");

describe("API Contract & LGPD Minimization", () => {
  it("enforces explicit response allowlist on rooms (never leaks internalNotes)", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    const created = await app.rooms.controller.create({
      headers: ADMIN_HEADERS,
      body: {
        code: "205",
        name: "Quarto Triplo Superior",
        category: "TRIPLE",
        baseRateBrl: 310,
        internalNotes: "Sensitive maintenance note",
      },
    });

    expect(created.status).toBe(201);
    const data = (created.body as ApiSuccessEnvelope<Record<string, unknown>>)
      .data;

    expect(Object.keys(data).sort()).toEqual([
      "amenities",
      "baseRateBrl",
      "category",
      "code",
      "directRateBrl",
      "id",
      "maxGuests",
      "name",
      "status",
      "updatedAt",
    ]);
    expect(data).not.toHaveProperty("internalNotes");
    expect(data).not.toHaveProperty("createdAt");
  });

  it("enforces standard { data } and { error } envelopes across all modules", async () => {
    const app = createApiApp({ now: FIXED_NOW });

    const quoteRes = await app.corporateQuotes.controller.create({
      body: {
        companyName: "Construtora Paulista",
        contactName: "Roberto",
        contactPhone: "(11) 98888-7777",
        roomCount: 3,
        roomCategory: "MIXED",
        checkIn: "2027-05-20",
        checkOut: "2027-05-22",
        needsVanParking: true,
        vanCount: 1,
        needsNfe: true,
      },
    });
    expect(quoteRes.status).toBe(201);
    expect(quoteRes.body).toHaveProperty("data");

    const notFoundRes = await app.rooms.controller.getById({
      params: { id: "missing-id" },
    });
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Room 'missing-id' was not found.",
      },
    });
  });
});
