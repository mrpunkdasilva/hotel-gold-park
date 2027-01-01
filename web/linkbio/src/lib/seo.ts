import type { BusinessHoursEntry, SiteConfig } from '../config/site.config';
import { normalizeBrazilWhatsApp } from './whatsapp';

const DAY_NUMBER_TO_SCHEMA: Record<number, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
};

export interface OpeningHoursSpecification {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface LocalBusinessJsonLd {
  '@context': 'https://schema.org';
  '@type': string;
  name: string;
  description: string;
  url: string;
  telephone: string;
  image?: string;
  address: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: 'BR';
  };
  openingHoursSpecification: OpeningHoursSpecification[];
  sameAs?: string[];
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface BreadcrumbListJsonLd {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

function buildOpeningHoursSpecification(hours: readonly BusinessHoursEntry[]): OpeningHoursSpecification[] {
  return hours.map((entry) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: entry.days.map((day) => DAY_NUMBER_TO_SCHEMA[day] ?? 'Monday'),
    opens: entry.opens,
    closes: entry.closes,
  }));
}

export function buildLocalBusinessJsonLd(config: SiteConfig): LocalBusinessJsonLd {
  const normalizedPhone = normalizeBrazilWhatsApp(config.contact.phone);
  const absoluteImage = config.seo.ogImage
    ? new URL(config.seo.ogImage, config.seo.domain).toString()
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': config.seo.schemaType,
    name: config.identity.name,
    description: config.seo.description,
    url: config.seo.domain,
    telephone: `+${normalizedPhone}`,
    ...(absoluteImage ? { image: absoluteImage } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.contact.address,
      addressLocality: config.identity.city,
      addressRegion: config.identity.state,
      postalCode: config.contact.zipCode,
      addressCountry: 'BR',
    },
    openingHoursSpecification: buildOpeningHoursSpecification(config.hours),
    ...(config.socialLinks.length > 0 ? { sameAs: config.socialLinks } : {}),
  };
}

export function buildBreadcrumbJsonLd(domain: string, items: readonly BreadcrumbItem[]): BreadcrumbListJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: new URL(entry.path, domain).toString(),
    })),
  };
}
