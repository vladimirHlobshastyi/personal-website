import { describe, expect, it } from 'vitest';
import { posts } from '@/constants/posts.data';
import {
  formatBlogCardDate,
  formatBlogHeroDate,
  getAllPostTags,
  getPostBySlug,
  getPostReadMin,
} from './blog';

describe('blog utilities', () => {
  it('finds posts by slug and returns undefined for unknown slugs', () => {
    expect(getPostBySlug(posts[0].slug)).toBe(posts[0]);
    expect(getPostBySlug('missing-post')).toBeUndefined();
  });

  it('returns unique sorted tags across all posts', () => {
    const tags = getAllPostTags();
    expect(tags).toEqual([...new Set(tags)].sort());
    expect(tags.length).toBeGreaterThan(0);
  });

  it('formats card and hero dates in UTC with the expected detail', () => {
    expect(formatBlogCardDate('2026-08-06')).toBe('Aug 6, 2026');
    expect(formatBlogHeroDate('2026-08-06')).toBe('August 6, 2026');
  });

  it('estimates a nonzero reading time for every published post', () => {
    for (const post of posts) {
      expect(getPostReadMin(post), post.slug).toBeGreaterThanOrEqual(1);
    }
  });
});
