import { describe, expect, it } from 'vitest';
import { siteConfig } from '../src/config/site.config';
import { getOpenStatus } from '../src/lib/hours';
import { buildBreadcrumbJsonLd, buildLocalBusinessJsonLd } from '../src/lib/seo';
import { buildWhatsAppLink, normalizeBrazilWhatsApp } from '../src/lib/whatsapp';

describe('archetype-niche-linkbio-astro helpers', () => {
  it('validates the default template config', () => {
    expect(siteConfig.identity.name).toBeTruthy();
    expect(siteConfig.links.length).toBeGreaterThan(0);
    expect(siteConfig.subpages.length).toBeGreaterThan(0);
    expect(new Set(siteConfig.subpages.map((p) => p.slug)).size).toBe(siteConfig.subpages.length);
  });

  it('normalizes Brazilian WhatsApp numbers and builds wa.me links', () => {
    expect(normalizeBrazilWhatsApp('(11) 99999-0000')).toBe('5511999990000');
    expect(buildWhatsAppLink('11999990000', 'Oi teste')).toBe(
      'https://wa.me/5511999990000?text=Oi%20teste'
    );
  });

  it('reports 24h open status using configured timezone', () => {
    // Wednesday 10:00 in America/Sao_Paulo (UTC-3 -> 13:00Z)
    const wedDate = new Date('2026-01-07T13:00:00Z');
    expect(getOpenStatus(siteConfig.hours, 'America/Sao_Paulo', wedDate).isOpen).toBe(true);

    // Sunday 10:00 in America/Sao_Paulo (24h reception remains open)
    const sunDate = new Date('2026-01-04T13:00:00Z');
    expect(getOpenStatus(siteConfig.hours, 'America/Sao_Paulo', sunDate).isOpen).toBe(true);
  });

  it('generates valid LocalBusiness and BreadcrumbList JSON-LD', () => {
    const jsonLd = buildLocalBusinessJsonLd(siteConfig);
    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd.address.addressCountry).toBe('BR');
    expect(jsonLd.telephone).toMatch(/^\+55/);
    expect(jsonLd.openingHoursSpecification.length).toBeGreaterThan(0);

    const breadcrumbs = buildBreadcrumbJsonLd(siteConfig.seo.domain, [
      { name: 'Início', path: '/' },
      { name: 'Quartos', path: '/quartos/' },
    ]);
    expect(breadcrumbs['@type']).toBe('BreadcrumbList');
    expect(breadcrumbs.itemListElement[1]?.item).toBe('https://hotelgoldpark.com.br/quartos/');
  });
});
