import { GB, PL } from 'country-flag-icons/react/3x2';

import logoUrl from '../../../assets/nexo-ai-logo.svg';
import type { Language, Theme } from '../types';

export const LOGO_URL = logoUrl;
export const REPOSITORY_URL = 'https://github.com/piotrmaliga-git/nexo-ai';
export const INSTALL_URL = `${REPOSITORY_URL}/blob/main/plugin/README.md#install-from-the-marketplace`;

export const DEFAULT_LANGUAGE: Language = 'en';
export const DEFAULT_THEME: Theme = 'dark';

export const STORAGE_KEYS = {
  language: 'nexo-language',
  theme: 'nexo-theme',
} as const;

export const THEME_COLORS: Record<Theme, string> = {
  dark: '#0b0e24',
  light: '#f4f6ff',
};

export const BACK_TO_TOP_SCROLL_THRESHOLD = 400;

export const LANGUAGES = [
  { code: 'en', name: 'English', Flag: GB },
  { code: 'pl', name: 'Polski', Flag: PL },
] as const satisfies readonly { code: Language; name: string; Flag: typeof GB }[];
