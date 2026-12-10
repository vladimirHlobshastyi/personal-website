import { describe, expect, it } from 'vitest';
import { SITE } from '@/constants';
import { aboutMetadata, createAboutPageJsonLd } from './about-page';

describe('about page metadata and structured data', () => {
  it('exposes canonical and social metadata', () => {
    expect(aboutMetadata).toMatchObject({
      title: 'About Vladimir Hlobchastyi',
      alternates: { canonical: '/about' },
      openGraph: { type: 'profile', url: `${SITE.url}/about` },
    });
  });

  it('links the about page to the canonical person entity', () => {
    const data = createAboutPageJsonLd();
    expect(data['@graph'][0]).toMatchObject({
      '@type': 'AboutPage',
      url: `${SITE.url}/about`,
      about: { '@id': `${SITE.url}/#person` },
    });
    expect(data['@graph'][1]['@type']).toBe('BreadcrumbList');
  });
});
