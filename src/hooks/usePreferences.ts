import { useEffect, useState } from 'react';

import { DEFAULT_LANGUAGE, DEFAULT_THEME, STORAGE_KEYS, THEME_COLORS } from '../utils/constants';
import type { Preferences } from '../utils/interfaces';
import type { Language, Theme } from '../utils/types';

export function isLanguage(value: string | null | undefined): value is Language {
  return value === 'en' || value === 'pl';
}

export function isTheme(value: string | null | undefined): value is Theme {
  return value === 'dark' || value === 'light';
}

export function detectLanguage(browserLanguage: string): Language {
  return /^pl(?:-|$)/i.test(browserLanguage) ? 'pl' : DEFAULT_LANGUAGE;
}

export function toggleTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}

export function readPreference<T extends string>(
  key: string,
  fallback: T,
  isValid: (value: string | null) => value is T,
): T {
  try {
    const value = localStorage.getItem(key);
    return isValid(value) ? value : fallback;
  } catch (error) {
    console.warn('Could not read page preferences:', error);
    return fallback;
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn('Could not save page preferences:', error);
  }
}

export function usePreferences(): Preferences {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  // Preferences are applied after hydration so the pre-rendered markup always matches the first client render.
  /* oxlint-disable react/set-state-in-effect */
  useEffect(() => {
    setLanguage(readPreference(STORAGE_KEYS.language, detectLanguage(navigator.language), isLanguage));
    const initialTheme = document.documentElement.dataset.theme;
    setTheme(isTheme(initialTheme) ? initialTheme : DEFAULT_THEME);
  }, []);
  /* oxlint-enable react/set-state-in-effect */

  function changeLanguage(value: Language) {
    setLanguage(value);
    savePreference(STORAGE_KEYS.language, value);
  }

  function changeTheme() {
    const next = toggleTheme(theme);
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
    savePreference(STORAGE_KEYS.theme, next);
  }

  return { language, theme, changeLanguage, changeTheme };
}
