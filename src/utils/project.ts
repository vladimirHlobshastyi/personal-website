import { projects } from '@/constants/projects.data';
import type { Project } from '@/types';

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectKeyTechnologies(project: Pick<Project, 'stack' | 'keyTechnologies'>) {
  return project.keyTechnologies ?? project.stack.slice(0, 3);
}

export function getProjectPreviewPath(slug: string) {
  return getProjectBySlug(slug)?.cover ?? '';
}

export function hasProjectRealScreenshots(project: Pick<Project, 'images'>) {
  return project.images.length > 0;
}

export function getProjectShowcaseImages(project: Pick<Project, 'cover' | 'images'>) {
  const preview = project.cover;

  if (!hasProjectRealScreenshots(project)) {
    return preview ? [preview] : [];
  }

  return project.images[0] === preview ? project.images : [preview, ...project.images];
}
