# Portfolio Site — syedhassann.com

Personal portfolio for Syed Hassan, a design engineer and product designer.

## Tech Stack

- **Framework:** Astro 7.x (static output, no SSR)
- **Styling:** Tailwind CSS 4.x via `@tailwindcss/vite`
- **Content:** MDX (`@astrojs/mdx`) for case studies, Markdown for other project entries
- **Language:** TypeScript (strict mode — `astro/tsconfigs/strict`)
- **Fonts:** Geist Variable + Geist Mono Variable (`@fontsource-variable`)
- **Hosting:** Netlify (static site + serverless functions)
- **Node:** ≥ 22

No client-side framework. Interactive behaviour is vanilla TypeScript in `<script>` tags within `.astro` components.

## Commands

```sh
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build locally
```

## Project Structure

```
src/
├── components/      # Astro components (PascalCase.astro)
├── config/          # Data-driven content as typed TS objects
│   ├── site.ts      # Single source of truth for name, links, SEO
│   ├── experience.ts
│   ├── expertise.ts
│   ├── process.ts
│   ├── about.ts
│   └── structured-data.ts
├── content/
│   └── projects/    # Content collection: one .md/.mdx per project
├── layouts/
│   └── BaseLayout.astro
├── pages/           # File-based routing
│   ├── index.astro
│   ├── enquiry.astro
│   ├── privacy.astro
│   ├── 404.astro
│   ├── robots.txt.ts
│   └── sitemap.xml.ts
├── styles/
│   └── global.css   # Design tokens, theme, all custom CSS
└── content.config.ts  # Content collection schema (Zod)
netlify/
└── functions/
    └── submission-created.mjs  # Forwards form submissions to Google Sheet
```

## Code Style

- **Indentation:** 2 spaces
- **Quotes:** Single quotes in TypeScript/JavaScript
- **Semicolons:** Yes, always
- **Trailing commas:** Yes
- **Naming:** PascalCase for components (`Hero.astro`, `ProjectCard.astro`), camelCase for config exports and variables, kebab-case for CSS classes and project slugs
- **Imports:** Named imports; `type` keyword for type-only imports (`import type { ... }`)
- **TypeScript interfaces:** Exported with `interface` keyword, not `type` alias, for data shapes in config files
- **`as const` / `satisfies`:** Config arrays and objects use `as const` for literal types or `satisfies Type[]` for validation with inference
- **No formatter/linter config committed:** No Prettier, ESLint, or EditorConfig files — follow the existing style

## Component Patterns

- Components are `.astro` files with a frontmatter fence (`---`) for imports, props interface, and logic
- Props are declared via `interface Props { ... }` and destructured from `Astro.props`
- No client-side framework components (no React, Vue, Svelte, etc.)
- Interactive behaviour lives in `<script>` tags at the bottom of `.astro` files using vanilla TypeScript and DOM APIs
- Layouts wrap pages via `<slot />`
- Shared data is imported from `src/config/*.ts` — not duplicated in components

## Content Collections

- Schema defined in `src/content.config.ts` using Zod via `astro/zod`
- One collection: `projects` — files live in `src/content/projects/`
- Frontmatter drives homepage cards; the optional `caseStudy` object drives case-study pages
- Images use Astro's `image()` schema helper for optimised builds
- `draft: true` hides a project without deleting it

## Styling

- All custom CSS lives in `src/styles/global.css` (~1700 lines)
- Design tokens are defined in a `@theme` block at the top (colours, fonts, easings)
- Dark theme is default; light theme overrides tokens on `:root[data-theme='light']`
- Custom properties follow `--color-*` naming (e.g. `--color-ink`, `--color-fg`, `--color-accent`)
- Tailwind utility classes are used in templates; custom CSS handles animations, complex layouts, and component-specific styles
- CSS layers: `@layer base` for resets and defaults

## Project Rules

- **Config is king:** Personal details, navigation, section content, and structured data all live in `src/config/` as typed TypeScript exports. Never hardcode these values in components.
- **Content collections for projects:** Add or edit projects as `.md`/`.mdx` files in `src/content/projects/`, not as component code. The Zod schema in `content.config.ts` validates frontmatter.
- **Design tokens in CSS:** Colours, fonts, and easings are set once in `global.css` `@theme` and consumed via Tailwind or `var()`. Don't introduce new colour values outside the token system.
- **No client-side framework:** Keep interactivity in vanilla TypeScript `<script>` tags. Don't add React, Vue, or other UI frameworks.
- **Accessibility:** Components use semantic HTML, `aria-*` attributes, `sr-only` text, and `tabindex` for focus management. Maintain this standard.
- **No tests or linter:** The project has no test suite, linter, or CI pipeline. Validate changes by building (`npm run build`).
