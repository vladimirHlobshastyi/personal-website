import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { projects } from '@/constants/projects.data';
import { getProjectShowcaseImages } from '@/utils/project';
import { ImageCarousel } from './image-carousel';

describe('ImageCarousel', () => {
  it('renders nothing when there are no images', () => {
    const { container } = render(<ImageCarousel title="Demo" images={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('changes slides with previous, next, and thumbnail controls', () => {
    render(<ImageCarousel title="Demo" images={['/one.webp', '/two.webp', '/three.webp']} />);
    expect(screen.getByText('01')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));
    expect(screen.getByText('02')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Previous screenshot' }));
    expect(screen.getByText('01')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Go to screenshot 3' }));
    expect(screen.getByText('03')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to screenshot 3' })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('updates the display ratio from the loaded image dimensions', () => {
    const { container } = render(<ImageCarousel title="Demo" images={['/wide.webp']} />);
    const image = screen.getByAltText('Demo — image 1');
    Object.defineProperties(image, {
      naturalWidth: { configurable: true, value: 1600 },
      naturalHeight: { configurable: true, value: 1000 },
    });

    fireEvent.load(image);
    expect(container.querySelector('.bg-surface-2')?.getAttribute('style')).toContain(
      'aspect-ratio: 1.6',
    );
  });

  it('toggles screenshot blurring when enabled', () => {
    render(<ImageCarousel title="Demo" images={['/one.webp']} blurScreenshots />);
    const revealButton = screen.getByRole('button', { name: 'Reveal screenshots' });
    expect(revealButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(revealButton);
    expect(screen.getByRole('button', { name: 'Re-blur screenshots' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('renders project images without duplicate React keys', () => {
    const project = projects.find(({ slug }) => slug === 'logistics-management-platform');
    expect(project).toBeDefined();
    if (!project) return;

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<ImageCarousel title={project.title} images={getProjectShowcaseImages(project)} />);

    expect(consoleError).not.toHaveBeenCalledWith(
      expect.stringContaining('same key'),
      expect.anything(),
    );
  });
});
