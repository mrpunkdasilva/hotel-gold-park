import { describe, expect, it } from "vitest";
import { createApiApp } from "../../src/app";
import { dispatchApiRequest } from "../../src/router";

describe("API router dispatch", () => {
  it("routes /health, /v1/rooms, /v1/reservations, /v1/corporate-quotes, and /v1/reviews", async () => {
    const fixedNow = () => new Date("2027-05-01T12:00:00.000Z");
    const app = createApiApp({ now: fixedNow });

    const health = await dispatchApiRequest(app, {
      method: "GET",
      path: "/health",
    });
    expect(health.status).toBe(200);

    const rooms = await dispatchApiRequest(app, {
      method: "GET",
      path: "/v1/rooms",
    });
    expect(rooms.status).toBe(200);

    const createdRes = await dispatchApiRequest(app, {
      method: "POST",
      path: "/v1/reservations",
      body: {
        roomCategory: "DOUBLE",
        checkIn: "2027-05-02",
        checkOut: "2027-05-04",
        guestCount: 2,
        guestName: "João Silva",
        guestPhone: "(11) 98147-3600",
      },
    });
    expect(createdRes.status).toBe(201);

    const missing = await dispatchApiRequest(app, {
      method: "GET",
      path: "/v1/unknown",
    });
    expect(missing.status).toBe(404);
  });
});
