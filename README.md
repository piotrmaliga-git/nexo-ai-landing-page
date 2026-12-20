# Nexo AI landing page

![Nexo AI](assets/nexo-ai-banner.svg)

The marketing page for [Nexo AI](https://github.com/piotrmaliga-git/nexo-ai) — reusable agents and skills for GitHub Copilot.

**Live site:** https://nexo-ai-landing-page.vercel.app

## Features

- English and Polish content, picked from the browser language and remembered after you switch.
- Dark and light themes, picked from the system setting and remembered after you switch.
- Pre-rendered HTML, so search engines and slow connections see the page before JavaScript loads.
- Keyboard and screen-reader friendly: skip link, visible focus, and reduced-motion support.

## Tech stack

| Area       | Tool                                                    |
| ---------- | ------------------------------------------------------- |
| UI         | React 19, TypeScript                                    |
| Styling    | styled-components                                       |
| Build      | Vite                                                    |
| Lint       | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)   |
| Format     | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) |
| Tests      | Vitest                                                  |
| Icons/font | Lucide, country-flag-icons, Inter                       |

## Getting started

Requires Node.js 20.19 or newer.

```sh
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command             | What it does                                                 |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Start the development server with hot reload.                |
| `npm run build`     | Type-check, build, and pre-render the site into `dist/`.     |
| `npm run preview`   | Serve the built `dist/` folder locally.                      |
| `npm run typecheck` | Run the TypeScript compiler without emitting files.          |
| `npm run lint`      | Lint with Oxlint. `npm run lint:fix` applies safe fixes.     |
| `npm run format`    | Format files with Oxfmt. `npm run format:check` only checks. |
| `npm test`          | Run unit tests once. `npm run test:watch` re-runs on change. |

## Project structure

```text
assets/                 README-only images (banner); not shipped with the site
public/                 Files served as-is at the site root (robots.txt, sitemap.xml)
src/
├── assets/             Images used by the page (logo for navbar, footer, hero, and favicon)
├── components/
│   ├── layout/         Header, Footer, LanguageSwitcher, BackToTop
│   └── sections/       Hero, Features, Toolkit, Faq, Closing
├── shared/
│   ├── ui/             Small reusable UI used across the page (Brand, Arrow, StartButton)
│   └── utils/
│       ├── constants/  URLs, storage keys, theme colors, language list
│       ├── interfaces/ Translation shape and component props
│       ├── translations/ en.ts, pl.ts
│       └── types/      Language and Theme
├── hooks/              usePreferences — language and theme state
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

## Adding or changing text

All copy lives in `src/shared/utils/translations`. Add a key to the `Translation` interface in `src/shared/utils/interfaces`, then add the text to both `en.ts` and `pl.ts` — TypeScript fails the build if a language is missing a key.

## How rendering works

`npm run build` builds the site, renders the English page to static HTML with `prerender.js`, and React hydrates it in the browser. A small inline script in `index.html` applies the saved theme before first paint to avoid a flash. The saved or detected language is applied right after hydration.

## Editor setup

Install the [Oxc extension](https://oxc.rs/docs/guide/usage/linter/editors.html) for your editor. For VS Code, the repository recommends it in `.vscode/extensions.json` and enables format and fix on save in `.vscode/settings.json`.

## Continuous integration and deployment

- **CI** (`.github/workflows/ci.yml`) runs lint, format check, tests, and build on every pull request, push to `main`, and manual run.
- **Production deploy** runs after CI succeeds on `main`, using Vercel CLI to build and deploy. Add GitHub Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` before merging the workflow. Create a project-scoped token in Vercel and obtain the IDs from the locally linked `.vercel/project.json`; never commit credentials.
- **Preview deploys** continue to use Vercel's GitHub integration. That integration also deploys `main`, so it will duplicate production deployments until automatic Git deployments for `main` are disabled in Vercel. Disable them only after the Actions deployment has been verified; see [Vercel's external pipeline guide](https://vercel.com/docs/git/external-pipelines).
