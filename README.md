# andrew-turpo-web

Multi-page portfolio for Andrew Turpo — 8-bit retro aesthetic, clean and editorial.

**Stack:** React 19 (+ React Compiler) · TypeScript · Vite · React Router · Zustand · CSS Modules · Lucide

```bash
pnpm install
pnpm dev      # dev server (client-rendered)
pnpm build    # type-check + client build + prerender every page, OG images, sitemap
pnpm preview  # serve dist/
pnpm lint
```

## Architecture

**Screaming architecture** (folders named after the domain) combined with **Atomic Design**
(atoms → molecules → organisms → templates → pages) at two levels: shared and per module.

```
src/
├── app/                    # Bootstrap: App, routes (shared by browser + prerender), router
│   └── seo/                # Prerender paths, sitemap/robots, OG image template + renderer
├── entry-server.tsx        # Build-time render entry used by scripts/prerender.mjs
├── shared/                 # Used across the whole project
│   ├── components/
│   │   ├── atoms/          # Label, Chip, Heading, Text, ButtonLink, Card, Logo, PixelHeart…
│   │   ├── molecules/      # NavItem, InfoItem, ChipGroup, ArrowLink, PageHeader, ThemeToggle…
│   │   ├── organisms/      # SiteHeader, SiteFooter
│   │   └── templates/      # SiteLayout, PageContainer
│   ├── config/             # routes, navigation, site data (incl. production URL), storage keys
│   ├── hooks/              # useDocumentPreferences
│   ├── i18n/               # EN/ES: types, URL ↔ locale paths, defineMessages, hooks, common messages
│   ├── lib/                # cx, format, url, pixelArt, sprites
│   ├── seo/                # PageMeta types, head builder, JSON-LD, RouteHead
│   ├── store/              # Global Zustand stores: theme
│   └── styles/             # tokens.css (design tokens), global.css
└── modules/                # One folder per domain ("screams" what the app does)
    ├── home/  work/  about/  lab/  writing/  contact/  not-found/
    │   ├── components/{atoms,molecules,organisms}/
    │   ├── pages/          # Route-level components
    │   ├── data/           # Static content
    │   ├── i18n/           # Module copy (EN/ES)
    │   ├── seo.ts          # Title, description, OG card and JSON-LD for the module's routes
    │   ├── lib/  store/  types.ts
    │   └── index.ts        # Public API — other modules import only from here
scripts/prerender.mjs       # Post-build: writes static HTML per route, OG PNGs, sitemap, robots
```

Rules of thumb:

- A component used by more than one module lives in `shared/components`; otherwise it stays in its module.
- Modules talk to each other only through their `index.ts` (e.g. `home` uses `ProjectCard` from `@/modules/work`).
- Each component sits in its own folder with its `*.module.css`.
- Components use semantic tokens (`var(--primary)`, `var(--border)`…) — never raw colors.

## State (Zustand)

| Store | Scope | Persisted | Purpose |
| --- | --- | --- | --- |
| `useThemeStore` | shared | localStorage `at-theme` | Light/dark theme (gamepad button) |
| `useWorkFilterStore` | work | no | Category filter on `/work`; survives navigating to a case study and back |

An inline script in `index.html` applies the saved theme before first paint.

## i18n

The locale lives in the URL: English at the root (`/work`), Spanish under `/es` (`/es/work`).
`useLocale()` reads it from the path; `AppLink` and `NavItem` take locale-agnostic paths (`"/work"`)
and add the prefix automatically. The EN/ES switch is a link to the same page in the other language.

Messages are declared with `defineMessages({ en, es })`; TypeScript enforces that `es` has the same keys as `en`.
Data fields use `Localized<T>` (`{ en, es }`) and are resolved with `useLocalize()`.

## SEO & link previews

Every route declares `handle.meta` (see each module's `seo.ts`) → `PageMeta` (title, description, OG card,
JSON-LD, noindex). One builder (`shared/seo/head.ts`) turns it into `<head>` tags, used in two places:

- **Build time** — `pnpm build` prerenders every page in both locales to static HTML
  (`dist/es/work.html`, …) with its own title, description, canonical, `hreflang` alternates,
  Open Graph / Twitter tags and JSON-LD, so crawlers and link-preview bots get real content.
  It also renders a 1200×630 OG image per page (`dist/og/<locale>/<path>.png`, via satori + resvg),
  plus `404.html` (noindex), `sitemap.xml` and `robots.txt`.
- **In the browser** — `RouteHead` updates the same tags on client-side navigation.

Adding a page: add the route in `src/app/routes.tsx` with a meta resolver, and its path to
`src/app/seo/pages.ts` so it gets prerendered and listed in the sitemap.

### Hosting

Output is plain static files. The host must:

- serve `/es/work` from `es/work.html` without a trailing-slash redirect
  (default on Netlify, Cloudflare Pages and GitHub Pages; on Vercel set `"cleanUrls": true`);
- serve `404.html` for unknown paths.

Note: `pnpm preview` falls back to the home HTML for unknown URLs; real hosts serve `404.html`.

## Content to replace

- `src/shared/config/site.ts` — social profile URLs (placeholders); production URL.
- `src/modules/work/data/projects.ts` — case studies for projects 02–05 are placeholders.
- `src/modules/writing/data/articles.ts` — article bodies are drafts.
- Project images: set `image` on a project to replace the pixel placeholder cover.

## Breakpoints

`sm` 40rem · `md` 48rem · `lg` 64rem (written literally in media queries).
