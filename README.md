# Nexo AI landing page

![Nexo AI](assets/nexo-ai-banner.svg)

The marketing page for [Nexo AI](https://github.com/piotrmaliga-git/nexo-ai), an AI-assisted
software development lifecycle (SDLC) toolkit for GitHub Copilot. It connects requirements,
specifications, planning, implementation, testing, and review through reusable agents and skills.

**Live site:** https://nexo-ai-landing-page.vercel.app

## Features

- English and Polish content, picked from the browser language and remembered after you switch.
- Dark and light themes, picked from the system setting and remembered after you switch.
- Pre-rendered HTML, so search engines and slow connections see the page before JavaScript loads.
- Keyboard and screen-reader friendly: skip link, visible focus, and reduced-motion support.
- Contact form with EmailJS delivery and English/Polish success and error notifications.
- Responsive toolchain overview explaining the roles of Copilot, OpenSpec, GitHub, Playwright, and Chrome DevTools.

## Tech stack

| Area       | Tool                                                     |
| ---------- | -------------------------------------------------------- |
| UI         | React 19, TypeScript                                     |
| Styling    | styled-components                                        |
| Build      | Vite                                                     |
| Lint       | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)    |
| Format     | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)  |
| Tests      | Vitest, Playwright                                       |
| Icons/font | Lucide, Primer Octicons React, country-flag-icons, Inter |

## Getting started

Requires Node.js 20.19 or newer.

```sh
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Contact form setup

Create an ignored `.env.local` file in the repository root:

```dotenv
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The form uses EmailJS service `service_fbcf74h` through its REST API.
Find the template ID under **Email Templates** and the public key under
**Account > API Keys** in the EmailJS dashboard. The service ID is not a public key.
Restart Vite after changing these values; production deployments require them at build time.
Vite exposes these values in the browser: use only the public key, never a private key.

Configure the template to accept `{{email}}`, `{{title}}`, and `{{message}}`.
Use `{{email}}` as Reply-To and a fixed recipient in the template, not a visitor-controlled recipient.
Enable EmailJS's domain allowlist for the deployed site (and localhost for development).

The form accepts email addresses from any provider using standard browser email validation.
Invalid addresses and missing required fields are rejected before sending a request.
Email, subject, and message are required; whitespace-only values are rejected.
Field-specific errors are shown below the inputs, and focus moves to the first invalid field.
Sending disables the form to prevent duplicate submissions.
Success clears the form; failures preserve the entered values for retry.
Missing configuration shows an explicit error rather than claiming the message was sent.
Notifications are displayed as fixed top-right toasts through the contact component's
`notify(kind, message)` command and announced to screen readers. Each toast disappears
after five seconds and can be dismissed earlier with its close (X) icon.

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
| `npm run test:e2e`  | Build the site and run Chromium E2E tests.                   |

## Browser tests

Run `npm install`, then `npx playwright install chromium` once and `npm run test:e2e`.
The suite builds and serves the production site on port 5188, separately from the development server.
It covers both languages, saved language/theme choices, desktop and mobile navigation,
FAQ expansion, required-field validation, and contact success, failure, retry, dismissal,
and five-second notification expiry.

EmailJS requests are intercepted in every test. The build uses dummy public configuration;
no real messages are sent and no GitHub secrets are required.
Specs live in `e2e/` and the shared page object lives in `e2e/pages/`.
Failure screenshots and traces are saved in `test-results/`; open the HTML report with
`npx playwright show-report`.

The same PR suite runs axe WCAG A/AA checks for English and Polish in both themes,
including the invalid contact form, plus keyboard skip-link and language-picker checks.
SEO checks verify crawlable pre-rendered content without JavaScript, canonical/social
metadata, structured data, robots.txt, sitemap.xml, and localized metadata updates.
Automated accessibility checks do not replace manual screen-reader and usability review.

## Security and SEO deployment

`vercel.json` configures MIME-sniffing protection, a strict cross-origin referrer policy,
disabled camera/microphone/geolocation access, and CSP restrictions on document base URLs
and embedded objects. These headers apply only after deployment to Vercel, not to Vite.
This is a limited CSP, not a complete script allowlist or an XSS guarantee. The page uses
inline theme initialization and styled-components, so a stricter policy requires a tested
hash/nonce strategy. EmailJS's domain allowlist and service-side abuse protection still
need configuration in EmailJS; client validation cannot enforce them.

The canonical URL, social URL, structured-data URL, robots.txt, and sitemap.xml must all
match the actual public deployment. The page has one canonical URL and client-side
language preferences; Polish is not separately pre-rendered or indexed at a locale URL.
Do not add hreflang links until distinct, crawlable localized routes exist.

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

## Adding or changing text

All copy lives in `src/shared/i18n`. Add a key to the `Translation` interface in `src/shared/types.ts`, then add the text to both `en.ts` and `pl.ts` - TypeScript fails the build if a language is missing a key.

Use a space before question marks in website copy in both languages.

Keep product claims aligned with the [Nexo AI README](https://github.com/piotrmaliga-git/nexo-ai)
and [plugin guide](https://github.com/piotrmaliga-git/nexo-ai/blob/main/plugin/README.md).
Nexo AI provides SDLC workflow instructions, not a standalone application. Installation and
per-project routing setup are separate; OpenSpec validation gates implementation, and the
repository-only evaluators support human review rather than guaranteeing agent execution.
When changing the English title or hero description, update the matching defaults in
`index.html` so the pre-rendered page and search metadata stay consistent.

The workflow illustration has a localized, human-readable accessible description.
Logo images beside visible brand text, and the logo within that illustration, use empty
`alt` text intentionally to avoid redundant announcements. Decorative icons and flags are
hidden from assistive technology; controls have text or accessible labels.

GitHub marks use `MarkGithubIcon` from GitHub's official
[`@primer/octicons-react`](https://github.com/primer/octicons) library, not an embedded SVG.
The Octicons MIT notice remains in `public/licenses/octicons.txt`.

Source files contain no explanatory or lint-directive comments. The preference hook's
existing lint exception is configured specifically for that file in `.oxlintrc.json`:
it applies saved/browser preferences after hydration so the initial client render matches
the pre-rendered English HTML.

## How rendering works

`npm run build` builds the site, renders the English page to static HTML with `prerender.js`, and React hydrates it in the browser. A small inline script in `index.html` applies the saved theme before first paint to avoid a flash. The saved or detected language is applied right after hydration.

## Editor setup

Install the [Oxc extension](https://oxc.rs/docs/guide/usage/linter/editors.html) for your editor. For VS Code, the repository recommends it in `.vscode/extensions.json` and enables format and fix on save in `.vscode/settings.json`.

## Continuous integration and deployment

- **CI** uses `quality_check.yml`, `unit_tests.yml`, and `build_check.yml` for quality checks, unit tests, and production builds.
- **E2E** (`.github/workflows/e2e_tests.yml`) runs Chromium against a production build on every pull request and pushes to `main`, and uploads the HTML report and failure evidence.
- **Production deploy** runs after CI succeeds on `main`, using Vercel CLI to build and deploy. Add GitHub Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` before merging the workflow. Create a project-scoped token in Vercel and obtain the IDs from the locally linked `.vercel/project.json`; never commit credentials.
- **Preview deploys** continue to use Vercel's GitHub integration. That integration also deploys `main`, so it will duplicate production deployments until automatic Git deployments for `main` are disabled in Vercel. Disable them only after the Actions deployment has been verified; see [Vercel's external pipeline guide](https://vercel.com/docs/git/external-pipelines).
