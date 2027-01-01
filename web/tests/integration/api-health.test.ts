import { describe, expect, it } from "vitest";
import { GET as healthGet } from "@/app/api/health/route";
import {
  GET as v1Get,
  POST as v1Post,
} from "@/app/api/v1/[...segments]/route";

describe("Next.js API Route Handlers integration", () => {
  it("returns 200 on GET /api/health and lists public rooms", async () => {
    const healthRes = await healthGet(new Request("http://localhost/api/health"));
    expect(healthRes.status).toBe(200);
    expect(await healthRes.json()).toEqual({ data: { status: "ok" } });

    const roomsRes = await v1Get(new Request("http://localhost/api/v1/rooms"), {
      params: Promise.resolve({ segments: ["rooms"] }),
    });
    expect(roomsRes.status).toBe(200);
    const roomsJson = (await roomsRes.json()) as { data: unknown[] };
    expect(roomsJson.data.length).toBeGreaterThanOrEqual(2);
  });

  it("creates public reservation, corporate quote, and review, and protects admin routes", async () => {
    const unauthRes = await v1Get(new Request("http://localhost/api/v1/reservations"), {
      params: Promise.resolve({ segments: ["reservations"] }),
    });
    expect(unauthRes.status).toBe(401);

    const checkIn = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
    const checkOut = new Date(Date.now() + 4 * 86_400_000).toISOString().slice(0, 10);

    const resCreate = await v1Post(
      new Request("http://localhost/api/v1/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          roomCategory: "DOUBLE",
          checkIn,
          checkOut,
          guestCount: 2,
          guestName: "Teste Integração",
          guestPhone: "(11) 98147-3600",
        }),
      }),
      { params: Promise.resolve({ segments: ["reservations"] }) },
    );
    expect(resCreate.status).toBe(201);

    const quoteCreate = await v1Post(
      new Request("http://localhost/api/v1/corporate-quotes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          companyName: "Empresa Teste",
          contactName: "Ana",
          contactPhone: "(11) 98888-1111",
          roomCount: 2,
          roomCategory: "MIXED",
          checkIn,
          checkOut,
          needsVanParking: true,
          needsNfe: true,
        }),
      }),
      { params: Promise.resolve({ segments: ["corporate-quotes"] }) },
    );
    expect(quoteCreate.status).toBe(201);

    const reviewCreate = await v1Post(
      new Request("http://localhost/api/v1/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rating: 5,
        }),
      }),
      { params: Promise.resolve({ segments: ["reviews"] }) },
    );
    expect(reviewCreate.status).toBe(201);

    const adminToken = process.env.ADMIN_API_TOKEN ?? "goldpark-admin-dev-token";
    const authRes = await v1Get(
      new Request("http://localhost/api/v1/reservations", {
        headers: { "x-admin-token": adminToken },
      }),
      { params: Promise.resolve({ segments: ["reservations"] }) },
    );
    expect(authRes.status).toBe(200);
  });
});
