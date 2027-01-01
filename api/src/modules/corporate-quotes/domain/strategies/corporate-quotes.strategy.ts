import { z } from "zod";
import { ZodValidationStrategy } from "../../../../shared/domain/validation.strategy";
import {
  CORPORATE_QUOTE_STATUSES,
  CORPORATE_ROOM_CATEGORIES,
} from "../types/corporate-quotes.types";

const createCorporateQuoteSchema = z
  .object({
    companyName: z
      .string()
      .trim()
      .min(2, "Company name must have at least 2 characters.")
      .max(120),
    contactName: z
      .string()
      .trim()
      .min(2, "Contact name must have at least 2 characters.")
      .max(100),
    contactPhone: z
      .string()
      .trim()
      .min(10, "Contact phone must include area code.")
      .max(20),
    contactEmail: z.string().trim().email().optional(),
    roomCount: z.number().int().min(1).max(50),
    roomCategory: z.enum(CORPORATE_ROOM_CATEGORIES),
    checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD date."),
    checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD date."),
    needsVanParking: z.boolean(),
    vanCount: z.number().int().min(0).max(20).optional(),
    needsNfe: z.boolean(),
    notes: z.string().trim().max(500).optional(),
  })
  .refine(
    (data) => data.needsVanParking || !data.vanCount || data.vanCount === 0,
    {
      message: "vanCount must be 0 when needsVanParking is false.",
      path: ["vanCount"],
    },
  );

const listCorporateQuotesSchema = z.object({
  status: z.enum(CORPORATE_QUOTE_STATUSES).optional(),
  needsNfe: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  needsVanParking: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
});

const updateCorporateQuoteSchema = z
  .object({
    status: z.enum(CORPORATE_QUOTE_STATUSES).optional(),
    quotedTotalBrl: z.number().positive().max(500_000).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided to update a corporate quote.",
  });

export const createCorporateQuoteStrategy = new ZodValidationStrategy(
  createCorporateQuoteSchema,
  "Invalid corporate quote payload.",
);

export const listCorporateQuotesStrategy = new ZodValidationStrategy(
  listCorporateQuotesSchema,
  "Invalid corporate quote filter parameters.",
);

export const updateCorporateQuoteStrategy = new ZodValidationStrategy(
  updateCorporateQuoteSchema,
  "Invalid corporate quote update payload.",
);
