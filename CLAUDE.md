# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Bootpack Digital website - a SvelteKit 5 static site using Tailwind CSS v4, TypeScript, and deployed on Dokploy. This is a marketing website with static prerendering enabled.

## Commands

### Development

```bash
bun dev          # Start development server
bun run build    # Build for production
bun run preview  # Preview production build locally
```

### Code Quality

```bash
bun run check          # Run svelte-check for type checking
bun run check:watch    # Run svelte-check in watch mode
bun run lint           # Run prettier and eslint checks
bun run format         # Format code with prettier
```

### Testing

```bash
bun test              # Run all tests (alias for test:e2e)
bun run test:e2e      # Run Playwright end-to-end tests
```

### Dependencies

```bash
bun run out           # Check for outdated packages
bun run up            # Update all dependencies
```

### Database (local dev)

```bash
bun run db:up         # Start local Postgres in Docker
bun run db:down       # Stop local Postgres
bun run db:generate   # Generate SQL migrations from Drizzle schema changes
bun run db:migrate    # Apply pending migrations to DATABASE_URL
bun run db:studio     # Open Drizzle Studio
```

## Architecture

### Framework Setup

- **SvelteKit 5** with adapter-node for static deployment
- **Prerendering**: Site is fully prerendered (set in `+layout.server.ts`)
- **Svelte 5**: Uses modern Svelte 5 syntax including `$props()`, `$derived`, and `{@render}` blocks
- **TypeScript**: Full TypeScript support with strict checking enabled

### Routing Structure

- Standard SvelteKit file-based routing in `src/routes/`
- Main pages: Home (`/`), Work (`/work`), About (`/about`), Open-source (`/open-source`), Contact (`/contact`)
- Bootpack for Good (`/bootpack-for-good`): landing page + application form for the
  quarterly free-website giveaway to Salt Lake–area nonprofits and community orgs
  (linked from the footer)
- Policies section with Termageddon integration for legal pages
- All pages are prerendered at build time

### Layout System

- Root layout (`+layout.svelte`) includes:
  - Global styles and font imports (Figtree Variable)
  - PostHog analytics integration (can be disabled via env)
  - Google Tag Manager via Partytown (web worker isolation)
  - View Transitions API for smooth page navigation
  - Structured data (JSON-LD) for SEO
  - Global Header, Footer, and FictiveRedirectModal components

### Styling

- **Tailwind CSS v4** with custom color palette (blue, navy, orange)
- Custom `@theme` configuration in `src/app.css`
- Tailwind Typography plugin for prose content
- Figtree Variable font as default font family

### Third-Party Integrations

#### Analytics

- **PostHog**: Client-side analytics with proxied API calls through `/ingest/*`
- Controlled by `PUBLIC_POSTHOG_ENABLED` env variable
- Custom pageview/pageleave tracking on navigation

#### Partytown

- Google Tag Manager runs in a web worker via Partytown
- Scripts proxied through `/proxytown/*` endpoints
- Prevents blocking main thread execution

#### Termageddon

- Legal policies (privacy, terms, cookies) fetched from Termageddon API
- Implementation in `src/functions/getTermageddonPolicyContent.ts`
- Policies loaded at build time via `+page.ts` load functions

### Security Headers

- Configured in `src/hooks.server.ts`
- Sets CSP, X-Frame-Options, X-Content-Type-Options, X-XSS-Protection headers

### Environment Variables

- `PUBLIC_POSTHOG_ENABLED`: Toggle PostHog analytics (default: enabled)
- `PUBLIC_TEST_CONTACT_FORM`: Short-circuits the contact form and the Bootpack for
  Good application form so they show the success state without hitting their API
  routes (used by e2e tests)
- `DATABASE_URL`: Postgres connection string for the contact form endpoint
- `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`: Credentials for the Telegram
  notification fired on each contact submission (optional — missing creds
  are logged and skipped, the DB write still happens)
- `PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile
  credentials used by the contact form. Site key is rendered into the
  widget on the client; secret key is used by `/api/contact` to verify
  the submitted token via Cloudflare's siteverify endpoint. Missing
  `TURNSTILE_SECRET_KEY` logs a warning and skips verification (intended
  for local dev only).

### Contact form

Submissions POST JSON to `src/routes/api/contact/+server.ts`, which validates,
inserts into the `contact_submissions` table via Drizzle, and sends a Telegram
notification. The Drizzle schema lives in `src/lib/server/db/schema.ts`;
generated SQL migrations land in `drizzle/`. In production, `bun run start`
applies them via `migrate.ts` (not `drizzle-kit migrate`), which retries for up
to 90s while Postgres is unreachable and logs the underlying error.

### Bootpack for Good application form

The `/bootpack-for-good` page (`free-website-form.svelte`) POSTs JSON to
`src/routes/api/free-website/+server.ts`, which mirrors the contact endpoint:
validate, verify Turnstile, insert into the `free_website_applications` table
via Drizzle, and send a Telegram notification (`formatFreeWebsiteApplication`).

### Image Handling

- `@sveltejs/enhanced-img` for optimized image delivery
- Images stored in `src/images/` (processed) and `static/` (static assets)
- Work portfolio images in `src/images/work/`

### Component Architecture

- Reusable components in `src/components/`
- Key components: Header (with mobile nav), Footer, ContactForm, ContactBanner, SEO, WorkItem
- `topo-bg.svelte`: Large inline SVG for topographic background pattern
- `topo-hero-bg.svelte`: Interactive home-hero topo background. SSR renders the
  static tiled `/images/blue-topo.svg`; on fine-pointer/no-reduced-motion
  clients it swaps in an inline SVG (one `<path>` per contour line from
  `src/lib/data/topo-lines.ts`, lazily imported) with a cursor-following
  radial-gradient glow and per-point line warp. Regenerate the line data with
  `bun --install=fallback run scripts/generate-topo-lines.ts`
- Navigation links centralized in `src/lib/nav-links.ts` using typed RouteId

### Redirects and Rewrites

- Handles domain redirects (fictiveweb.com → bootpackdigital.com)
- Proxies for analytics and tag manager
- Legacy route redirects (e.g., `/blog` → `/about`)

## Development Notes

### SvelteKit 5 Syntax

- Use `$props()` for component props instead of `export let`
- Use `{@render children()}` for slot content
- Reactive values with `$derived` instead of `$:`

### Type Safety

- Run `bun run check` before committing to catch type errors
- SvelteKit auto-generates `$types` for type-safe routing

### Testing

- Playwright tests in `e2e/` directory
- Tests run against production build (builds then previews)
- Output in `playwright-report/` and `test-results/`

### Deployment

- Auto-deployed to Dokploy on push
- Static site generation (all routes prerendered)
- Edge network distribution
