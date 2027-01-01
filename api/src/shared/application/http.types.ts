import { AppError, ErrorDetail, UnauthorizedError } from "../domain/errors";

export interface HttpRequest<
  TBody = unknown,
  TQuery = Record<string, string | undefined>,
  TParams = Record<string, string | undefined>,
> {
  body?: TBody;
  query?: TQuery;
  params?: TParams;
  headers?: Record<string, string | undefined>;
}

export interface ApiSuccessEnvelope<TData> {
  data: TData;
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: ErrorDetail[];
  };
}

export interface HttpResponse<TData = unknown> {
  status: number;
  body: ApiSuccessEnvelope<TData> | ApiErrorEnvelope;
}

export function ok<TData>(data: TData, status = 200): HttpResponse<TData> {
  return { status, body: { data } };
}

export function toErrorResponse(error: unknown): HttpResponse<never> {
  if (error instanceof AppError) {
    return {
      status: error.statusCode,
      body: {
        error: {
          code: error.code,
          message: error.message,
          ...(error.details && error.details.length > 0
            ? { details: error.details }
            : {}),
        },
      },
    };
  }

  return {
    status: 500,
    body: {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected internal error occurred.",
      },
    },
  };
}

export function requireAdminAuth(
  headers: Record<string, string | undefined> | undefined,
  expectedToken: string = process.env.ADMIN_API_TOKEN ?? "goldpark-admin-dev-token",
): void {
  if (!headers) {
    throw new UnauthorizedError();
  }

  const normalized = Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]),
  );

  const headerToken = normalized["x-admin-token"];
  const authHeader = normalized["authorization"];
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : undefined;

  const provided = headerToken ?? bearerToken;
  if (!provided || provided !== expectedToken) {
    throw new UnauthorizedError();
  }
}
