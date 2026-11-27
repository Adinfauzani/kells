# AGENTS.md - Once UI Next.js Starter

## Project Overview
Next.js 16 (App Router) + React 19 + TypeScript starter using [Once UI Core](https://github.com/once-ui-system/core) design system. Turbopack enabled for dev.

## Commands
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint (extends `next/core-web-vitals`) |
| `npm run biome-write` | Format with Biome (2-space indent, double quotes, 100 char line width) |

**Order**: `lint` → `biome-write` → `build` (no test suite configured)

## Key Conventions
- **Path aliases**: `@/*` → `src/*` (configured in tsconfig.json)
- **App Router**: Routes under `src/app/(main)/`
- **Design config**: Single file at `src/resources/once-ui.config.js` (fonts, theme, brand, data-viz)
- **SEO config**: `src/resources/seo.js` exports `baseURL` and `meta` objects
- **Global styles**: Imported in root layout: Once UI CSS tokens/styles + `custom.css`
- **Theme initialization**: `<ThemeInit>` in `<head>` with config from `once-ui.config.js`
- **Providers**: Wrapped in `<Providers>` component (see `src/components/Providers.tsx`)

## Tech Stack
- Next.js 16, React 19, TypeScript 5.8 (strict)
- Once UI Core v2 for components, tokens, charts, SEO
- Biome for formatting/linting (primary), ESLint for Next.js core-web-vitals
- Sass (modern compiler) for custom styles
- Sharp for image optimization

## Environment
- No required env vars (see `.env.example`)
- Node >= 20.9.0

## Project Structure
```
src/
├── app/
│   ├── (main)/           # Main route group
│   │   ├── layout.tsx    # Root layout with providers, theme, SEO
│   │   └── page.tsx      # Home page
│   └── api/og/           # Open Graph image generation endpoints
├── components/
│   └── Providers.tsx     # Client-side providers wrapper
├── resources/
│   ├── custom.css        # Custom global styles
│   ├── once-ui.config.js # Design system configuration
│   ├── seo.js            # SEO metadata
│   └── icons.ts          # Icon exports
```

## Gotchas
- Uses `@once-ui-system/core` for all UI — avoid adding other component libraries
- `generateMetadata` in root layout for SEO
- `ThemeInit` must be in `<head>` for SSR theme hydration
- Biome config disables VCS integration (git) — format manually via `biome-write`
- No test framework configured