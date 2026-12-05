# syedhassann.com — Portfolio

Personal portfolio of Syed Hassan, senior product designer and front-end engineer.
Built with **Astro 7** and **Tailwind CSS 4**. Static output, near-zero JavaScript.

## Requirements

- **Node.js 24 LTS** (or 22.23.4 and above) — https://nodejs.org
- **Git** — https://git-scm.com
- **VS Code** (recommended) — https://code.visualstudio.com

Check your setup:

```bash
node -v   # should print v24.x (or v22.23.4+)
npm -v
```

## Run it locally

```bash
cd hassan-portfolio
npm install        # first time only
npm run dev        # starts the dev server
```

Open **http://localhost:4321**. Edits save and refresh instantly.

## Other commands

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run build`   | Builds the production site into `dist/`        |
| `npm run preview` | Serves the production build locally to test it |

## Project structure

```
public/
  favicon.svg
src/
  config/site.ts          ← your name, links, email, availability (edit here)
  styles/global.css       ← design tokens: colours, fonts, motion
  layouts/BaseLayout.astro← <head>, SEO tags, fonts
  components/
    Header.astro          ← top bar + mobile menu
    Hero.astro            ← hero section + live Dubai clock
    Icon.astro            ← hand-drawn 16px icons
  pages/index.astro       ← the homepage
```

## Before you deploy

1. Open `src/config/site.ts` and replace every value marked `TODO`
   (email, LinkedIn, GitHub).
2. Put your résumé in `public/resume.pdf`.

## Changing the accent colour

One line in `src/styles/global.css`:

```css
--color-ink: #0b0b0a;
--color-accent: #d4f25c; /* ← change this */
```

## Recommended VS Code extensions

- Astro (`astro-build.astro-vscode`)
- Tailwind CSS IntelliSense (`bradlc.vscode-tailwindcss`)

## Branches and deployment

| Branch              | Purpose                                         | Deploys            |
| ------------------- | ----------------------------------------------- | ------------------ |
| `main`              | Approved, production-ready code                 | Live site (Netlify) |
| `under-development` | New work, for local testing and review          | Not deployed        |

1. New work lands on `under-development`.
2. Pull it in GitHub Desktop, run `npm install` (if `package.json` changed), then `npm run dev` and review.
3. Before approving, run `npm run build` and `npm run preview` to check the production build.
4. Merge `under-development` into `main` and push. Netlify deploys `main` automatically.

Build settings live in `netlify.toml` (build command, output folder, Node 24), so the Netlify
dashboard only needs **Production branch = `main`**. Never commit `node_modules/`, `dist/` or `.env` files.
