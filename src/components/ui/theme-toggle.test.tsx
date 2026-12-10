import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { THEME_LEGACY_STORAGE_KEY, THEME_PREFERENCE_STORAGE_KEY } from '@/constants';
import { ThemeToggle } from './theme-toggle';

afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  vi.unstubAllGlobals();
});

describe('ThemeToggle', () => {
  it('uses and updates a stored theme preference', async () => {
    localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, 'dark');
    localStorage.setItem(THEME_LEGACY_STORAGE_KEY, 'dark');
    render(<ThemeToggle />);

    const toggle = await screen.findByRole('button', { name: 'Switch to light theme' });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe('light');
    expect(localStorage.getItem(THEME_LEGACY_STORAGE_KEY)).toBeNull();
  });

  it('follows system preference and removes its listener on unmount', async () => {
    const addEventListener = vi.fn();
    const removeEventListener = vi.fn();
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: true,
        addEventListener,
        removeEventListener,
      })),
    );

    const { unmount } = render(<ThemeToggle />);
    expect(await screen.findByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(addEventListener).toHaveBeenCalledWith('change', expect.any(Function));

    unmount();
    await waitFor(() =>
      expect(removeEventListener).toHaveBeenCalledWith('change', expect.any(Function)),
    );
  });

  it('ignores invalid saved values and follows the system preference', async () => {
    localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, 'invalid');
    document.documentElement.setAttribute('data-theme', 'dark');
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addListener: vi.fn(), removeListener: vi.fn() })),
    );

    render(<ThemeToggle />);
    expect(await screen.findByRole('button', { name: 'Switch to dark theme' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});
