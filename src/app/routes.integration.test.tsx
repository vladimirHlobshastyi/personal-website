import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';
import AboutRoute from './about/page';
import ContactPage from './contact/page';
import RetroLinesRoute from './apps/retro-lines/page';
import BlogIndexPage from './blog/page';
import BlogPostPage from './blog/[slug]/page';
import WorkPage from './work/page';
import ProjectPage, {
  generateMetadata as generateProjectMetadata,
  generateStaticParams as generateProjectParams,
} from './work/[slug]/page';
import { posts, projects } from '@/constants';

describe('route composition', () => {
  it('renders the home page with featured work', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Products I’ve helped ship' })).toBeInTheDocument();
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/work');
  });

  it('renders the work index with every project card', () => {
    render(<WorkPage />);
    expect(screen.getByRole('heading', { name: 'Selected projects' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /View .* case study/ })).toHaveLength(
      projects.length,
    );
  });

  it('renders the about, contact, and app support routes', () => {
    const { unmount: unmountAbout } = render(<AboutRoute />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    unmountAbout();

    const { unmount: unmountContact } = render(<ContactPage />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    unmountContact();

    render(<RetroLinesRoute />);
    expect(screen.getByRole('heading', { name: 'Retro Lines' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'target',
      '_blank',
    );
  });

  it('renders the blog index and all post links', () => {
    render(<BlogIndexPage />);
    expect(screen.getByRole('heading', { name: 'Blog' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Read article/ })).toHaveLength(posts.length);
  });

  it('renders a project detail, produces metadata, and generates static params', async () => {
    const slug = 'logistics-management-platform';
    const page = await ProjectPage({ params: Promise.resolve({ slug }) });
    render(page);

    expect(screen.getByRole('heading', { name: 'Freight Rate Platform' })).toBeInTheDocument();
    expect(screen.getByText('Responsibilities')).toBeInTheDocument();
    expect(await generateProjectMetadata({ params: Promise.resolve({ slug }) })).toMatchObject({
      title: 'Freight Rate Platform Case Study',
    });
    expect(generateProjectParams()).toEqual(
      projects.map(({ slug: projectSlug }) => ({ slug: projectSlug })),
    );
  });

  it('renders a blog detail and read-next content', async () => {
    const post = posts[0];
    const page = await BlogPostPage({ params: Promise.resolve({ slug: post.slug }) });
    render(page);

    expect(screen.getByRole('heading', { name: post.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Read next' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to blog' })).toHaveAttribute('href', '/blog');
  });

  it('routes unknown dynamic slugs to not-found', async () => {
    await expect(
      ProjectPage({ params: Promise.resolve({ slug: 'not-a-project' }) }),
    ).rejects.toThrow('NEXT_NOT_FOUND');
    await expect(BlogPostPage({ params: Promise.resolve({ slug: 'not-a-post' }) })).rejects.toThrow(
      'NEXT_NOT_FOUND',
    );
  });
});
