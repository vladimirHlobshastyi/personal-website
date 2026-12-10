import { ConfidentialityNotice } from '@/components/features';
import { ArrowIcon, Badge, ImageCarousel } from '@/components/ui';
import type { Project } from '@/types';
import {
  getProjectKeyTechnologies,
  getProjectShowcaseImages,
  hasProjectRealScreenshots,
} from '@/utils';

type ProjectHeroProps = {
  project: Project;
};

export function ProjectHero({ project }: ProjectHeroProps) {
  const allImages = getProjectShowcaseImages(project);

  return (
    <>
      <header className="mb-8 max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <span className="text-accent before:bg-accent/50 inline-flex items-center gap-3 text-xs font-bold tracking-[.14em] uppercase before:block before:h-px before:w-10">
            Case Study
          </span>
          {project.badge ? <Badge>{project.badge}</Badge> : null}
        </div>
        <h1 className="tracking-tightest text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[.98] font-semibold">
          {project.title}
        </h1>
        <p className="text-muted mt-6 max-w-2xl text-lg leading-8">{project.subtitle}</p>

        {project.links && project.links.length > 0 ? (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-line bg-surface text-fg hover:border-accent hover:text-accent inline-flex items-center gap-2 border px-5 py-3 text-sm font-bold transition-colors"
              >
                {link.label}
                <ArrowIcon className="h-3.5 w-3.5 -rotate-45 transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <dl className="border-line bg-surface mb-10 border">
        <div className="grid sm:grid-cols-3">
          {[
            { label: 'Product', value: project.category },
            { label: 'Role', value: project.role },
            { label: 'Key tech', value: getProjectKeyTechnologies(project).join(' · ') },
          ].map((item) => (
            <div
              key={item.label}
              className="border-line border-b px-6 py-5 sm:border-r sm:last:border-r-0"
            >
              <dt className="text-muted text-xs font-bold tracking-[.14em] uppercase">
                {item.label}
              </dt>
              <dd className="text-fg mt-2 text-sm leading-6 font-medium">{item.value}</dd>
            </div>
          ))}
        </div>
        <div className="px-6 py-5">
          <dt className="text-muted text-xs font-bold tracking-[.14em] uppercase">My scope</dt>
          <dd className="text-fg mt-2 text-sm leading-6">{project.ownership}</dd>
        </div>
      </dl>

      {project.showConfidentialityNotice !== false ? (
        <ConfidentialityNotice className="mb-6" />
      ) : null}

      <ImageCarousel
        title={project.title}
        images={allImages}
        label={hasProjectRealScreenshots(project) ? 'Preview & Screenshots' : 'Project Preview'}
      />
    </>
  );
}
