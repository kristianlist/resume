# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page, static personal resume site (Kristian List) built with SvelteKit + Svelte 5 (runes), localized in Danish (default), English, and Spanish via Tolgee.

## Commands

Use pnpm (pnpm-lock.yaml is committed).

```bash
pnpm install
pnpm dev          # dev server, opens browser
pnpm build        # static build to dist/
pnpm preview      # serve production build
pnpm check        # svelte-check type checking
pnpm lint         # prettier --check + eslint
pnpm format       # prettier --write
```

There are no tests and no test runner configured.

## Deployment

Cloudflare Pages builds from the `main` branch of this repo — pushing to `main` deploys to cv.kristianlist.dev / kristianlist.pages.dev. Build settings live in the Cloudflare dashboard, not the repo.

## Architecture

Single-route SvelteKit app, fully prerendered with SSR disabled (`src/routes/+layout.ts`: `prerender = true`, `ssr = false`), built with `@sveltejs/adapter-static` to `dist/`. Any server-only SvelteKit feature will not work.

SvelteKit 3: there is no `svelte.config.js`. Kit/Svelte options (adapter, preprocess) are passed to `sveltekit()` in `vite.config.ts`; `eslint.config.js` loads them via `@sveltejs/load-config`. `tsconfig.json` extends `$app/tsconfig` (generated into `node_modules/$app/` by `svelte-kit sync`, which `prepare` runs on install).

- `src/routes/+layout.svelte` — global shell: background image, cursor-following gradient, header (language picker, dark-mode toggle), and the Tolgee provider wrapping everything.
- `src/routes/+page.svelte` — the entire resume: sticky intro column plus About/Experience/Education sections navigated by hash links.
- `src/components/timeline/` — wrappers around Flowbite's Timeline that add localized date ranges (`from`/`to` as `Date`, `to: null` = "now") and skill `Tag`s.
- `src/experience/` — one component per resume entry. Structure (titles, dates, skills arrays) lives here; all prose comes from Tolgee keys. Note the misspelled filename `edducation.svelte` (imported as-is in `+page.svelte`).

### Localization (Tolgee)

Configured in `src/components/tolgee.svelte`. All UI text goes through `$t('key')`. Translations are NOT in the repo — they're fetched at runtime from the Tolgee CDN (`BackendFetch`), so editing prose requires the Tolgee project, not a code change. If the CDN is unreachable the page only shows the "Loading..." fallback. Optional env vars `VITE_TOLGEE_API_URL` / `VITE_TOLGEE_API_KEY` (in gitignored `.env`) enable in-context translation editing during dev. Languages: `da` (default), `en`, `es`. Switching to `es` overlays a sombrero on the profile photo (intentional easter egg in `+page.svelte`).

### Styling

Tailwind CSS 4 (CSS-first config — there is no `tailwind.config.*`) + flowbite-svelte v1. Everything lives in `src/app.css`: the `@theme` block defines the `primary`, `secondary`, `accent` color scales, `@custom-variant dark` enables class-based dark mode (toggled by Flowbite's `DarkMode` component — new styles need `dark:` variants), and `@source` directives pull in flowbite-svelte's classes. Prettier runs with the Svelte and Tailwind plugins (class order is enforced by `pnpm lint`; the Tailwind sorter reads `tailwindStylesheet` from `.prettierrc`).

Note: flowbite-svelte v1's internal Navbar open/close state self-closes within the same click in this setup, so `header.svelte` controls the mobile menu with its own `$state` and passes `onclick` to `NavHamburger` (which replaces the internal toggle).
