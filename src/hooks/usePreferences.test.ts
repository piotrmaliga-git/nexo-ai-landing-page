import { afterEach, describe, expect, it, vi } from 'vitest';

import { detectLanguage, isLanguage, isTheme, readPreference } from './usePreferences';

describe('detectLanguage', () => {
  it.each(['pl', 'pl-PL', 'PL'])('uses Polish for %s', (value) => {
    expect(detectLanguage(value)).toBe('pl');
  });

  it.each(['en-US', 'de', 'plk', ''])('falls back to English for %j', (value) => {
    expect(detectLanguage(value)).toBe('en');
  });
});

describe('preference guards', () => {
  it('accepts only supported values', () => {
    expect(isLanguage('pl')).toBe(true);
    expect(isLanguage('de')).toBe(false);
    expect(isTheme('light')).toBe(true);
    expect(isTheme(null)).toBe(false);
  });
});

describe('readPreference', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns a valid stored value', () => {
    vi.stubGlobal('localStorage', { getItem: () => 'light' });
    expect(readPreference('nexo-theme', 'dark', isTheme)).toBe('light');
  });

  it('returns the fallback for an invalid stored value', () => {
    vi.stubGlobal('localStorage', { getItem: () => 'blue' });
    expect(readPreference('nexo-theme', 'dark', isTheme)).toBe('dark');
  });

  it('returns the fallback when storage is unavailable', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked');
      },
    });
    expect(readPreference('nexo-theme', 'dark', isTheme)).toBe('dark');
  });
});
