import {
  HttpRequest,
  HttpResponse,
  ok,
  requireAdminAuth,
  toErrorResponse,
} from "../../../../shared/application/http.types";
import { NotFoundError } from "../../../../shared/domain/errors";
import {
  createCorporateQuoteStrategy,
  listCorporateQuotesStrategy,
  updateCorporateQuoteStrategy,
} from "../../domain/strategies/corporate-quotes.strategy";
import { CorporateQuotesService } from "../use-cases/corporate-quotes.service";

export class CorporateQuotesController {
  constructor(
    private readonly corporateQuotesService: CorporateQuotesService,
  ) {}

  async create(req: HttpRequest): Promise<HttpResponse> {
    try {
      const dto = createCorporateQuoteStrategy.validate(req.body);
      const created = await this.corporateQuotesService.createQuote(dto);
      return ok(created, 201);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async list(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const filters = listCorporateQuotesStrategy.validate(req.query ?? {});
      const items = await this.corporateQuotesService.listQuotes(filters);
      return ok(items, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async getById(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Corporate quote id is required.");
      const item = await this.corporateQuotesService.getQuoteById(id);
      return ok(item, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }

  async update(req: HttpRequest): Promise<HttpResponse> {
    try {
      requireAdminAuth(req.headers);
      const id = req.params?.id;
      if (!id) throw new NotFoundError("Corporate quote id is required.");
      const dto = updateCorporateQuoteStrategy.validate(req.body);
      const updated = await this.corporateQuotesService.updateQuote(id, dto);
      return ok(updated, 200);
    } catch (error) {
      return toErrorResponse(error);
    }
  }
}
