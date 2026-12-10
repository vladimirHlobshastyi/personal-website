import { afterEach, describe, expect, it, vi } from 'vitest';

describe('analytics script builders', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('omits analytics scripts when IDs are not configured', async () => {
    vi.stubEnv('NEXT_PUBLIC_GA_MEASUREMENT_ID', '');
    vi.stubEnv('NEXT_PUBLIC_CLARITY_PROJECT_ID', '');
    vi.resetModules();

    const scripts = await import('./analytics-scripts');
    expect(scripts.getGoogleAnalyticsScriptSrc()).toBeNull();
    expect(scripts.getGoogleAnalyticsInitScript()).toBeNull();
    expect(scripts.getClarityInitScript()).toBeNull();
  });

  it('encodes Google IDs and embeds configured IDs as JSON strings', async () => {
    vi.stubEnv('NEXT_PUBLIC_GA_MEASUREMENT_ID', 'G-TEST&ID');
    vi.stubEnv('NEXT_PUBLIC_CLARITY_PROJECT_ID', 'clarity-test');
    vi.resetModules();

    const scripts = await import('./analytics-scripts');
    expect(scripts.getGoogleAnalyticsScriptSrc()).toBe(
      'https://www.googletagmanager.com/gtag/js?id=G-TEST%26ID',
    );
    expect(scripts.getGoogleAnalyticsInitScript()).toContain('"G-TEST&ID"');
    expect(scripts.getGoogleAnalyticsInitScript()).toContain('send_page_view: false');
    expect(scripts.getClarityInitScript()).toContain('"clarity-test"');
  });
});
