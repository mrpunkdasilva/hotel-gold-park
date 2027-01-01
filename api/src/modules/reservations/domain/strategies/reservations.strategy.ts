import { z } from "zod";
import { ZodValidationStrategy } from "../../../../shared/domain/validation.strategy";
import { ROOM_CATEGORIES } from "../../../rooms/domain/types/rooms.types";
import { RESERVATION_STATUSES } from "../types/reservations.types";

const createReservationSchema = z.object({
  roomCategory: z.enum(ROOM_CATEGORIES),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD date."),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD date."),
  guestCount: z.number().int().min(1).max(3),
  guestName: z
    .string()
    .trim()
    .min(2, "Guest name must have at least 2 characters.")
    .max(100, "Guest name must be at most 100 characters."),
  guestPhone: z
    .string()
    .trim()
    .min(10, "Guest phone must include area code (at least 10 characters).")
    .max(20, "Guest phone must be at most 20 characters."),
  notes: z.string().trim().max(400).optional(),
});

const listReservationsSchema = z.object({
  status: z.enum(RESERVATION_STATUSES).optional(),
  roomCategory: z.enum(ROOM_CATEGORIES).optional(),
});

const updateReservationStatusSchema = z.object({
  status: z.enum(RESERVATION_STATUSES),
});

export const createReservationStrategy = new ZodValidationStrategy(
  createReservationSchema,
  "Invalid reservation payload.",
);

export const listReservationsStrategy = new ZodValidationStrategy(
  listReservationsSchema,
  "Invalid reservation filter parameters.",
);

export const updateReservationStatusStrategy = new ZodValidationStrategy(
  updateReservationStatusSchema,
  "Invalid reservation status payload.",
);
