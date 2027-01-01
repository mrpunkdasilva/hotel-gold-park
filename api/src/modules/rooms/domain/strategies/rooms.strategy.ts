import { z } from "zod";
import { ZodValidationStrategy } from "../../../../shared/domain/validation.strategy";
import { ROOM_CATEGORIES, ROOM_STATUSES } from "../types/rooms.types";

const listRoomsSchema = z.object({
  category: z.enum(ROOM_CATEGORIES).optional(),
  status: z.enum(ROOM_STATUSES).optional(),
});

const createRoomSchema = z.object({
  code: z
    .string()
    .trim()
    .min(2, "Room code must have at least 2 characters.")
    .max(20, "Room code must be at most 20 characters."),
  name: z
    .string()
    .trim()
    .min(3, "Room name must have at least 3 characters.")
    .max(80, "Room name must be at most 80 characters."),
  category: z.enum(ROOM_CATEGORIES),
  baseRateBrl: z
    .number()
    .positive("Base rate must be greater than zero.")
    .max(10_000, "Base rate exceeds maximum allowed limit."),
  status: z.enum(ROOM_STATUSES).optional(),
  amenities: z.array(z.string().trim().min(1)).max(20).optional(),
  internalNotes: z.string().trim().max(500).optional(),
});

const updateRoomSchema = z
  .object({
    name: z.string().trim().min(3).max(80).optional(),
    baseRateBrl: z.number().positive().max(10_000).optional(),
    status: z.enum(ROOM_STATUSES).optional(),
    amenities: z.array(z.string().trim().min(1)).max(20).optional(),
    internalNotes: z.string().trim().max(500).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided to update a room.",
  });

export const listRoomsStrategy = new ZodValidationStrategy(
  listRoomsSchema,
  "Invalid room filter parameters.",
);

export const createRoomStrategy = new ZodValidationStrategy(
  createRoomSchema,
  "Invalid room creation payload.",
);

export const updateRoomStrategy = new ZodValidationStrategy(
  updateRoomSchema,
  "Invalid room update payload.",
);
