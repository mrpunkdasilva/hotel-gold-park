import {
  CorporateQuoteStatus,
  CorporateRoomCategory,
} from "../types/corporate-quotes.types";

export interface CorporateQuoteResponseDto {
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
  whatsappMessage: string;
  whatsappUrl: string;
  createdAt: string;
  updatedAt: string;
}
