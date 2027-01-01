import { CorporateQuotesController } from "./application/controllers/corporate-quotes.controller";
import { CorporateQuotesService } from "./application/use-cases/corporate-quotes.service";
import {
  CorporateQuoteRepository,
  InMemoryCorporateQuoteRepository,
} from "./infra/repositories/corporate-quotes.repository";

export function createCorporateQuotesModule(
  repository: CorporateQuoteRepository = new InMemoryCorporateQuoteRepository(),
  now: () => Date = () => new Date(),
) {
  const service = new CorporateQuotesService(repository, now);
  const controller = new CorporateQuotesController(service);
  return { repository, service, controller };
}
