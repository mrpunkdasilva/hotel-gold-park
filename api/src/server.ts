import http, { type IncomingMessage, type ServerResponse } from "node:http";
import { createApiApp } from "./app";
import { dispatchApiRequest } from "./router";

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  if (chunks.length === 0) return undefined;
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return undefined;
  return JSON.parse(raw);
}

function sendJson(
  res: ServerResponse,
  status: number,
  payload: unknown,
): void {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,POST,PATCH,OPTIONS",
    "access-control-allow-headers": "content-type,x-admin-token,authorization",
  });
  res.end(JSON.stringify(payload));
}

export function createStandaloneServer() {
  const app = createApiApp();

  return http.createServer(async (req, res) => {
    if (req.method === "OPTIONS") {
      sendJson(res, 204, null);
      return;
    }

    const parsedUrl = new URL(req.url ?? "/", "http://127.0.0.1");
    const query = Object.fromEntries(parsedUrl.searchParams.entries());
    const headers = Object.fromEntries(
      Object.entries(req.headers).map(([k, v]) => [
        k.toLowerCase(),
        Array.isArray(v) ? v[0] : v,
      ]),
    );

    let body: unknown;
    try {
      body = await readJsonBody(req);
    } catch {
      sendJson(res, 400, {
        error: {
          code: "INVALID_JSON",
          message: "Request body must be valid JSON.",
        },
      });
      return;
    }

    const response = await dispatchApiRequest(app, {
      method: req.method ?? "GET",
      path: parsedUrl.pathname,
      query,
      headers,
      body,
    });

    sendJson(res, response.status, response.body);
  });
}

const isMainModule =
  typeof process !== "undefined" &&
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1]);

if (isMainModule) {
  const port = Number(process.env.PORT ?? 3001);
  const server = createStandaloneServer();
  server.listen(port, () => {
    console.log(`Hotel Gold Park API listening on http://127.0.0.1:${port}`);
  });
}
