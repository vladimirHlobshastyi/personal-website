import Link from 'next/link';
import { ProjectCard } from '@/components/features';
import { ArrowIcon } from '@/components/ui';
import { ROUTES } from '@/constants';
import { getProjectBySlug } from '@/utils';
import { FEATURED_PROJECT_SLUG, SUPPORTING_PROJECT_SLUGS } from '../../_constants/home.constants';

const PROJECT_SLUGS = [FEATURED_PROJECT_SLUG, ...SUPPORTING_PROJECT_SLUGS];

export function SelectedWorkSection() {
  const projects = PROJECT_SLUGS.map((slug) => {
    const project = getProjectBySlug(slug);

    if (!project) {
      throw new Error(`Selected work project not found: ${slug}`);
    }

    return project;
  });

  return (
    <section className="mt-[clamp(3.5rem,7vw,6rem)]">
      <div className="mb-8 flex items-end justify-between gap-8 max-md:flex-col max-md:items-start">
        <div>
          <p className="text-accent before:bg-accent/50 mb-5 inline-flex items-center gap-3 text-xs font-bold tracking-[.14em] uppercase before:block before:h-px before:w-10">
            Selected work
          </p>
          <h2 className="tracking-tightest text-[clamp(2.25rem,4.3vw,3.5rem)] leading-[1] font-semibold">
            Products I’ve helped ship
          </h2>
        </div>
        <Link
          href={ROUTES.work}
          className="text-fg group inline-flex shrink-0 items-center gap-2 text-sm font-bold"
        >
          All projects
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <p className="text-muted mb-8 max-w-3xl text-sm leading-6">
        Commercial work is shown with anonymized names and visuals where needed.
      </p>

      <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index === 0}
            featured={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
