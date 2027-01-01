import { createApiApp } from '@api/app'
import { dispatchApiRequest, type HotelApiApp } from '@api/router'

const globalForHotelApi = globalThis as unknown as {
  __hotelGoldParkApiPromise?: Promise<HotelApiApp>
}

async function createSeededApi(): Promise<HotelApiApp> {
  const app = createApiApp()

  await Promise.all([
    app.rooms.service.createRoom({
      code: '102',
      name: 'Quarto Duplo Executivo',
      category: 'DOUBLE',
      baseRateBrl: 240,
      status: 'OCCUPIED',
      amenities: [
        'Ar-condicionado',
        'TV de tela plana',
        'Banheiro privativo',
        'Wi-Fi gratuito',
        'Café da manhã incluso',
      ],
    }),
    app.rooms.service.createRoom({
      code: '202',
      name: 'Quarto Triplo Equipe',
      category: 'TRIPLE',
      baseRateBrl: 290,
      status: 'AVAILABLE',
      amenities: [
        'Ar-condicionado',
        'TV de tela plana',
        'Banheiro privativo',
        'Wi-Fi gratuito',
        'Café da manhã incluso',
      ],
    }),
  ])

  await Promise.all([
    app.reservations.service.createPreReservation({
      roomCategory: 'DOUBLE',
      checkIn: new Date(Date.now() + 86_400_000).toISOString().slice(0, 10),
      checkOut: new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 10),
      guestCount: 2,
      guestName: 'Carlos Eduardo Lima',
      guestPhone: '(11) 99123-4567',
      notes: 'Chegada prevista às 21h — vaga de estacionamento.',
    }),
    app.corporateQuotes.service.createQuote({
      companyName: 'Construtora Norte Paulista Ltda.',
      contactName: 'Mariana Souza',
      contactPhone: '(11) 98765-4321',
      roomCount: 3,
      roomCategory: 'TRIPLE',
      checkIn: new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10),
      checkOut: new Date(Date.now() + 6 * 86_400_000).toISOString().slice(0, 10),
      needsVanParking: true,
      vanCount: 1,
      needsNfe: true,
      notes: 'Equipe de manutenção em Franco da Rocha.',
    }),
    app.reviews.service.submitReview({
      rating: 3,
      guestName: 'Roberto Mendes',
      comment:
        'Café da manhã ótimo e recepção atenciosa, mas o chuveiro do quarto 102 demorou a esquentar.',
    }),
  ])

  return app
}

export async function getHotelApiApp(): Promise<HotelApiApp> {
  if (!globalForHotelApi.__hotelGoldParkApiPromise) {
    globalForHotelApi.__hotelGoldParkApiPromise = createSeededApi()
  }
  return globalForHotelApi.__hotelGoldParkApiPromise
}

export async function handleNextApiRequest(
  request: Request,
  apiPath: string,
): Promise<Response> {
  const url = new URL(request.url)
  const query = Object.fromEntries(url.searchParams.entries())
  const headers: Record<string, string | undefined> = {}
  request.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value
  })

  let body: unknown
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const raw = await request.text()
    if (raw.trim().length > 0) {
      try {
        body = JSON.parse(raw)
      } catch {
        return Response.json(
          {
            error: {
              code: 'INVALID_JSON',
              message: 'Request body must be valid JSON.',
            },
          },
          { status: 400 },
        )
      }
    }
  }

  const app = await getHotelApiApp()
  const result = await dispatchApiRequest(app, {
    method: request.method,
    path: apiPath,
    query,
    headers,
    body,
  })

  return Response.json(result.body, { status: result.status })
}
