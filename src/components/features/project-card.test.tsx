import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { projects } from '@/constants/projects.data';
import { ProjectCard } from './project-card';

describe('ProjectCard', () => {
  it('links to the project and displays its role and key technologies', () => {
    const project = projects.find(({ slug }) => slug === 'clinical-education-platform');
    expect(project).toBeDefined();
    if (!project) return;
    render(<ProjectCard project={project} />);

    expect(screen.getByRole('link', { name: `View ${project.title} case study` })).toHaveAttribute(
      'href',
      `/work/${project.slug}`,
    );
    expect(screen.getByText(project.role)).toBeInTheDocument();
    expect(screen.getByText('React 19 · TypeScript · TanStack Query')).toBeInTheDocument();
  });

  it('shows the featured label only when requested', () => {
    const project = projects[0];
    const { rerender } = render(<ProjectCard project={project} />);
    expect(screen.queryByText('Featured')).not.toBeInTheDocument();

    rerender(<ProjectCard project={project} featured />);
    expect(screen.getByText('Featured')).toBeInTheDocument();
  });
});
