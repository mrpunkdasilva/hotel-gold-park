import {
  CorporateQuoteStatus,
  CorporateRoomCategory,
} from "../types/corporate-quotes.types";

export interface CreateCorporateQuoteRequestDto {
  companyName: string;
  contactName: string;
  contactPhone: string;
  contactEmail?: string;
  roomCount: number;
  roomCategory: CorporateRoomCategory;
  checkIn: string;
  checkOut: string;
  needsVanParking: boolean;
  vanCount?: number;
  needsNfe: boolean;
  notes?: string;
}

export interface ListCorporateQuotesQueryDto {
  status?: CorporateQuoteStatus;
  needsNfe?: boolean;
  needsVanParking?: boolean;
}

export interface UpdateCorporateQuoteRequestDto {
  status?: CorporateQuoteStatus;
  quotedTotalBrl?: number;
}
