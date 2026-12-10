import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './avatar';
import { Badge } from './badge';
import { ArrowIcon } from './icon';
import { SocialIcon } from './social-icon';
import { Tag } from './tag';
import { TechIcon } from './tech-icon';
import { ConfidentialityNotice } from '@/components/features/confidentiality-notice';

describe('presentational components', () => {
  it('renders badges and tags with optional icon variants', () => {
    const { rerender } = render(<Badge className="custom">Featured</Badge>);
    expect(screen.getByText('Featured')).toHaveClass('custom');

    rerender(
      <Tag variant="onMedia" icon={false}>
        React
      </Tag>,
    );
    expect(screen.getByText('React')).toHaveClass('bg-white/10');
    expect(screen.getByText('React').querySelector('svg')).toBeNull();
  });

  it('renders a sized avatar and decorative arrow', () => {
    const { container } = render(
      <>
        <Avatar src="/avatar.webp" alt="Portrait" size={56} />
        <ArrowIcon className="custom-arrow" />
      </>,
    );
    expect(screen.getByAltText('Portrait').parentElement).toHaveStyle({
      width: '56px',
      height: '56px',
    });
    expect(container.querySelector('svg.custom-arrow')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders mapped and fallback technology and social icons', () => {
    const { container } = render(
      <>
        <TechIcon name="React Native" />
        <TechIcon name="Unmapped technology" />
        <SocialIcon name="linkedin" />
        <SocialIcon name="unknown" />
      </>,
    );
    expect(container.querySelectorAll('svg')).toHaveLength(3);
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(3);
  });

  it('renders the default and custom confidentiality notice', () => {
    const { rerender } = render(<ConfidentialityNotice />);
    expect(screen.getByRole('note', { name: 'Confidentiality notice' })).toHaveTextContent(
      'Project descriptions are based on commercial experience.',
    );

    rerender(<ConfidentialityNotice>Custom notice</ConfidentialityNotice>);
    expect(screen.getByRole('note')).toHaveTextContent('Custom notice');
  });
});
