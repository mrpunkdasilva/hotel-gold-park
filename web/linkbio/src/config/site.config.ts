import { z } from 'zod';

const brazilianPhoneSchema = z
  .string()
  .min(10)
  .transform((value) => value.replace(/\D/g, ''))
  .refine(
    (digits) => digits.length === 10 || digits.length === 11 || digits.length === 12 || digits.length === 13,
    'Must be a valid Brazilian phone number with area code'
  );

export const hubLinkSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  label: z.string().min(1).max(60),
  description: z.string().max(120).optional(),
  href: z.string().min(1),
  kind: z.enum(['whatsapp', 'catalog', 'maps', 'booking', 'social', 'external']).default('external'),
  highlighted: z.boolean().default(false),
});

export const businessHoursSchema = z.object({
  /** 0 = Sunday ... 6 = Saturday */
  days: z.array(z.number().int().min(0).max(6)).min(1),
  schemaDays: z.string().min(1),
  opens: z.string().regex(/^\d{2}:\d{2}$/),
  closes: z.string().regex(/^\d{2}:\d{2}$/),
});

export const subpageItemSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(80),
  description: z.string().max(200).optional(),
  priceLabel: z.string().min(1).default('Sob consulta'),
  duration: z.string().max(40).optional(),
  imageUrl: z.string().min(1).optional(),
  imageAlt: z.string().max(140).optional(),
  highlighted: z.boolean().default(false),
  whatsappMessage: z.string().min(1).optional(),
});

export const subpageCategorySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(60),
  description: z.string().max(140).optional(),
  items: z.array(subpageItemSchema).min(1),
});

export const subpageSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .refine((slug) => !['privacy', 'terms', 'robots', 'sitemap'].includes(slug), 'Reserved route slug'),
  navLabel: z.string().min(1).max(40),
  badge: z.string().max(40).optional(),
  title: z.string().min(1).max(70),
  subtitle: z.string().max(180).optional(),
  ctaLabel: z.string().min(1).max(40).default('Consultar'),
  disclaimer: z.string().max(220).optional(),
  categories: z.array(subpageCategorySchema).min(1),
});

export const siteConfigSchema = z
  .object({
    identity: z.object({
      name: z.string().min(1),
      tagline: z.string().min(1),
      avatarUrl: z.string().optional(),
      avatarFallback: z.string().min(1).max(3).default('OP'),
      city: z.string().min(1),
      state: z.string().length(2),
      timezone: z.string().default('America/Sao_Paulo'),
    }),
    contact: z.object({
      whatsapp: brazilianPhoneSchema,
      whatsappDefaultMessage: z.string().min(1),
      phone: brazilianPhoneSchema,
      email: z.email().optional(),
      address: z.string().min(1),
      zipCode: z.string().regex(/^\d{5}-?\d{3}$/),
      mapUrl: z.url(),
    }),
    hours: z.array(businessHoursSchema).min(1),
    links: z.array(hubLinkSchema).min(1),
    subpages: z.array(subpageSchema).default([]),
    socialLinks: z.array(z.url()).default([]),
    seo: z.object({
      domain: z.url(),
      title: z.string().min(5).max(70),
      description: z.string().min(20).max(160),
      ogImage: z.string().optional(),
      ogImageAlt: z.string().max(140).optional(),
      faviconPath: z.string().default('/favicon.svg'),
      schemaType: z.string().default('LocalBusiness'),
      indexable: z.boolean().default(true),
    }),
    tracking: z.object({
      enabled: z.boolean().default(false),
      endpoint: z.string().optional(),
    }),
    theme: z
      .object({
        skin: z
          .enum([
            'ametista',
            'opala',
            'esmeralda',
            'safira',
            'quartzo',
            'rubi',
            'ambar',
            'carbon-light',
            'midnight',
            'obsidian',
            'ocean-dark',
            'aurora-dark',
            'high-contrast',
          ])
          .default('opala'),
        density: z.enum(['comfortable', 'compact']).default('comfortable'),
      })
      .default({ skin: 'opala', density: 'comfortable' }),
  })
  .refine(
    (cfg) => new Set(cfg.subpages.map((p) => p.slug)).size === cfg.subpages.length,
    'Subpage slugs must be unique'
  );

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type HubLink = z.infer<typeof hubLinkSchema>;
export type BusinessHoursEntry = z.infer<typeof businessHoursSchema>;
export type SubpageConfig = z.infer<typeof subpageSchema>;
export type SubpageCategory = z.infer<typeof subpageCategorySchema>;
export type SubpageItem = z.infer<typeof subpageItemSchema>;

/**
 * Replace these safe template defaults with real client data during onboarding.
 * Never store secrets or API tokens in this file.
 */
