import { createCorporateQuotesModule } from "./modules/corporate-quotes/route";
import { createReservationsModule } from "./modules/reservations/route";
import { createReviewsModule } from "./modules/reviews/route";
import { createRoomsModule } from "./modules/rooms/route";
import { HttpResponse, ok } from "./shared/application/http.types";

export interface ApiAppOptions {
  now?: () => Date;
}

export function createApiApp(options: ApiAppOptions = {}) {
  const now = options.now ?? (() => new Date());
  const rooms = createRoomsModule();
  const reservations = createReservationsModule(
    rooms.repository,
    undefined,
    now,
  );
  const corporateQuotes = createCorporateQuotesModule(undefined, now);
  const reviews = createReviewsModule();

  return {
    health(): HttpResponse<{ status: string }> {
      return ok({ status: "ok" }, 200);
    },
    rooms,
    reservations,
    corporateQuotes,
    reviews,
  };
}
