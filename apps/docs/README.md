# apps/docs — Open Targets UI Documentation

Storybook 10 app that serves as both a deployable component showcase and a machine-readable reference for AI tooling.

## Quick start

```bash
yarn dev:docs      # dev server at http://localhost:6006
yarn build:docs    # static build → apps/docs/storybook-static/
```

## What's in here

The sidebar mirrors the monorepo:

- **Guides** — Getting Started, Architecture, Theme & Colors, Deployment Profile (`src/docs/guides/`)
- **Packages** — one folder per package, named by its import name without the `@ot/` scope:
  `ui`, `sections`, `associations`, `config`, `constants`, `utils` (`src/docs/packages/<name>/`).
  Each starts with an `Overview` page, followed by the package's docs pages and stories.

## Adding a story

Stories live **in the package they document**, not in `apps/docs`:

```
packages/ui/src/components/MyComponent/MyComponent.stories.tsx
packages/sections/src/target/MySection/MySection.stories.tsx
```

Title it `Packages/<name>/<Component>`, where `<name>` is the package's import name without the `@ot/` scope (`ui`, `sections`, `associations`, ...). Use `tags: ["autodocs"]` to get a generated docs page for that component.

## Adding a docs page

Put package pages in `apps/docs/src/docs/packages/<name>/` with the title `Packages/<name>/<Page>`
(every package starts with an `Overview` page), and cross-cutting pages in `apps/docs/src/docs/guides/`
with the title `Guides/<Page>`:

```mdx
import { Meta } from "@storybook/addon-docs/blocks";

<Meta title="Packages/ui/My Page" />

# My Page
```

## Storybook config

| File | Purpose |
|---|---|
| `.storybook/main.ts` | Story globs, addons, Vite config |
| `.storybook/preview.ts` | Global decorators — MemoryRouter + OTApolloProvider + ThemeProvider |
| `.storybook/preview-head.html` | `window.configUrlApi` and other globals required before React loads |
| `.storybook/manager.ts` | Sidebar branding |

## Deployment

Build output is `storybook-static/`. Recommended target: Vercel with:
- Root directory: `apps/docs`
- Build command: `cd ../.. && yarn build:docs`
- Output directory: `storybook-static`
