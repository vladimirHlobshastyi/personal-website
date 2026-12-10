import { describe, expect, it } from 'vitest';
import { posts } from '@/constants/posts.data';
import {
  createBlogIndexJsonLd,
  createPostJsonLd,
  createPostMetadata,
  getRelatedPosts,
  getPostUrl,
} from './blog-page';

describe('blog page helpers', () => {
  const post = posts[0];

  it('builds canonical post metadata and returns empty metadata for a missing post', () => {
    expect(createPostMetadata(post)).toMatchObject({
      title: post.title,
      alternates: { canonical: `/blog/${post.slug}` },
      openGraph: { type: 'article', publishedTime: post.publishedAt },
    });
    expect(createPostMetadata(undefined)).toEqual({});
  });

  it('creates blog and post structured data from source posts', () => {
    const indexData = createBlogIndexJsonLd(posts);
    const postData = createPostJsonLd(post, 4);
    expect(indexData['@type']).toBe('Blog');
    expect(indexData.blogPost).toHaveLength(posts.length);
    expect(postData['@graph'][1]).toHaveProperty('timeRequired', 'PT4M');
    expect(postData['@graph'][0]).toMatchObject({
      itemListElement: [{}, {}, { name: post.title }],
    });
  });

  it('returns related posts excluding the current post and respects the limit', () => {
    expect(getRelatedPosts(posts, post.slug, 2)).toEqual(posts.slice(1, 3));
    expect(getRelatedPosts(posts, post.slug, 0)).toEqual([]);
    expect(getPostUrl(post.slug)).toContain(`/blog/${post.slug}`);
  });
});
