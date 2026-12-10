import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { projects } from '@/constants/projects.data';
import {
  getProjectBySlug,
  getProjectKeyTechnologies,
  getProjectPreviewPath,
  getProjectShowcaseImages,
  hasProjectRealScreenshots,
} from './project';

describe('project utilities', () => {
  it('finds projects by slug and returns undefined for unknown slugs', () => {
    expect(getProjectBySlug('retro-lines')?.title).toBe('Retro Lines');
    expect(getProjectBySlug('missing-project')).toBeUndefined();
  });

  it('returns preview paths with an empty fallback', () => {
    expect(getProjectPreviewPath('retro-lines')).toBe('/images/retro-lines-cover.webp');
    expect(getProjectPreviewPath('missing-project')).toBe('');
  });

  it('prefers curated key technologies and falls back to the first three stack entries', () => {
    const project = projects.find(({ slug }) => slug === 'clinical-education-platform');
    expect(project).toBeDefined();
    if (!project) return;

    expect(getProjectKeyTechnologies(project)).toEqual([
      'React 19',
      'TypeScript',
      'TanStack Query',
    ]);
    expect(
      getProjectKeyTechnologies({ stack: ['React', 'Next.js', 'TypeScript', 'Tailwind'] }),
    ).toEqual(['React', 'Next.js', 'TypeScript']);
  });

  it('returns only unique showcase images, preserving cover-first order', () => {
    const project = projects.find(({ slug }) => slug === 'logistics-management-platform');
    expect(project).toBeDefined();
    if (!project) return;

    const images = getProjectShowcaseImages(project);
    expect(images).toEqual([project.cover, '/images/case-01-03.webp', '/images/case-01-01.webp']);
    expect(new Set(images).size).toBe(images.length);
  });

  it('uses the cover as the only preview when a project has no screenshots', () => {
    const project = { cover: '/cover.webp', images: [] };
    expect(hasProjectRealScreenshots(project)).toBe(false);
    expect(getProjectShowcaseImages(project)).toEqual(['/cover.webp']);
    expect(getProjectShowcaseImages({ cover: '', images: [] })).toEqual([]);
  });

  it('keeps project slugs unique and every referenced project image available', () => {
    const slugs = projects.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const project of projects) {
      const images = getProjectShowcaseImages(project);
      expect(new Set(images).size, project.slug).toBe(images.length);
      for (const image of [project.cover, ...project.images]) {
        expect(existsSync(path.join(process.cwd(), 'public', image.slice(1))), image).toBe(true);
      }
    }
  });
});
