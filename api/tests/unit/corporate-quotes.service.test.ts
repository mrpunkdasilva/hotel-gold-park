import { describe, expect, it } from "vitest";
import { CorporateQuotesService } from "../../src/modules/corporate-quotes/application/use-cases/corporate-quotes.service";
import { InMemoryCorporateQuoteRepository } from "../../src/modules/corporate-quotes/infra/repositories/corporate-quotes.repository";
import { UnprocessableEntityError } from "../../src/shared/domain/errors";

const FIXED_NOW = () => new Date("2027-05-01T12:00:00.000Z");

describe("CorporateQuotesService", () => {
  it("creates a B2B corporate quote with van parking, NF-e, and estimated total", async () => {
    const service = new CorporateQuotesService(
      new InMemoryCorporateQuoteRepository(),
      FIXED_NOW,
    );

    const quote = await service.createQuote({
      companyName: "TechServ Manutenção Ltda",
      contactName: "Marcos Oliveira",
      contactPhone: "(11) 97777-2222",
      contactEmail: "marcos@techserv.com.br",
      roomCount: 4,
      roomCategory: "DOUBLE",
      checkIn: "2027-05-10",
      checkOut: "2027-05-13",
      needsVanParking: true,
      vanCount: 2,
      needsNfe: true,
      notes: "Equipe técnica em obra na região",
    });

    expect(quote.nights).toBe(3);
    expect(quote.vanCount).toBe(2);
    expect(quote.needsNfe).toBe(true);
    // 4 rooms * 3 nights * 198 BRL = 2376
    expect(quote.estimatedBaseTotalBrl).toBe(2376);
    expect(quote.status).toBe("NEW");
    expect(quote.whatsappMessage).toContain("COTAÇÃO CORPORATIVA");
    expect(quote.whatsappMessage).toContain("TechServ Manutenção Ltda");
    expect(quote.whatsappMessage).toContain("2 vagas");
    expect(quote.whatsappMessage).toContain("NF-e: Sim");
  });

  it("defaults vanCount to 1 when needsVanParking is true and vanCount is omitted", async () => {
    const service = new CorporateQuotesService(
      new InMemoryCorporateQuoteRepository(),
      FIXED_NOW,
    );

    const quote = await service.createQuote({
      companyName: "Logística Franco",
      contactName: "Paula Lima",
      contactPhone: "(11) 96666-3333",
      roomCount: 2,
      roomCategory: "TRIPLE",
      checkIn: "2027-05-10",
      checkOut: "2027-05-11",
      needsVanParking: true,
      needsNfe: false,
    });

    expect(quote.vanCount).toBe(1);
    expect(quote.estimatedBaseTotalBrl).toBe(522);
  });

  it("rejects check-in in the past", async () => {
    const service = new CorporateQuotesService(
      new InMemoryCorporateQuoteRepository(),
      FIXED_NOW,
    );

    await expect(
      service.createQuote({
        companyName: "Empresa X",
        contactName: "João",
        contactPhone: "(11) 95555-4444",
        roomCount: 1,
        roomCategory: "DOUBLE",
        checkIn: "2027-04-20",
        checkOut: "2027-04-22",
        needsVanParking: false,
        needsNfe: true,
      }),
    ).rejects.toThrow(UnprocessableEntityError);
  });
});
