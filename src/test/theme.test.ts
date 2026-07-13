import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { applyTheme, resolveTheme, THEME_STORAGE_KEY } from '@/lib/theme';

describe('theme helpers', () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.colorScheme = '';
  });

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    vi.restoreAllMocks();
  });

  it('resolves the saved theme from localStorage', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');

    expect(resolveTheme()).toBe('dark');
  });

  it('falls back to the system preference when no theme is saved', () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as typeof window.matchMedia;

    expect(resolveTheme()).toBe('dark');
  });

  it('applies the theme class and color scheme', () => {
    applyTheme('dark');

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
