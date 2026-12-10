import { describe, expect, it } from 'vitest';
import { posts, projects, ROUTES, SITE } from '@/constants';
import { buildSitemap } from './sitemap';
import robots from '../robots';
import sitemap from '../sitemap';

describe('sitemap builder', () => {
  it('includes static, project, and blog routes with unique URLs', () => {
    const sitemap = buildSitemap();
    const urls = sitemap.map(({ url }) => url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(SITE.url);
    expect(urls).toContain(`${SITE.url}${ROUTES.work}`);
    expect(urls).toContain(`${SITE.url}${ROUTES.blog}`);

    for (const project of projects) {
      expect(urls).toContain(`${SITE.url}${ROUTES.work}/${project.slug}`);
    }
    for (const post of posts) {
      expect(urls).toContain(`${SITE.url}${ROUTES.blog}/${post.slug}`);
    }
  });

  it('exports the framework route and crawler rules', () => {
    expect(sitemap()).toEqual(buildSitemap());
    expect(robots()).toMatchObject({
      rules: [{ userAgent: '*', allow: '/' }],
      sitemap: `${SITE.url}/sitemap.xml`,
      host: SITE.url,
    });
  });
});
