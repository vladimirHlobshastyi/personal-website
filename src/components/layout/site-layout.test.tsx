import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CONTACTS } from '@/constants';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

describe('site chrome', () => {
  it('renders primary navigation and contact action in the header', () => {
    localStorage.setItem('theme-preference', 'light');
    render(<SiteHeader />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: /Let's talk/ })).toHaveAttribute(
      'href',
      CONTACTS.email.href,
    );
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
  });

  it('renders external social links and a downloadable resume in the footer', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
    expect(screen.getByRole('link', { name: CONTACTS.resume.label })).toHaveAttribute('download');
  });
});
