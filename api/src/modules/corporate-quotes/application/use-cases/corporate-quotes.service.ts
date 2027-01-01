import {
  calculateNights,
  formatDateUtc,
  parseIsoDateToUtcMs,
} from "../../../../shared/domain/date-utils";
import {
  NotFoundError,
  UnprocessableEntityError,
} from "../../../../shared/domain/errors";
import {
  CreateCorporateQuoteRequestDto,
  ListCorporateQuotesQueryDto,
  UpdateCorporateQuoteRequestDto,
} from "../../domain/dto/corporate-quotes-request.dto";
import { CorporateQuoteResponseDto } from "../../domain/dto/corporate-quotes-response.dto";
import { CORPORATE_ESTIMATED_NIGHTLY_RATE_BRL } from "../../domain/types/corporate-quotes.types";
import { CorporateQuoteMapper } from "../../infra/mappers/corporate-quotes.mapper";
import { CorporateQuoteRepository } from "../../infra/repositories/corporate-quotes.repository";

export class CorporateQuotesService {
  constructor(
    private readonly corporateQuoteRepository: CorporateQuoteRepository,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async createQuote(
    input: CreateCorporateQuoteRequestDto,
  ): Promise<CorporateQuoteResponseDto> {
    const todayIso = formatDateUtc(this.now());
    const todayMs = parseIsoDateToUtcMs(todayIso);
    const checkInMs = parseIsoDateToUtcMs(input.checkIn);

    if (checkInMs < todayMs) {
      throw new UnprocessableEntityError(
        "Check-in date cannot be in the past.",
        [{ field: "checkIn", message: "Must be today or a future date." }],
      );
    }

    const nights = calculateNights(input.checkIn, input.checkOut);
    const vanCount = input.needsVanParking ? (input.vanCount ?? 1) : 0;

    if (input.needsVanParking && vanCount < 1) {
      throw new UnprocessableEntityError(
        "At least 1 van parking spot is required when needsVanParking is true.",
        [{ field: "vanCount", message: "Must be >= 1." }],
      );
    }

    const nightlyRate = CORPORATE_ESTIMATED_NIGHTLY_RATE_BRL[input.roomCategory];
    const estimatedBaseTotalBrl =
      Math.round(nights * input.roomCount * nightlyRate * 100) / 100;

    const created = await this.corporateQuoteRepository.create({
      companyName: input.companyName,
      contactName: input.contactName,
      contactPhone: input.contactPhone,
      contactEmail: input.contactEmail,
      roomCount: input.roomCount,
      roomCategory: input.roomCategory,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      nights,
      needsVanParking: input.needsVanParking,
      vanCount,
      needsNfe: input.needsNfe,
      notes: input.notes,
      estimatedBaseTotalBrl,
    });

    return CorporateQuoteMapper.toResponseDto(created);
  }

  async listQuotes(
    filters?: ListCorporateQuotesQueryDto,
  ): Promise<CorporateQuoteResponseDto[]> {
    const items = await this.corporateQuoteRepository.findAll(filters);
    return items.map(CorporateQuoteMapper.toResponseDto);
  }

  async getQuoteById(id: string): Promise<CorporateQuoteResponseDto> {
    const item = await this.corporateQuoteRepository.findById(id);
    if (!item) {
      throw new NotFoundError(`Corporate quote '${id}' was not found.`);
    }
    return CorporateQuoteMapper.toResponseDto(item);
  }

  async updateQuote(
    id: string,
    input: UpdateCorporateQuoteRequestDto,
  ): Promise<CorporateQuoteResponseDto> {
    const updated = await this.corporateQuoteRepository.update(id, input);
    if (!updated) {
      throw new NotFoundError(`Corporate quote '${id}' was not found.`);
    }
    return CorporateQuoteMapper.toResponseDto(updated);
  }
}
