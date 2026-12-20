import { Moon, Sun } from 'lucide-react';

import { Arrow } from '../../shared/ui/Arrow';
import { Brand } from '../../shared/ui/Brand';
import { REPOSITORY_URL } from '../../shared/utils/constants';
import type { HeaderProps } from '../../shared/utils/interfaces';
import { HeaderActions, HeaderLayout, Navigation, ThemeToggle } from './Header.styles';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header({ content: t, language, theme, onLanguageChange, onThemeChange }: HeaderProps) {
  const themeLabel = theme === 'dark' ? t.light : t.dark;
  return (
    <HeaderLayout>
      <Brand />
      <Navigation aria-label={t.navigation}>
        <a href="#how-it-works">{t.how}</a>
        <a href="#toolkit">{t.toolkit}</a>
        <a href="#faq">{t.faq}</a>
        <a href={REPOSITORY_URL}>
          GitHub <Arrow />
        </a>
      </Navigation>
      <HeaderActions>
        <LanguageSwitcher label={t.language} language={language} onChange={onLanguageChange} />
        <ThemeToggle type="button" aria-label={themeLabel} title={themeLabel} onClick={onThemeChange}>
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </ThemeToggle>
      </HeaderActions>
    </HeaderLayout>
  );
}
