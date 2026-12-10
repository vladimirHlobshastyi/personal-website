import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PostBody } from './post-body';

describe('PostBody', () => {
  it('renders markdown structure, tables, and safe external links', () => {
    render(
      <PostBody
        content={
          '## Heading\n\nA **bold** statement and [source](https://example.com).\n\n| A | B |\n| - | - |\n| 1 | 2 |'
        }
      />,
    );

    expect(screen.getByRole('heading', { name: 'Heading' })).toBeInTheDocument();
    expect(screen.getByText('bold')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'source' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('renders fenced code blocks separately from inline code', () => {
    render(<PostBody content={'Use `inline` here.\n\n```ts\nconst value = 1;\n```'} />);
    expect(screen.getByText('inline').tagName).toBe('CODE');
    expect(screen.getByText('const value = 1;').tagName).toBe('CODE');
    expect(screen.getByText('const value = 1;')).toHaveClass('block');
  });
});
