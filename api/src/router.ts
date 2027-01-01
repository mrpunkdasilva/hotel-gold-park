import type { createApiApp } from "./app";
import type { HttpResponse } from "./shared/application/http.types";

export type HotelApiApp = ReturnType<typeof createApiApp>;

export interface ApiDispatchInput {
  method: string;
  path: string;
  query?: Record<string, string | undefined>;
  headers?: Record<string, string | undefined>;
  body?: unknown;
}

function notFoundRoute(path: string): HttpResponse {
  return {
    status: 404,
    body: {
      error: {
        code: "NOT_FOUND",
        message: `Route not found: ${path}`,
      },
    },
  };
}

/**
 * Pure HTTP router mapping method + path to the Clean Architecture controllers.
 * Used both by the standalone Node HTTP server (`api/src/server.ts`) and Next.js Route Handlers.
 */
export async function dispatchApiRequest(
  app: HotelApiApp,
  input: ApiDispatchInput,
): Promise<HttpResponse> {
  const method = input.method.toUpperCase();
  const normalizedPath = input.path.replace(/\/+$/, "") || "/";

  if (method === "GET" && normalizedPath === "/health") {
    return app.health();
  }

  // Rooms
  if (normalizedPath === "/v1/rooms") {
    if (method === "GET") {
      return app.rooms.controller.list({
        query: input.query,
        headers: input.headers,
      });
    }
    if (method === "POST") {
      return app.rooms.controller.create({
        body: input.body,
        headers: input.headers,
      });
    }
  }

  const roomByIdMatch = normalizedPath.match(/^\/v1\/rooms\/([^/]+)$/);
  if (roomByIdMatch?.[1]) {
    const id = decodeURIComponent(roomByIdMatch[1]);
    if (method === "GET") {
      return app.rooms.controller.getById({
        params: { id },
        headers: input.headers,
      });
    }
    if (method === "PATCH") {
      return app.rooms.controller.update({
        params: { id },
        body: input.body,
        headers: input.headers,
      });
    }
  }

  // Reservations
  if (normalizedPath === "/v1/reservations") {
    if (method === "POST") {
      return app.reservations.controller.create({
        body: input.body,
        headers: input.headers,
      });
    }
    if (method === "GET") {
      return app.reservations.controller.list({
        query: input.query,
        headers: input.headers,
      });
    }
  }

  const reservationStatusMatch = normalizedPath.match(
    /^\/v1\/reservations\/([^/]+)\/status$/,
  );
  if (reservationStatusMatch?.[1] && method === "PATCH") {
    const id = decodeURIComponent(reservationStatusMatch[1]);
    return app.reservations.controller.updateStatus({
      params: { id },
      body: input.body,
      headers: input.headers,
    });
  }

  const reservationByIdMatch = normalizedPath.match(
    /^\/v1\/reservations\/([^/]+)$/,
  );
  if (reservationByIdMatch?.[1] && method === "GET") {
    const id = decodeURIComponent(reservationByIdMatch[1]);
    return app.reservations.controller.getById({
      params: { id },
      headers: input.headers,
    });
  }

  // Corporate Quotes
  if (normalizedPath === "/v1/corporate-quotes") {
    if (method === "POST") {
      return app.corporateQuotes.controller.create({
        body: input.body,
        headers: input.headers,
      });
    }
    if (method === "GET") {
      return app.corporateQuotes.controller.list({
        query: input.query,
        headers: input.headers,
      });
    }
  }

  const quoteByIdMatch = normalizedPath.match(
    /^\/v1\/corporate-quotes\/([^/]+)$/,
  );
  if (quoteByIdMatch?.[1]) {
    const id = decodeURIComponent(quoteByIdMatch[1]);
    if (method === "GET") {
      return app.corporateQuotes.controller.getById({
        params: { id },
        headers: input.headers,
      });
    }
    if (method === "PATCH") {
      return app.corporateQuotes.controller.update({
        params: { id },
        body: input.body,
        headers: input.headers,
      });
    }
  }

  // Reviews
  if (normalizedPath === "/v1/reviews") {
    if (method === "POST") {
      return app.reviews.controller.create({
        body: input.body,
        headers: input.headers,
      });
    }
    if (method === "GET") {
      return app.reviews.controller.list({
        query: input.query,
        headers: input.headers,
      });
    }
  }

  const reviewResolveMatch = normalizedPath.match(
    /^\/v1\/reviews\/([^/]+)\/resolve$/,
  );
  if (reviewResolveMatch?.[1] && method === "PATCH") {
    const id = decodeURIComponent(reviewResolveMatch[1]);
    return app.reviews.controller.resolve({
      params: { id },
      body: input.body,
      headers: input.headers,
    });
  }

  return notFoundRoute(normalizedPath);
}
