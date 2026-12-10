import { describe, expect, it } from 'vitest';
import { posts, SITE } from '@/constants';
import { buildFeedXml } from './feed';
import { GET } from '../route';

describe('RSS feed builder', () => {
  it('emits valid RSS with every post and correctly decoded text', () => {
    const xml = buildFeedXml();
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    const items = [...document.querySelectorAll('item')];

    expect(document.querySelector('parsererror')).toBeNull();
    expect(document.querySelector('channel > title')?.textContent).toBe(`${SITE.name} Blog`);
    expect(items).toHaveLength(posts.length);
    expect(items[0].querySelector('title')?.textContent).toBe(posts[0].title);
    expect(items[0].querySelector('guid')?.textContent).toContain(`/blog/${posts[0].slug}`);
  });

  it('serves the feed with the RSS content type and cache headers', async () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/rss+xml');
    expect(response.headers.get('cache-control')).toContain('s-maxage=3600');
    expect(await response.text()).toContain('<rss version="2.0">');
  });
});
