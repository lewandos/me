# The Provable Cloud — Sascha Lewandowski

A technical, pastel portfolio for the next cloud operating model, by Sascha Lewandowski, cloud architect
in Au ZH, Switzerland. The site is built around one argument: **cloud architecture should be checked,
not believed.**

The vision is the front door. The evidence is the work. The person is the author. The homepage sells
Sascha, not a product; WOMBAT lives in the work index and its own dossier.

## Stack

- **Astro 7**, static output
- Markdown content collections for field notes
- **Space Grotesk** (display), **Inter** (body), and **IBM Plex Mono** (metadata), self-hosted
- `src/styles/redesign.css` — the active design system; `journal.css` provides the page structure
- No client framework, no cookies, no analytics
- Cloudflare Pages-ready (`public/_headers`, `public/_redirects`)

## Pages

| Route | What it is |
| --- | --- |
| `/` | Journal cover, premise, shift, principles, evidence, person, invitation |
| `/vision/` | The full thesis: premise, shift, four principles, the person |
| `/writing/` | Field notes index |
| `/writing/[slug]/` | Article template with reading progress and related notes |
| `/work/` | Evidence index: three case files, WOMBAT, field notes, company logos |
| `/work/[slug]/` | Case file template |
| `/wombat/` | WOMBAT project dossier: 8 pillars, steps, product screenshots, founder role |
| `/about/` | The person, the CV, credentials, credentials logos, founder note, print |
| `/cv/` | Plain HTML CV, print view, merged PDF and standalone introduction PDF |
| `/speaking/` | Conference talks, upcoming events, topics and speaker bio |
| `/leadership/` | Technical leadership: practices, examples and developing engineers |
| `/contact/` | The invitation |
| `/de/` | German profile landing: facts, profile, leadership, outcomes, career, work and contact |
| `/de/lebenslauf/` | German CV page and the source of the German PDF |
| `/de/kontakt/` | German contact page |
| `/imprint/`, `/privacy/`, `/credits/` | Site information, privacy, image credits |

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # preview the production build
```

The local preview is currently running at **http://127.0.0.1:4321/**.

## Editing

### The vision

`src/data/vision.ts` holds the cover copy, premise, shift, four principles, person letter, stats, and
invitation. The home and `/vision/` both read from it. Change the argument there first.

### Field notes

Add `src/content/blog/my-post.md`:

```yaml
---
title: "The full title"
displayTitle: "A shorter headline for the article page"  # optional
description: "One sentence for search, social cards, and the index."
date: 2026-11-03
topic: "Cloud & infrastructure"   # Work & career | Switzerland | AI & experiments
topicSlug: "cloud"
lang: en
draft: false
---
```

Use `##` and `###` for sections. The article page supplies the `h1`. Post card images are mapped in
`src/data/postImages.ts`.

### Evidence and the CV

- `src/data/work.ts` holds the three case studies: title, subtitle, category, year, role, stack,
  summary, images, brief, approach, outcome, quote, diagram, next.
- `src/data/wombat.ts` holds the WOMBAT project: stats, 8 pillars, steps, principles, maintainers,
  links, images.
- `src/data/site.ts` holds the person, experience, credentials, talks, articles, projects, socials,
  company logos, and credential logos.
- `/about/` and `/cv/` render the CV; `/cv/` is the plain HTML version and the source of the PDF.
- The CV PDF is a **cover + 4-page CV** at `public/downloads/sascha-lewandowski-cv.pdf`.
- The one-page introduction is also available at
  `public/downloads/sascha-lewandowski-introduction.pdf`.
- `npm run build:cv` regenerates both PDFs.

### Design

`design.md` is the source of truth for the theme language: the signal concept, the palette, the three
typefaces, the hero proof card, the chapter/card components, the voice, and the deliberate technical
devices. `src/styles/redesign.css` implements it on top of the page structure in `journal.css`.

## Deploy

### GitHub Pages

The repository includes `.github/workflows/deploy.yml`.

1. Push the repository to GitHub.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow manually from the Actions tab.

The workflow reads the Pages origin and base path from `actions/configure-pages`, then builds with
`SITE_URL` and `SITE_BASE_URL`. A custom domain is always built for its root; a project site on
`*.github.io` keeps its `/<repo>/` base. A project site is served at:

`https://<owner>.github.io/<repo>/`

The same build also works for a user site (`<owner>.github.io`) or a custom domain, where the base
path is `/`.

The variable is deliberately **not** called `BASE_URL`: Vite promotes an environment variable of that
name into `import.meta.env.BASE_URL`, where it shadows the real base path and corrupts absolute
asset and Open Graph URLs (`https://example.comog.jpg`). `src/utils/base.ts` normalises the value
anyway, so a stray `BASE_URL` cannot leak into metadata.

`scripts/rewrite-paths.mjs` rewrites the hand-written root-relative links and assets after the Astro
build, so the project-site subpath works without changing every page.

To test a project-site build locally:

```sh
SITE_URL=https://example.github.io SITE_BASE_URL=https://example.github.io/cv_sascha npm run build
```

The live GitHub Pages custom domain is **`lewandos.me`**; `www.lewandos.me` redirects to it. Set the
custom domain in **Settings → Pages** and point DNS at GitHub Pages. The workflow will then build with base `/`. No `CNAME` file is committed because
that would pin the repository to the domain before DNS is ready.

GitHub Pages ignores `public/_redirects` and `public/_headers`; those remain Cloudflare-specific. The
old WordPress redirects therefore do not apply on GitHub Pages.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- No environment variables; the default site is `https://lewandos.me`

The canonical domain is **`https://lewandos.me`** (the live site redirects `www.lewandos.me` to
`lewandos.me`). If it ever changes, update:

1. `astro.config.mjs` → default `site`
2. `src/data/site.ts` → default URL
3. GitHub Pages custom domain / DNS, if used

`src/pages/robots.txt.ts` generates the sitemap URL from the active site. `public/_redirects` maps the
old WordPress posts, `/cv/`, `/blog/`, `/impress/`, `/feed/`, and the old demo pages to the new routes
for Cloudflare.

## Images, logos, and credit

The cover and chapters use photographs of Lake Zurich and Au ZH. The WOMBAT mark, dashboards, and
screenshots are used with the project; some product screenshots still carry the former WAF++ name. The
company and certification logos are the property of their respective owners and are used to identify
work history and credentials. Full credits live at `/credits/`.

## German later

Astro is ready for a German version under `src/pages/de/`. The existing German easySCP post already sets
the article’s `<html lang>`. Add a language switch when the second version exists.

## Notes

- The site is not committed to Git; the folder is not a git repository yet.
- The old WordPress site is not required. Posts were migrated from the WordPress REST API.
- WOMBAT is linked to `wombat-gov.dev`; the framework documentation is not duplicated here.
- The design is a technical pastel system led by pastel blue; the palette, type scale, and contrast rules live in `design.md`.
- No cookies, no analytics, no tracking. Fonts are served locally.
