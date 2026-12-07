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
  config/site.ts           ← your name, links, email, availability (edit here)
  config/expertise.ts      ← Expertise section text (edit here)
  config/about.ts          ← About section text, facts, off-the-clock (edit here)
  config/process.ts        ← How I work: phases and design → code pipeline (edit here)
  config/experience.ts     ← Experience: roles, promotions, organisations (from LinkedIn)
  content.config.ts        ← the validated shape of a project
  content/projects/*.md    ← one file per project (placeholders for now)
  assets/projects/         ← project cover images
  styles/global.css        ← design tokens: colours, fonts, motion
  layouts/BaseLayout.astro ← <head>, SEO tags, fonts, scroll reveals
  components/
    Header.astro           ← top bar + mobile menu
    Hero.astro             ← hero section + live Dubai clock
    WorkSection.astro      ← Selected Work section
    ExpertiseSection.astro ← Expertise section
    AboutSection.astro     ← About section (portrait: add src/assets/portrait.jpg)
    ProcessSection.astro   ← How I work section
    ExperienceSection.astro← Experience timeline
    ContactSection.astro   ← Contact: large email + copy button
    Footer.astro           ← Footer (also on case-study pages)
    LocalTime.astro        ← Live Dubai clock, used in hero and footer
    OrganisationsStrip.astro ← Organisations strip under the hero
    Marquee.astro          ← Scrolling strip of names, pausable
    ThemeToggle.astro      ← Light/dark switch in the header
    ProjectCard.astro      ← project card (feature / half / wide)
    Icon.astro             ← hand-drawn 16px icons
  pages/
    index.astro            ← the homepage
    work/[slug].astro      ← case-study page (placeholder shell for now)
```

## Adding your projects

Each project is one Markdown file in `src/content/projects/`. The four files there now
are **placeholders**: replace their content, rename them, add or delete as needed.

```yaml
---
title: Project title
client: Client or company name
summary: One or two short sentences (max 180 characters).
role: Your role
year: '2025'
disciplines: [Product design, Front-end] # 1–4 tags
cover: ../../assets/projects/your-image.png
coverAlt: Describe what the image shows
cardLayout: feature # feature | half | wide
screens: # optional: layered screens that spread apart on hover (replaces the cover on the card)
  device: desktop # desktop | phone
  images: # 1–3 clean screenshots, front one first
    - ../../assets/screens/your-screen-1.png
    - ../../assets/screens/your-screen-2.png
concept: false # true adds a "Concept" label
metrics: # optional, up to 4, shown on feature cards
  - value: '38%'
    label: What the number means
order: 1 # position on the page
draft: false # true hides it without deleting
---

Case study content goes here (Markdown).
```

- The filename becomes the URL: `my-project.md` → `/work/my-project`.
- If you get the frontmatter wrong, the build stops with an error that names the problem field.

**Card layouts (`cardLayout`).** `feature` and `wide` span the full width; `half` cards pair up side by side.
A good rhythm is feature → half → half → wide. Put two `half` cards next to each other.

**Layered screens (`screens`).** Optional. Give the card 1–3 plain screenshots without
backgrounds or device frames (desktop around 1440×900, phone around 390×844). Desktop screens
stack toward the top-left; phone screens fan out either side of the front one. The
placeholders in `src/assets/screens/` show the expected shapes. `cover` is still required: it's
used when `screens` is missing.

**Cover images** go in `src/assets/projects/`. PNG, JPG or WebP all work; Astro converts
them to optimised AVIF/WebP at several sizes automatically. Recommended sizes:

| Layout           | Ratio | Export at   |
| ---------------- | ----- | ----------- |
| `feature`/`wide` | 16:10 | 2400 × 1500 |
| `half`           | 4:3   | 1600 × 1200 |

Images are cropped from the top-left, so keep the important part of the visual there.

## Writing a case study

A project becomes a full case study when its file is **`.mdx`** and has a `caseStudy` block in its
frontmatter. `src/content/projects/project-one.mdx` is a complete **sample** (a fictional project):
copy it as your template. Its `{/* VISUAL BRIEF */}` comments describe what real visual goes in each
slot; they never appear on the site.

**Scan layer** (frontmatter `caseStudy`): `headline` (outcome first, with a number), `overview`
(three sentences), `role`, `team`, `timeline`, `platform`, `liveUrl` *or* `access`, `hero` image with
`heroAlt` and `heroCaption`, and 3–4 `metrics`, each marked `measured` or `projected`.
Set `sample: true` only for demo content.

**Deep layer** (the body): one `##` heading per section. They're numbered 01–08 and listed in the
"On this page" contents automatically. Blocks you can use without importing:

| Block | Use it for |
| --- | --- |
| `<Figure src alt caption />` | Any visual. **Caption required**: the build fails without one |
| `<BeforeAfter before beforeAlt after afterAlt caption />` | One before/after comparison |
| `<Insights items={[{ insight, consequence }]} />` | Research as "insight → consequence" |
| `<Constraints items={[{ title, text }]} />` | The real limits you worked within |
| `<Decision n title problem decision rationale alternative? wrongTurn? />` | Key decisions; `alternative` / `wrongTurn` add tagged rows |
| `<Outcomes items={[{ value, label, status }]} note />` | Results, measured vs projected |
| `<Quote quote name role />` | One real user quote or review |
| `<Pipeline vertical steps caption />` | Design → code pipeline |

Images for a case study go in `src/assets/case/<project>/` and are imported at the top of the
`.mdx` file (see the sample). Note: in project files the homepage card layout field is called
`cardLayout`, because `layout` is reserved in MDX.

## Before you deploy

1. Open `src/config/site.ts` and replace every value marked `TODO`
   (your public email address).
2. Put your résumé in `public/resume.pdf`.

## Light and dark themes

The site follows the visitor's system setting; the sun/moon button in the header overrides it
and the choice is remembered. Both palettes live in `src/styles/global.css`:

- `@theme { … }` holds the dark values (the default)
- `:root[data-theme='light'] { … }` overrides them for light mode

Use tokens, never raw hex values, so new components work in both themes:
`ink` (background), `raised` (cards), `line`, `fg`, `muted`, `subtle` (decorative only),
`accent` (lime fills), `accent-ink` (accent as text, outlines, small dots),
`on-accent` (text placed on a lime fill).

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

> **Restart the dev server after switching branches if** the other branch changed
> `package.json` (run `npm install` first) or `src/content.config.ts`. Otherwise a browser
> refresh is enough. Symptom of a missed restart: the Work section says "No projects loaded".

1. New work lands on `under-development`.
2. Pull it in GitHub Desktop, run `npm install` (if `package.json` changed), then `npm run dev` and review.
3. Before approving, run `npm run build` and `npm run preview` to check the production build.
4. Merge `under-development` into `main` and push. Netlify deploys `main` automatically.

Build settings live in `netlify.toml` (build command, output folder, Node 24), so the Netlify
dashboard only needs **Production branch = `main`**. Never commit `node_modules/`, `dist/` or `.env` files.
