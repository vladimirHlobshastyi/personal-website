import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/constants';
import { ArrowIcon } from '@/components/ui';
import type { Project } from '@/types';
import { getProjectKeyTechnologies } from '@/utils';

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  featured?: boolean;
};

export function ProjectCard({ project, priority = false, featured = false }: ProjectCardProps) {
  const emphasizeInterface =
    project.slug === 'clinical-education-platform' ||
    project.slug === 'enterprise-management-platform';

  return (
    <Link
      href={`${ROUTES.work}/${project.slug}`}
      aria-label={`View ${project.title} case study`}
      className="group border-line bg-surface hover:border-line-strong hover:shadow-card focus-visible:outline-accent flex h-full flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="border-line bg-surface-2 relative aspect-[16/10] overflow-hidden border-b">
        <Image
          src={project.cover}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className={`object-cover transition-transform duration-500 motion-reduce:transition-none ${
            emphasizeInterface
              ? 'scale-[1.08] group-hover:scale-[1.1] motion-reduce:group-hover:scale-[1.08]'
              : 'group-hover:scale-[1.025] motion-reduce:group-hover:scale-100'
          }`}
        />
        {featured && (
          <span className="bg-bg/90 text-fg border-line absolute top-3 left-3 border px-3 py-1.5 text-[0.65rem] font-bold tracking-[.1em] uppercase backdrop-blur-sm">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-accent text-xs font-bold tracking-[.1em] uppercase">
          {project.category}
        </p>
        <h3 className="text-fg mt-3 text-[1.375rem] leading-tight font-semibold tracking-[-0.035em]">
          {project.title}
        </h3>
        <p className="text-muted mt-3 text-sm leading-6">{project.shortDescription}</p>

        <div className="mt-5 space-y-2 text-sm leading-6">
          <p className="text-muted">
            <span className="text-fg font-semibold">Role:</span> {project.role}
          </p>
          <p className="text-muted">
            <span className="text-fg font-semibold">Tech:</span>{' '}
            {getProjectKeyTechnologies(project).join(' · ')}
          </p>
        </div>

        <div className="mt-auto pt-6">
          <span className="border-line text-fg group-hover:text-accent flex items-center justify-between gap-3 border-t pt-5 text-sm font-semibold transition-colors">
            View case study
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          </span>
        </div>
      </div>
    </Link>
  );
}
