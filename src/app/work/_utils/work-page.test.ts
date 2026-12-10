import { describe, expect, it } from 'vitest';
import { projects, SITE } from '@/constants';
import {
  createProjectJsonLd,
  createProjectMetadata,
  createWorkCollectionJsonLd,
} from './work-page';

describe('work page helpers', () => {
  const project = projects.find(({ slug }) => slug === 'retro-lines') ?? projects[0];

  it('builds project metadata and omits it when project data is unavailable', () => {
    expect(createProjectMetadata(project, project.cover)).toMatchObject({
      title: `${project.title} Case Study`,
      alternates: { canonical: `/work/${project.slug}` },
      openGraph: { type: 'article' },
    });
    expect(createProjectMetadata(undefined, undefined)).toEqual({});
    expect(createProjectMetadata(project, undefined)).toEqual({});
  });

  it('builds collection and case study JSON-LD with canonical URLs', () => {
    const collection = createWorkCollectionJsonLd(projects);
    const caseStudy = createProjectJsonLd(project, project.cover);
    expect(collection.hasPart).toHaveLength(projects.length);
    expect(collection.hasPart[0].url).toContain('/work/');
    expect(caseStudy['@graph'][0]).toMatchObject({
      itemListElement: [{}, {}, { item: `${SITE.url}/work/${project.slug}` }],
    });
    expect(caseStudy['@graph'][1]).toHaveProperty('image', project.cover);
  });
});
