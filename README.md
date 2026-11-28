# Resume

This is my resume — a single-page, static personal resume site for Kristian List, built with SvelteKit and localized in Danish, English, and Spanish via [Tolgee](https://tolgee.io).

## Architecture

A single-route SvelteKit app, prerendered to static files with SSR disabled ([+layout.ts](src/routes/+layout.ts)) — effectively a static SPA.

- [src/routes/+layout.svelte](src/routes/+layout.svelte) — global shell: background image, cursor-following gradient, header (language picker, dark mode toggle, mobile nav), and the Tolgee provider wrapping the page.
- [src/routes/+page.svelte](src/routes/+page.svelte) — the entire resume: profile/intro column (sticky on large screens) plus About, Experience, and Education sections navigated by hash links.
- [src/components/](src/components/) — shared components: [tolgee.svelte](src/components/tolgee.svelte) (i18n setup), [header.svelte](src/components/header.svelte), [language.svelte](src/components/language.svelte), [cursor-gradient.svelte](src/components/cursor-gradient.svelte), [tag.svelte](src/components/tag.svelte), and a [timeline/](src/components/timeline/) family that wraps Flowbite's Timeline with localized date ranges and skill tags.
- [src/experience/](src/experience/) — one component per resume entry ([golfbox.svelte](src/experience/golfbox.svelte), [asom-net.svelte](src/experience/asom-net.svelte), [edducation.svelte](src/experience/edducation.svelte)). Job/education content lives here as `TimelineItem`s (titles, dates, skills), while all prose text comes from Tolgee translation keys.

All UI text goes through Tolgee's `$t(...)`. At runtime, translations are fetched from the Tolgee CDN (`BackendFetch` prefix in [tolgee.svelte](src/components/tolgee.svelte)); available languages are `da` (default), `en`, and `es`.

## Developer Guide

Prerequisites: Node.js and [pnpm](https://pnpm.io) (a `pnpm-lock.yaml` is committed; npm/yarn will work but won't use the lockfile).

```bash
pnpm install
pnpm dev          # vite dev --open — starts dev server and opens the browser
```

Other scripts (from [package.json](package.json)):

```bash
pnpm build        # production build to dist/
pnpm preview      # serve the production build locally
pnpm check        # svelte-check type checking (check:watch for watch mode)
pnpm lint         # prettier --check + eslint
pnpm format       # prettier --write
```

Conventions: Prettier (with the Svelte and Tailwind plugins) and ESLint (flat config, [eslint.config.js](eslint.config.js)) are configured at the root; styling is Tailwind CSS 4 with a CSS-first config in [src/app.css](src/app.css) — the `@theme` block defines the custom palette (`primary`, `secondary`, `accent`) and `@custom-variant dark` enables class-based dark mode, toggled by Flowbite's `DarkMode` component.

To change resume content: dates, titles, and skill tags are edited directly in the [src/experience/](src/experience/) components; the prose is edited in Tolgee (keys like `golfbox.head-of-project-management.part1`).

## Configuration

Two optional environment variables are read in [tolgee.svelte](src/components/tolgee.svelte), used only for in-context translation editing during development:

| Variable              | Purpose                                                          | Default                      |
| --------------------- | ---------------------------------------------------------------- | ---------------------------- |
| `VITE_TOLGEE_API_URL` | Tolgee API URL for the dev tools                                 | unset — Tolgee runs CDN-only |
| `VITE_TOLGEE_API_KEY` | Tolgee API key (secret — keep it in `.env`, which is gitignored) | unset                        |

Without them the site still works: translations load from the hardcoded Tolgee CDN prefix `https://cdn.tolg.ee/a195ca7439eb3915750960a830c12766`. The default language (`da`) and available languages (`da`, `en`, `es`) are set in the same file.

## Dependencies

From [package.json](package.json) — runtime:

- `@tolgee/svelte` ^7.3 — localization

Key dev dependencies:

- `@sveltejs/kit` ^3.4 with `svelte` ^5.59 (runes) and `vite` ^8.4
- `@sveltejs/adapter-static` ^4.0 — static prerendering
- `flowbite-svelte` ^1.33 / `flowbite-svelte-icons` ^3.1 / `flowbite` ^3.1 — UI components
- `tailwindcss` ^4.3 via `@tailwindcss/vite` (no PostCSS setup needed)
- `@iconify/svelte` ^5.2 — flag icons in the language picker
- `typescript` ^6.0, `eslint` ^10 (flat config) with `typescript-eslint`, `prettier` ^3

Note for the Cloudflare Pages build: SvelteKit 3 requires Node `>=22.17`. The Node version is pinned in [.node-version](.node-version) and the pnpm version in `packageManager` in [package.json](package.json).

No external services are required beyond the Tolgee CDN at runtime.

## Installation

```bash
git clone <this repo>
cd resume
pnpm install
pnpm dev
```

Optionally create a `.env` with the two `VITE_TOLGEE_*` variables above for in-context translation editing.

## Testing

There are no tests in this project, and no test script is defined in [package.json](package.json). The closest check is `pnpm check` (svelte-check) and `pnpm lint`.

## Deployment

The site is hosted on [Cloudflare Pages](https://pages.cloudflare.com), which is connected to this repository and builds automatically from the `main` branch — pushing to `main` deploys. It is served at [cv.kristianlist.dev](https://cv.kristianlist.dev) and [kristianlist.pages.dev](https://kristianlist.pages.dev).

`pnpm build` produces the fully static site in `dist/` (configured in the `sveltekit()` plugin options in [vite.config.ts](vite.config.ts) — SvelteKit 3 no longer reads `svelte.config.js`); the build configuration lives in the Cloudflare Pages dashboard, not in this repository.

## Caveats

- **Translations live outside the repo.** All prose is fetched from the Tolgee CDN at runtime; editing text requires access to the Tolgee project. The `staticData: {}` in [tolgee.svelte](src/components/tolgee.svelte) means nothing is bundled — if the CDN is unreachable the page shows only the "Loading..." fallback.
- **SSR is off and everything is prerendered** ([+layout.ts](src/routes/+layout.ts)) — server-only SvelteKit features won't work.
- **Easter egg:** switching the language to Spanish (`es`) overlays a sombrero on the profile photo ([+page.svelte](src/routes/+page.svelte)).
- The file [edducation.svelte](src/experience/edducation.svelte) has a misspelled name ("edducation") — if you rename it, update the import in [+page.svelte](src/routes/+page.svelte).

## Ownership & Support

Personal project, maintained by Kristian List ([github.com/kristianlist](https://github.com/kristianlist)). Contact via the links on the site itself, or open an issue on the repository.
