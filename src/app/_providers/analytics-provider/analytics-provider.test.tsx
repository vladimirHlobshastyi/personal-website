import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePathname, useSearchParams } from 'next/navigation';
import { AnalyticsProvider } from './analytics-provider';

vi.mock('../../_constants/analytics.constants', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../_constants/analytics.constants')>()),
  GA_MEASUREMENT_ID: 'G-TEST',
}));

afterEach(() => {
  delete window.gtag;
  vi.mocked(usePathname).mockReturnValue('/');
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as never);
});

describe('AnalyticsProvider', () => {
  it('tracks page views and project views with query parameters', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    vi.mocked(usePathname).mockReturnValue('/work/retro-lines');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('ref=home') as never);

    render(<AnalyticsProvider />);

    expect(gtag).toHaveBeenCalledWith(
      'event',
      'page_view',
      expect.objectContaining({
        page_path: '/work/retro-lines?ref=home',
        page_location: `${window.location.origin}/work/retro-lines?ref=home`,
      }),
    );
    expect(gtag).toHaveBeenCalledWith(
      'event',
      'project_view',
      expect.objectContaining({ project_slug: 'retro-lines' }),
    );
  });

  it('tracks marked actions and outbound links, then removes the listener', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    const { container, unmount } = render(
      <>
        <AnalyticsProvider />
        <a
          href="https://external.example/path"
          data-analytics-event="contact_click"
          data-analytics-label="footer_email"
        >
          Contact
        </a>
      </>,
    );

    const link = container.querySelector('a');
    expect(link).not.toBeNull();
    if (!link) return;
    const dispatchClick = () => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      event.preventDefault();
      link.dispatchEvent(event);
    };
    dispatchClick();

    expect(gtag).toHaveBeenCalledWith(
      'event',
      'contact_click',
      expect.objectContaining({ label: 'footer_email', href: 'https://external.example/path' }),
    );
    expect(gtag).toHaveBeenCalledWith(
      'event',
      'outbound_click',
      expect.objectContaining({ link_domain: 'external.example', link_text: 'Contact' }),
    );

    const callsBeforeUnmount = gtag.mock.calls.length;
    unmount();
    dispatchClick();
    expect(gtag).toHaveBeenCalledTimes(callsBeforeUnmount);
  });
});
