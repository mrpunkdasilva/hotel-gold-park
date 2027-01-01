import { handleNextApiRequest } from '@/lib/server/hotel-api-singleton'

export async function GET(request: Request) {
  return handleNextApiRequest(request, '/health')
}
