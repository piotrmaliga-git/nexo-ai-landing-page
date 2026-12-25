import { useEffect } from 'react';

import { BackToTop } from './components/layout/BackToTop';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Closing } from './components/sections/Closing';
import { Contact } from './components/sections/contact/Contact';
import { Faq } from './components/sections/Faq';
import { Features } from './components/sections/Features';
import { Hero } from './components/sections/Hero';
import { Toolchain } from './components/sections/Toolchain';
import { Toolkit } from './components/sections/Toolkit';
import { usePreferences } from './hooks/usePreferences';
import { translations } from './shared/i18n';
import { Reveal } from './shared/ui/Reveal';
import { GlobalStyle, PageShell, SkipLink } from './styles/global';

export default function App() {
  const { language, theme, changeLanguage, changeTheme } = usePreferences();
  const content = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.heroDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', content.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', content.heroDescription);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', language === 'pl' ? 'pl_PL' : 'en_US');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', content.pageTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', content.heroDescription);
  }, [language, content]);

  return (
    <>
      <GlobalStyle />
      <PageShell>
        <SkipLink href="#main-content">{content.skip}</SkipLink>
        <Header
          content={content}
          language={language}
          theme={theme}
          onLanguageChange={changeLanguage}
          onThemeChange={changeTheme}
        />
        <main id="main-content" tabIndex={-1}>
          <Reveal>
            <Hero content={content} />
          </Reveal>
          <Reveal>
            <Features content={content} />
          </Reveal>
          <Reveal>
            <Toolkit content={content} />
          </Reveal>
          <Reveal>
            <Toolchain content={content} />
          </Reveal>
          <Reveal>
            <Closing content={content} />
          </Reveal>
          <Reveal>
            <Contact content={content} />
          </Reveal>
          <Reveal>
            <Faq content={content} />
          </Reveal>
        </main>
        <Footer content={content} />
        <BackToTop label={content.backToTop} />
      </PageShell>
    </>
  );
}
