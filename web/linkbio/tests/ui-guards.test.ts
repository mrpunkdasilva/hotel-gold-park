import { describe, expect, it } from 'vitest';

const sourceFiles = import.meta.glob('../src/**/*.{tsx,astro}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

describe('Ametista UI governance & hover contrast guards', () => {
  const entries = Object.entries(sourceFiles);

  it('loads source files for static checks', () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  it('contains zero raw <div> elements in src/', () => {
    const offenders = entries
      .filter(([, content]) => /<div[\s>]/.test(content))
      .map(([path]) => path);
    expect(offenders).toEqual([]);
  });

  it('requires variant="inherit" on every <Link> styled with buttonVariants()', () => {
    const offenders: string[] = [];

    for (const [path, content] of entries) {
      const linkMatches = content.match(/<Link\b[\s\S]*?>/g) ?? [];
      for (const tag of linkMatches) {
        if (tag.includes('buttonVariants(') && !/variant=["']inherit["']/.test(tag)) {
          offenders.push(`${path}: ${tag.replace(/\s+/g, ' ').slice(0, 120)}`);
        }
      }
    }

    expect(offenders).toEqual([]);
  });
});
