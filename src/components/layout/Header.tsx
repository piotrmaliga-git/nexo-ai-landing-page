import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';

import { Arrow } from '../../shared/ui/Arrow';
import { Brand } from '../../shared/ui/Brand';
import { REPOSITORY_URL } from '../../shared/utils/constants';
import type { HeaderProps } from '../../shared/utils/interfaces';
import { HeaderActions, HeaderLayout, MenuToggle, Navigation, ThemeToggle } from './Header.styles';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header({ content: t, language, theme, onLanguageChange, onThemeChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = theme === 'dark' ? t.light : t.dark;
  return (
    <HeaderLayout>
      <Brand />
      <Navigation id="site-navigation" aria-label={t.navigation} $open={menuOpen} onClick={() => setMenuOpen(false)}>
        <a href="#how-it-works">{t.how}</a>
        <a href="#toolkit">{t.toolkit}</a>
        <a href="#faq">{t.faq}</a>
        <a href="#contact">{t.contact}</a>
        <a href={REPOSITORY_URL}>
          GitHub <Arrow />
        </a>
      </Navigation>
      <HeaderActions>
        <LanguageSwitcher label={t.language} language={language} onChange={onLanguageChange} />
        <ThemeToggle type="button" aria-label={themeLabel} title={themeLabel} onClick={onThemeChange}>
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </ThemeToggle>
        <MenuToggle
          type="button"
          aria-label={menuOpen ? t.closeNavigation : t.openNavigation}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </MenuToggle>
      </HeaderActions>
    </HeaderLayout>
  );
}
