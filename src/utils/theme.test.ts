import { describe, expect, it } from 'vitest';
import { getThemeInitScript } from './theme';

describe('theme initialization script', () => {
  it('supports saved, legacy, and system theme preferences', () => {
    const script = getThemeInitScript();
    expect(script).toContain("key='theme-preference'");
    expect(script).toContain("legacyKey='theme'");
    expect(script).toContain("saved==='light'||saved==='dark'");
    expect(script).toContain("'(prefers-color-scheme: dark)'");
    expect(script).toContain("setAttribute('data-theme'");
  });

  it('guards browser storage access and falls back to the system preference', () => {
    const script = getThemeInitScript();
    expect(script).toContain('try{');
    expect(script).toContain('catch(e)');
    expect(script.match(/window\.matchMedia/g)).toHaveLength(4);
  });
});
