export const CORPORATE_ROOM_CATEGORIES = ["DOUBLE", "TRIPLE", "MIXED"] as const;
export type CorporateRoomCategory = (typeof CORPORATE_ROOM_CATEGORIES)[number];

export const CORPORATE_QUOTE_STATUSES = [
  "NEW",
  "QUOTED",
  "APPROVED",
  "DECLINED",
] as const;
export type CorporateQuoteStatus = (typeof CORPORATE_QUOTE_STATUSES)[number];

export const CORPORATE_ESTIMATED_NIGHTLY_RATE_BRL: Record<
  CorporateRoomCategory,
  number
> = {
  DOUBLE: 198,
  TRIPLE: 261,
  MIXED: 230,
};

export interface CorporateQuoteEntity {
  id: string;
  companyName: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  roomCount: number;
  roomCategory: CorporateRoomCategory;
  checkIn: string;
  checkOut: string;
  nights: number;
  needsVanParking: boolean;
  vanCount: number;
  needsNfe: boolean;
  notes?: string;
  estimatedBaseTotalBrl: number;
  quotedTotalBrl?: number;
  status: CorporateQuoteStatus;
  createdAt: string;
  updatedAt: string;
}
