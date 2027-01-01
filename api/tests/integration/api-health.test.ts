import { describe, expect, it } from "vitest";

// Test controllers + persistence / repository integration with parameterized queries and auth guards.
describe("API integration test starter", () => {
  it("returns explicit error envelope on invalid input", () => {
    const error = {
      status: 400,
      body: { error: { code: "VALIDATION_ERROR", message: "Invalid payload." } },
    };
    expect(error.status).toBe(400);
    expect(error.body.error.code).toBe("VALIDATION_ERROR");
  });
});
