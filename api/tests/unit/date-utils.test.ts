import { describe, expect, it } from "vitest";
import {
  calculateNights,
  formatIsoToBrDate,
  parseIsoDateToUtcMs,
} from "../../src/shared/domain/date-utils";
import { UnprocessableEntityError } from "../../src/shared/domain/errors";

describe("date-utils", () => {
  it("parses valid ISO dates to UTC midnight", () => {
    const ms = parseIsoDateToUtcMs("2027-05-15");
    expect(new Date(ms).toISOString()).toBe("2027-05-15T00:00:00.000Z");
  });

  it("rejects invalid calendar dates such as 2027-02-30", () => {
    expect(() => parseIsoDateToUtcMs("2027-02-30")).toThrow(
      UnprocessableEntityError,
    );
  });

  it("calculates daily night count between checkIn and checkOut", () => {
    expect(calculateNights("2027-05-15", "2027-05-17")).toBe(2);
    expect(calculateNights("2027-05-15", "2027-05-16")).toBe(1);
  });

  it("rejects checkOut equal to or before checkIn", () => {
    expect(() => calculateNights("2027-05-15", "2027-05-15")).toThrow(
      UnprocessableEntityError,
    );
    expect(() => calculateNights("2027-05-17", "2027-05-15")).toThrow(
      UnprocessableEntityError,
    );
  });

  it("formats ISO dates to DD/MM/YYYY", () => {
    expect(formatIsoToBrDate("2027-05-15")).toBe("15/05/2027");
  });
});
