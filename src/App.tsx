import { useEffect } from 'react';

import { BackToTop } from './components/layout/BackToTop';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Closing } from './components/sections/Closing';
import { Contact } from './components/sections/Contact';
import { Faq } from './components/sections/Faq';
import { Features } from './components/sections/Features';
import { Hero } from './components/sections/Hero';
import { Toolkit } from './components/sections/Toolkit';
import { usePreferences } from './hooks/usePreferences';
import { translations } from './shared/utils/translations';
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
          <Hero content={content} />
          <Features content={content} />
          <Toolkit content={content} />
          <Faq content={content} />
          <Closing content={content} />
          <Contact content={content} />
        </main>
        <Footer content={content} />
        <BackToTop label={content.backToTop} />
      </PageShell>
    </>
  );
}
