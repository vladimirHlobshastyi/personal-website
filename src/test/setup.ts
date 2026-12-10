import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

type MockImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
};

vi.mock('next/image', async () => {
  const { createElement } = await import('react');

  return {
    default: (props: MockImageProps) => {
      const imageProps = { ...props };
      delete imageProps.fill;
      delete imageProps.priority;
      delete imageProps.sizes;
      return createElement('img', imageProps);
    },
  };
});

vi.mock('next/link', async () => {
  const { createElement } = await import('react');

  return {
    default: ({
      href,
      children,
      ...props
    }: AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      children: ReactNode;
    }) => createElement('a', { href, ...props }, children),
  };
});

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
  usePathname: vi.fn(() => '/'),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

afterEach(() => {
  cleanup();
});
