import { handleNextApiRequest } from '@/lib/server/hotel-api-singleton'

interface RouteContext {
  params: Promise<{ segments: string[] }>
}

async function forward(request: Request, context: RouteContext) {
  const { segments } = await context.params
  const apiPath = `/v1/${segments.join('/')}`
  return handleNextApiRequest(request, apiPath)
}

export async function GET(request: Request, context: RouteContext) {
  return forward(request, context)
}

export async function POST(request: Request, context: RouteContext) {
  return forward(request, context)
}

export async function PATCH(request: Request, context: RouteContext) {
  return forward(request, context)
}
