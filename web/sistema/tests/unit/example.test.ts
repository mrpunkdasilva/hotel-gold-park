import { describe, expect, it } from "vitest";
import {
  HOTEL_INFO,
  buildCorporateQuoteWhatsAppUrl,
  buildDirectBookingWhatsAppUrl,
  calculateNights,
} from "@/lib/hotel-data";

describe("hotel-data unit helpers", () => {
  it("calculates positive nights for valid dates and 0 for invalid ranges", () => {
    expect(calculateNights("2027-05-10", "2027-05-13")).toBe(3);
    expect(calculateNights("2027-05-10", "2027-05-10")).toBe(0);
    expect(calculateNights("2027-05-12", "2027-05-10")).toBe(0);
  });

  it("formats direct booking WhatsApp URL targeting +55 11 98147-3600", () => {
    const result = buildDirectBookingWhatsAppUrl({
      checkIn: "2027-05-10",
      checkOut: "2027-05-12",
      roomType: "duplo",
      guests: 2,
      guestName: "Carlos Silva",
      guestPhone: "(11) 99999-0000",
      notes: "Chegada após 20h",
    });

    expect(result.url).toContain(`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=`);
    expect(result.message).toContain("RESERVA DIRETA");
    expect(result.message).toContain("2 diárias");
    expect(result.message).toContain("Carlos Silva");
  });

  it("formats corporate B2B WhatsApp quote with van parking and NF-e flags", () => {
    const result = buildCorporateQuoteWhatsAppUrl({
      companyName: "Construtora Paulista",
      contactName: "Mariana Souza",
      contactPhone: "(11) 98888-7777",
      checkIn: "2027-06-01",
      roomsCount: 4,
      nightsCount: 5,
      needsVanParking: true,
      needsInvoice: true,
    });

    expect(result.url).toContain(`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=`);
    expect(result.message).toContain("COTAÇÃO CORPORATIVA");
    expect(result.message).toContain("Construtora Paulista");
    expect(result.message).toContain("Vaga para van/caminhão leve: Sim");
    expect(result.message).toContain("Solicita NF-e / faturamento: Sim");
  });
});
