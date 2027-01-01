import { UnprocessableEntityError } from "./errors";

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;

/**
 * Parses a YYYY-MM-DD string into a UTC midnight timestamp (ms)
 * and verifies calendar validity (e.g. rejects 2027-02-30).
 */
export function parseIsoDateToUtcMs(isoDate: string): number {
  if (!ISO_DATE_REGEX.test(isoDate)) {
    throw new UnprocessableEntityError(
      `Invalid ISO date format '${isoDate}'. Expected YYYY-MM-DD.`,
    );
  }

  const [yearStr, monthStr, dayStr] = isoDate.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);

  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() + 1 !== month ||
    check.getUTCDate() !== day
  ) {
    throw new UnprocessableEntityError(`Invalid calendar date '${isoDate}'.`);
  }

  return utcMs;
}

/**
 * Returns the number of nights between checkIn and checkOut.
 * Enforces checkOut > checkIn (minimum 1 night).
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  const checkInMs = parseIsoDateToUtcMs(checkIn);
  const checkOutMs = parseIsoDateToUtcMs(checkOut);

  if (checkOutMs <= checkInMs) {
    throw new UnprocessableEntityError(
      "Check-out date must be strictly after check-in date.",
      [{ field: "checkOut", message: "Must be after checkIn." }],
    );
  }

  return Math.round((checkOutMs - checkInMs) / MS_PER_DAY);
}

/**
 * Formats a Date object as YYYY-MM-DD in UTC.
 */
export function formatDateUtc(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Formats YYYY-MM-DD as DD/MM/YYYY for Brazilian Portuguese guest summaries.
 */
export function formatIsoToBrDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}
