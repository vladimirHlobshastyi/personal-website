import { describe, expect, it } from 'vitest';
import { posts, projects, SITE } from '@/constants';
import { createHomePageJsonLd } from './home-page';
import { createRootJsonLd } from './root-layout';

describe('site structured data', () => {
  it('connects the home page to the site and person entities', () => {
    const data = createHomePageJsonLd();
    const page = data['@graph'][0];
    expect(page['@type']).toBe('HomePage');
    expect(page.url).toBe(SITE.url);
    expect(page.mainEntity).toEqual({ '@id': `${SITE.url}/#person` });
  });

  it('includes the site person and website entities in root JSON-LD', () => {
    const data = createRootJsonLd();
    expect(data['@graph'].map((item) => item['@type'])).toEqual(['Person', 'WebSite']);
    expect(data['@graph'][0].sameAs).toEqual(SITE.sameAs);
    expect(data['@graph'][1].publisher).toEqual({ '@id': `${SITE.url}/#person` });
  });

  it('keeps all published content discoverable from its source collections', () => {
    expect(projects.length).toBeGreaterThan(0);
    expect(posts.length).toBeGreaterThan(0);
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
    expect(new Set(posts.map(({ slug }) => slug)).size).toBe(posts.length);
  });
});
