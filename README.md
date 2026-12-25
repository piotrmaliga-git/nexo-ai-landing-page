![Nexo AI](assets/nexo-ai-banner.svg)

## About

The marketing page for [Nexo AI](https://github.com/piotrmaliga-git/nexo-ai), an AI-assisted
software development lifecycle (SDLC) toolkit for GitHub Copilot. It connects requirements,
specifications, planning, implementation, testing, and review through reusable agents and skills.

**Live site:** https://nexo-ai-pjm.vercel.app/

## Contents

- [About](#about)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Project structure](#project-structure)

## Tech stack

| Area       | Tool                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI         | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)                                                                                                                           |
| Styling    | [styled-components](https://styled-components.com/)                                                                                                                                                     |
| Build      | [Vite](https://vite.dev/)                                                                                                                                                                               |
| Lint       | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)                                                                                                                                                   |
| Format     | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)                                                                                                                                                 |
| Tests      | [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/)                                                                                                                                    |
| Icons/font | [Lucide](https://lucide.dev/), [Primer Octicons React](https://github.com/primer/octicons), [country-flag-icons](https://github.com/catamphetamine/country-flag-icons), [Inter](https://rsms.me/inter/) |

## Getting started

Requires Git and Node.js 20.19 or newer.

Clone the repository:

```bash
git clone https://github.com/piotrmaliga-git/nexo-ai-landing-page.git
```

Enter the project directory:

```bash
cd nexo-ai-landing-page
```

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

To enable the contact form, set `EMAILJS_TEMPLATE_ID` and `EMAILJS_PUBLIC_KEY` in
`.env.local` or in the deployment environment, then restart or rebuild the site.
The existing `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` names also work;
the unprefixed names take precedence if both are set. These values are included in the
browser bundle, so use only an EmailJS public key, never a private key.

## Testing

Run these commands from the project directory after installing dependencies.

### Unit tests

Vitest checks preference detection and storage, and EmailJS delivery behavior.
Run the suite once:

```bash
npm test
```

Or re-run tests as files change:

```bash
npm run test:watch
```

### E2E tests

Playwright runs end-to-end, accessibility, and SEO tests in Chromium. Install the browser
once:

```bash
npx playwright install chromium
```

Run the browser suite:

```bash
npm run test:e2e
```

The suite builds and serves the production site on port 5188, separately from the development server.
It covers both languages, saved language/theme choices, desktop and mobile navigation,
FAQ expansion, required-field validation, and contact success, failure, retry, dismissal,
and five-second notification expiry.

EmailJS requests are intercepted in every test. The build uses dummy public configuration;
no real messages are sent and no GitHub secrets are required.
Specs live in `e2e/` and the shared page object lives in `e2e/pages/`.
Failure screenshots and traces are saved in `test-results/`; open the HTML report with:

```bash
npx playwright show-report
```

The suite runs axe WCAG A/AA checks for English and Polish in both themes,
including the invalid contact form, plus keyboard skip-link and language-picker checks.
SEO checks verify crawlable pre-rendered content without JavaScript, canonical/social
metadata, structured data, robots.txt, sitemap.xml, and localized metadata updates.
Automated accessibility checks do not replace manual screen-reader and usability review.

## Project structure

```text
assets/                 README-only images (banner); not shipped with the site
public/                 Files served as-is at the site root (robots.txt, sitemap.xml)
src/
├── assets/             Images used by the page (logo for navbar, footer, hero, and favicon)
├── components/
│   ├── layout/         Header, Footer, LanguageSwitcher, BackToTop
│   └── sections/       Hero, Features, Toolkit, Toolchain, Closing, Faq
│       └── contact/    Contact component, styles, EmailJS helper, and unit tests
├── shared/
│   ├── ui/             Small reusable UI used across the page (Brand, Arrow, StartButton)
│   ├── constants.ts    URLs, storage keys, theme colors, language list
│   ├── types.ts        Language, Theme, translation shape, and shared props
│   └── i18n/           English/Polish content and locale lookup
├── hooks/              usePreferences - language and theme state
├── styles/             Global styles and shared styled primitives (container, buttons, headings)
├── App.tsx             Page layout
├── main.tsx            Browser entry (hydrates the pre-rendered HTML)
└── entry-server.tsx    Server entry used by prerender.js
```

Conventions:

- Each component keeps its styles in a sibling `*.styles.ts` file.
- Styles shared by several components live in `src/styles`.
- Images used by the page live in `src/assets` and are imported, so Vite fingerprints them and applies the base path.
- Components used in more than one place live in `src/shared/ui`; components used once stay with their feature.
- Group sections with their own delivery logic and tests in a section folder, as with `contact/`.
- Keep shared modules named by purpose rather than grouping unrelated code under `utils`.
- Keep state local to its owner: application preferences in `usePreferences`, menu state in
  `Header`, and submission/validation state in `Contact`. Introduce context or a state library
  only when multiple independent consumers need shared state.
