# ShiroMarketing

Marketing landing page for **Shiro** — a new-age SMS experience for Android. Built
with Angular 20 (standalone, zoneless) from the
[Figma design](https://www.figma.com/design/Vu5L9JxFwgV8Lcng0bcg8Q/Superflow-~-Marketing?node-id=6768-675).

## The landing page

A responsive single page (`src/app/landing/`) with:

- **Green gradient-bordered hero** — the signature 212° banded green gradient
  (`--shiro-gradient`) framing the brand pill, headline, sub-copy and feature
  checks.
- **Three phone feature highlights** — alternating left/right callouts
  (Clean Design, Focus View, Auto Forwarding) beside the app screenshots.
- **Closing call-to-action** — "Ready for the Modern SMS Experience?" + Download.
- **Download tooltips** — both Download buttons reveal a "Launching in 3 days"
  bubble on hover or keyboard focus (CSS-only, copy in `landing.constants.ts`).
- **Sticky frog mascot** — `position: fixed` bottom-right, clickable (smooth
  scrolls to the download CTA), and hidden on screens ≤ 768px.

Design tokens (colours, the gradient, fonts) live as CSS variables in
`src/styles.scss`; the full landing styles are namespaced under `.shiro-landing`
there. Static copy/assets are centralised in
`src/app/landing/landing.constants.ts`.

### Assets (`public/`, served at the web root)

| File | Purpose |
| --- | --- |
| `frog.png` | Frog mascot (exported from Figma) — brand mark + sticky FAB |
| `phone-inbox.jpg` | "Clean Design" inbox mockup |
| `phone-focus.jpg` | "Focus View" single-message mockup |
| `phone-forwarding.jpg` | "Auto Forwarding" mockup |
| `blog-forwarding-tab.png` | Guide screenshot — the Forwarding tab |
| `blog-forwarding-new-rule.png` | Guide screenshot — the new-rule sheet |
| `blog-settings.png` | Guide screenshot — Shiro's Settings tab |
| `blog-android-default-apps.png` | Guide screenshot — Android's Default apps screen |

Fonts: **Times New Roman** (hero/CTA serif), **Playfair Display** (feature
titles) and **Inter** (body) — the latter two loaded via Google Fonts in
`src/index.html`.

## Routes

| Path | Component | Notes |
| --- | --- | --- |
| `/` | `landing/landing.ts` | Marketing landing page |
| `/privacy` | `privacy/privacy.ts` | Privacy policy |
| `/blog` | `blog/blog.ts` | Guides index — one card per guide |
| `/blog/:slug` | `blog/blog-post.ts` | A single guide; unknown slugs render a not-found panel |
| `**` | — | Anything else redirects to `/` |

## Guides (`/blog`)

Two how-to guides ship today, both written from real app screenshots:

- **How to Auto-Forward SMS and OTPs to Another Number on Android**
  (`/blog/auto-forward-sms-otp-android`)
- **How to Change Your Default SMS App on Android**
  (`/blog/change-default-sms-app-android`)

Every guide is a data structure in `src/app/blog/blog.constants.ts` — slug,
search metadata, and a list of sections built from paragraphs, bullet points,
numbered steps and captioned screenshots. **To publish a new guide, append one
entry to `BLOG_POSTS`**; the index cards, the `/blog/:slug` route, the "next
guide" link and the head tags all derive from that list. No new component or
route is needed.

The slug reaches `BlogPost` as a signal input via
`withComponentInputBinding()` (wired in `app.config.ts`), so navigating between
guides re-resolves the article without a page reload.

Styles live in `src/styles.scss` under `.shiro-blog` (index) and `.shiro-post`
(article); both reuse the shared `.shiro-frame` / `.shiro-scroll` gradient frame.

### Shared navigation

`src/app/shared/site-nav.ts` (`SiteNav`, `.site-nav`) renders the brand pill and
the Download button with its launch tooltip on both guide pages. Download is a
deep link to `/#download`; `Landing` reads that fragment on first render and
jumps straight to the closing call-to-action. The landing page keeps its own
hero nav because its button scrolls in place rather than navigating.

Buttons (`.btn`), the tooltip (`.tooltip`) and `:focus-visible` are declared at
the top level of `src/styles.scss` under "Shared UI" — they used to be nested
inside `.shiro-landing`, which put them out of reach of every other page. The
`--frame` token (gradient border thickness) lives in `:root` for the same
reason: scoped to `.shiro-landing` it resolved to nothing elsewhere, and the
privacy and guide pages rendered with no visible green border.

### Page metadata

`src/app/shared/seo.ts` (`Seo`) keeps the document title, meta description,
Open Graph / Twitter tags and the canonical link in step with the routed page.
Every page component applies its own metadata constant on construction
(`LANDING_METADATA`, `PRIVACY_METADATA`, `BLOG_INDEX_METADATA`, and each
guide's `metaTitle` / `metaDescription`), so a shared blog URL never carries the
landing page's title.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