export const siteConfig: SiteConfig = siteConfigSchema.parse({
  identity: {
    name: 'Hotel Gold Park',
    tagline: 'Hospedagem Comercial & Familiar · Recepção 24h em Franco da Rocha',
    avatarUrl: '/images/logo-gold-park.png',
    avatarFallback: 'GP',
    city: 'Franco da Rocha',
    state: 'SP',
    timezone: 'America/Sao_Paulo',
  },
  contact: {
    whatsapp: '11981473600',
    whatsappDefaultMessage:
      'Olá, Hotel Gold Park! Vim pelo link da bio e gostaria de consultar disponibilidade e tarifa direta.',
    phone: '1144437020',
    address: 'Av. Itararé, 26 – Parque Paulista / Vila Bela',
    zipCode: '07842-000',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Itarar%C3%A9,+26,+Franco+da+Rocha,+SP',
  },
  hours: [
    { days: [0, 1, 2, 3, 4, 5, 6], schemaDays: 'Mo-Su', opens: '00:00', closes: '23:59' },
  ],
  links: [
    {
      id: 'whatsapp',
      label: 'Reserva Direta no WhatsApp',
      description: 'Garanta tarifa direta sem comissão de aplicativos • (11) 98147-3600',
      href: 'https://wa.me/5511981473600?text=Ol%C3%A1%2C%20Hotel%20Gold%20Park!%20Vim%20pelo%20link%20da%20bio%20e%20gostaria%20de%20solicitar%20uma%20reserva%20direta.',
      kind: 'whatsapp',
      highlighted: true,
    },
    {
      id: 'quartos',
      label: 'Quartos Duplo & Triplo',
      description: 'Café da manhã incluso, ar-condicionado, TV, Wi-Fi e estacionamento',
      href: '/quartos',
      kind: 'catalog',
      highlighted: false,
    },
    {
      id: 'corporativo',
      label: 'Cotação Empresas & Vans',
      description: 'Orçamento rápido para equipes, múltiplas diárias e estacionamento amplo',
      href: 'https://wa.me/5511981473600?text=Ol%C3%A1%2C%20Hotel%20Gold%20Park!%20Gostaria%20de%20solicitar%20uma%20cota%C3%A7%C3%A3o%20corporativa%20para%20equipe.',
      kind: 'booking',
      highlighted: false,
    },
    {
      id: 'maps',
      label: 'Como Chegar — Av. Itararé, 26',
      description: 'Parque Paulista / Vila Bela, Franco da Rocha - SP (abrir rota no Maps)',
      href: 'https://www.google.com/maps/search/?api=1&query=Av.+Itarar%C3%A9,+26,+Franco+da+Rocha,+SP',
      kind: 'maps',
      highlighted: false,
    },
    {
      id: 'instagram',
      label: 'Instagram @hotelgoldpark',
      description: 'Novidades e atendimento 24 horas',
      href: 'https://www.instagram.com/hotelgoldpark',
      kind: 'social',
      highlighted: false,
    },
  ],
  subpages: [
    {
      slug: 'quartos',
      navLabel: 'Quartos',
      badge: 'Acomodações',
      title: 'Quartos & Estrutura',
      subtitle: 'Quartos Duplos e Triplos com café da manhã continental incluso e recepção 24h.',
      ctaLabel: 'Consultar no WhatsApp',
      disclaimer: 'Tarifas variam conforme período e disponibilidade. Consulte direto sem taxas de OTA.',
      categories: [
        {
          id: 'acomodacoes',
          title: 'Acomodações',
          description: 'Conforto prático para viajantes a negócios, famílias e equipes.',
          items: [
            {
              id: 'quarto-duplo',
              name: 'Quarto Duplo Standard',
              description: 'Até 2 hóspedes · Ar-condicionado, TV de tela plana, banheiro privativo, Wi-Fi e café da manhã.',
              priceLabel: 'Tarifa Direta',
              duration: 'Recepção 24h',
              highlighted: true,
              whatsappMessage: 'Olá, Hotel Gold Park! Gostaria de consultar a tarifa direta para o Quarto Duplo.',
            },
            {
              id: 'quarto-triplo',
              name: 'Quarto Triplo Conforto',
              description: 'Até 3 hóspedes · Ideal para famílias e equipes técnicas, com café da manhã e estacionamento.',
              priceLabel: 'Tarifa Direta',
              duration: 'Recepção 24h',
              highlighted: false,
              whatsappMessage: 'Olá, Hotel Gold Park! Gostaria de consultar a tarifa direta para o Quarto Triplo.',
            },
          ],
        },
        {
          id: 'corporativo',
          title: 'Estrutura para Equipes & Vans',
          items: [
            {
              id: 'estacionamento-vans',
              name: 'Pacote Corporativo com Vaga para Van',
              description: 'Estacionamento privativo gratuito amplo para vans e carros, próximo ao centro e Linha 7-Rubi.',
              priceLabel: 'Sob consulta B2B',
              highlighted: true,
              whatsappMessage: 'Olá! Gostaria de cotar hospedagem corporativa com vaga para van no Hotel Gold Park.',
            },
          ],
        },
      ],
    },
  ],
  socialLinks: ['https://www.instagram.com/hotelgoldpark'],
  seo: {
    domain: 'https://hotelgoldpark.com.br',
    title: 'Hotel Gold Park — Links Oficiais e Reserva Direta',
    description:
      'Link-in-Bio oficial do Hotel Gold Park em Franco da Rocha, SP. Reserva direta no WhatsApp, quartos Duplo/Triplo, cotação para equipes e rota.',
    faviconPath: '/images/logo-gold-park.png',
    schemaType: 'Hotel',
    indexable: true,
  },
  tracking: {
    enabled: false,
  },
  theme: {
    skin: 'opala',
    density: 'comfortable',
  },
});
