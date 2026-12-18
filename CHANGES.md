# CHANGES — recruiting clarity

Branch: `recruiting-clarity`
Started: 18 Dec 2026
Source playbook: `IMPLEMENTATION_PLAN.md` (decisions locked 18 Dec 2026)

## Baseline (before Phase 0 changes)

- `npm run build`: **22 pages**, about 0.8–0.9 s, no build warnings.
- `astro check`: not available; `@astrojs/check` and `typescript` are not installed.
- Sitemap crawl against the preview: **21 URLs, 0 failures**.
- Lighthouse (mobile, Chrome, local preview):

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| `/` | 75 | 100 | 100 | 100 |
| `/about/` | 93 | 100 | 100 | 100 |
| `/work/` | 79 | 100 | 100 | 100 |
| `/contact/` | 98 | 100 | 100 | 100 |

The `/` performance number is the baseline to protect; the other categories are already at 100.

## Page → source map

| URL | Primary source | Shared pieces |
| --- | --- | --- |
| `/` | `src/pages/index.astro`; `src/data/vision.ts`; `src/data/site.ts`; `src/data/work.ts` | `Base.astro`, `SiteHeader`, `SiteFooter`, `Invitation`, `Flag`, `redesign.css` |
| `/vision/` | `src/pages/vision.astro`; `src/data/vision.ts` | same |
| `/work/` | `src/pages/work/index.astro`; `src/data/work.ts`; `src/data/wombat.ts`; `src/data/site.ts` | same |
| `/work/[slug]/` | `src/pages/work/[slug].astro`; `src/data/work.ts` | same |
| `/wombat/` | `src/pages/wombat.astro`; `src/data/wombat.ts` | same |
| `/about/` | `src/pages/about.astro`; `src/data/site.ts`; `src/data/vision.ts`; `src/data/wombat.ts` | same |
| `/contact/` | `src/pages/contact.astro`; `src/data/site.ts`; `src/data/vision.ts` | same |
| `/writing/` | `src/pages/writing/index.astro`; `src/content/**` | same |
| `/writing/[slug]/` | `src/pages/writing/[slug].astro`; `src/content/**` | same |
| `/imprint/`, `/privacy/`, `/credits/` | corresponding pages | same |
| Head/meta | `src/layouts/Base.astro` | title/description props, Person JSON-LD |
| CV PDF | `src/pages/about.astro` print view → `scripts/build-cv.mjs` → `public/downloads/sascha-lewandowski-cv.pdf` | print styles |
| GitHub Pages | `.github/workflows/deploy.yml`, `scripts/rewrite-paths.mjs`, `astro.config.mjs` | base-path handling |

## Phase 0 changes

### CS0 — Branch and baseline

- Created branch `recruiting-clarity`.
- Recorded build, sitemap and Lighthouse baseline above.

### CS0b — `src/data/profile.ts`

- Added the typed profile module with:
  - identity: name, headline (“Cloud architect and technical lead”), location;
  - experience: 12+ infrastructure, 9+ public cloud, public cloud since `2017-02`;
  - current title: “Associate Director | Cloud Architect”;
  - `roles[]` (five employers, including Dresen and the corrected reuter.de attribution);
  - credentials and awards with issuer/date fields;
  - canonical links (email, LinkedIn, GitHub, GitLab, Xing, CV PDF, WOMBAT site/repo).
- `src/data/site.ts` now imports `profile` and uses:
  - `profile.roles` for experience;
  - `profile.credentials` for certifications;
  - `profile.awards[0]` for the award.
- Updated public cloud from 8+ to **9+** in the hero data, About data and CV source.
- Updated the LGT title to **Associate Director | Cloud Architect** in profile/site and the case-study role meta.
- Removed the unused `site.availability` job-search wording.
- Removed “Independent” from the global site description.

### CS0c — Placeholder guard

- Added `scripts/check-placeholders.mjs`.
- Build is now: `astro build && node scripts/rewrite-paths.mjs && node scripts/check-placeholders.mjs`.
- `ALLOW_PLACEHOLDERS=1` permits draft builds. The current build has no placeholders.

### CS0d — Reproducible CV

- Added `playwright-core` as a dev dependency and `scripts/build-cv.mjs`.
- `npm run build:cv` builds the site, serves `dist`, prints `/about/`, writes
  `public/downloads/sascha-lewandowski-cv.pdf`, syncs a copy into `dist/downloads`, and reports the page
  count.
- Uses the local Chrome channel (`channel: 'chrome'`); it is a local authoring tool, not part of the
  Pages deploy.
- Verified: **4 pages**, 9+ public cloud visible in the PDF.

## Placeholder policy

Until the owner supplies the remaining facts, use `[[FILL: ...]]` in draft work and set
`ALLOW_PLACEHOLDERS=1`. The production build fails while any placeholder remains.

Expected placeholders are listed in `IMPLEMENTATION_PLAN.md` section 5 (LGT regulations/results,
credential years, award URLs, leadership practices, optional metrics).

## Phase status

- Phase 0: **complete** (foundation, profile, guard, CV, baseline).
- Phase 1 (P0): not started.
- Phase 2 (P1): not started.
- Phase 3 (P2): not started.

## Phase 1 changes (P0)

### CS1 — Home hero and header

- Eyebrow: “Cloud architect and technical lead · Zurich area”.
- Hero sub-line: H-1 copy. H1 unchanged.
- Public cloud stat: 9+.
- 75% stat: link to `/work/hybrid-cloud/` and a `†` footnote with the full-month before/after basis and a link to the case study.
- No fifth stat tile (four-column grid preserved).
- Header CTA and all “Start a conversation” labels changed to “Get in touch”.
- Cover foot replaced with the role/location wording; “Independent” removed.
- Proof card role changed to “Cloud architect · technical lead”.

### CS2 — Experience timeline

- Home career strip kept; link changed to “Full experience →”.
- About timeline now shows scopes for FLOWFACT, SMS digital and LGT.
- LGT title: “Associate Director | Cloud Architect”.
- FLOWFACT detail includes the 2016 start and February 2017 cloud kick-off.
- Case links already resolve; dates remain FLOWFACT 2016–2019, case study 2017–2019.

### CS3 — Contact

- Heading “Get in touch.”.
- C-1 intro: role, architecture question, collaboration; two-day reply.
- Existing constraint/deadline/recurring-problem paragraph retained.
- Contact card label “Direct contact”; duplicate reply sentence removed.
- Mailto and subject unchanged; no form, availability or start date.

### CS4 — About

- A-1 intro replaces the previous head copy.
- Leadership block added with the eight-year technical-lead evidence and four-to-five junior engineers.
- Scope lines added for FLOWFACT, SMS digital and LGT.
- Credentials now show issuer and date; flags retained.
- 75% About stat has a basis note.
- Download PDF link retained; personal projects remain below credentials.
- Profile paragraphs start after the first (duplicate of A-1 removed for brevity).

### CS5–CS7 — Case studies

- “In short” box at the top of each case study.
- Fact strip: employer, period, role, team/context, scope, result.
- LGT: “Details are limited to what my employer allows me to share.”; context “Regulated financial environment”.
- SMS: 75% basis note directly under the result.
- AWS: 2017–2019 period with an “employed since 2016” note.
- Employer is now separate from role in the data and cards.

### CS8 — Work index

- WOMBAT card links to the project site, the repository (`waf2p/wafpass-core`, verified 200) and the internal dossier.
- Case cards show employer, role and period as text.
- Page title: “Evidence: case studies and open source | Sascha Lewandowski”.

### CS14 — Metadata and JSON-LD

- Applied the CS14 titles/descriptions for home, About, Work, the three case studies, Vision, Contact and Writing.
- Person JSON-LD now renders only on `/` and `/about/`.
- `jobTitle`: “Associate Director | Cloud Architect”; address region ZH, country CH.
- `sameAs`: LinkedIn, GitHub, Xing. `knowsAbout` added.
- Removed `worksFor` and `founderOf`.
- OG/Twitter tags use the same title/description.

### CS15 — CV

- Regenerated with `npm run build:cv`: **4 pages**.
- Includes Leadership, scope lines, 9+ public cloud, Associate Director title, credential issuer/date, flags and logo strips.

### Global

- Footer tagline no longer says “independent practice”.
- WOMBAT footer link added under “Elsewhere”.
- All “Start a conversation” labels replaced with “Get in touch”.

## Phase 1 QA

- `npm run build`: 22 pages, no placeholders.
- `npm run build:cv`: 4 pages.
- Overflow: 0 at 1440, 768 and 390 on all main routes.
- Sitemap: 21 URLs, 0 failures.
- Lighthouse after Phase 1:
  - `/` performance ~95, accessibility 100, best practices 100, SEO 100.
  - `/about/` 93 / 100 / 100 / 100.
  - `/work/` 91 / 100 / 100 / 100.
  - `/contact/` 98 / 100 / 100 / 100.

The home accessibility regression from the linked stat tile was fixed by keeping valid `<dl>` structure and moving the link inside the `<dd>` with an overlay; accessibility is back to 100.

## Open owner inputs after Phase 1

- LGT: confirmed regulations and a measurable result, if shareable.
- Credential dates/years for Puppet, LCCI and the Cloud Native Rockstar award.
- Award announcement, SMS techblog and Gartner URLs for the recognition links (Phase 2).
- Three concrete leadership practices for the Vision close (Phase 2).
- “Start here” essay selection (Phase 2; default none).

## Phase status

- Phase 0: complete.
- Phase 1 (P0): **complete**.
- Phase 2 (P1): not started.
- Phase 3 (P2): not started.

## Phase 2 changes (P1)

### CS9 — Vision

- Added the V-1 “In short” box at the top.
- Added the V-2 balance paragraph after the premise: provider frameworks and checklists are useful starting points, but checks must run against real code and configuration.
- Softened the premise headings:
  - “Compliance theatre” → “Checklists that pass while the system fails”
  - “Slide-deck architecture” → “Architecture that lives in slides”
- Added a “Terms used on this page” `<details>` glossary for landing zone, sovereignty, lock-in, hash-verified and RFC, with `<abbr>` titles.
- Added the “How I lead technical work” section. **This contains the one remaining placeholder:**
  `[[FILL: three concrete practices you would introduce or keep as a lead...]]`
- Vision CTA remains “Get in touch” → `/contact/`.

### CS10 — Home premise, principles, recognition

- Each principle now has one example sentence linked to its proof:
  - Traceability → FLOWFACT AWS landing zone
  - Criteria → SMS digital hybrid path
  - Evidence → LGT Azure platform
  - Open → WOMBAT
- Premise paragraph kept at two sentences; no shortening needed.
- Recognition card:
  - Award title links to the Cloud Native Conference.
  - Hybrid-platform item links to `/work/hybrid-cloud/`.
  - Cloud Native speaker item links to the conference.
  - Founder item links to `wombat-gov.dev`.
  - Author item links to the SMS group techblog.
  - Gartner line remains text; no confirmed URL yet.
  - Links are underlined for visible affordance.

### CS11 — Home contact block

- Button label is “Get in touch”; target `/contact/`.
- No hiring line, availability or new anchor.

### CS12 — Writing

- Verified every row has a title, date and description; newest first.
- No “Start here” labels added; default none until the owner chooses.

### CS13 — Footer and links

- WOMBAT footer link added under “Elsewhere”.
- Footer tagline no longer says “independent practice”.
- `rel="me"` retained/verified on identity links.
- External-link audit:
  - 200: WOMBAT project/repo, Cloud Native Conference, Dresen, FLOWFACT, LGT, LinkedIn, GitHub, Xing, media/credits.
  - 403 bot blocks (valid in a browser): reuter.de, SMS group, SMS techblog.
  - 404: `https://git.it-lew.de/sle` — owner should confirm the GitLab URL.
  - Malformed legacy link: `http://WWW` in an older article — not part of the main navigation.

### CS14 / CS15

- Already applied in Phase 1; no Phase 2 regressions.
- CV remains 4 pages.

## Phase 2 QA

- `ALLOW_PLACEHOLDERS=1 npm run build`: 22 pages.
- **A normal production build intentionally fails on the Vision leadership placeholder** until the owner supplies the three practices. This is the placeholder guard working as designed.
- Overflow: 0 at 1440, 768 and 390 on all main routes.
- Lighthouse after Phase 2:
  - `/` 95 performance, 100 accessibility, 100 best practices, 100 SEO.
  - `/vision/` 97 performance, 100 accessibility, 100 best practices, 100 SEO.
- Sitemap still 21 URLs; no internal failures.

## Open owner inputs after Phase 2

- Fill the Vision leadership placeholder with three concrete practices.
- LGT regulations and a measurable result, if shareable.
- Credential years for LCCI, Puppet and the Cloud Native Rockstar award.
- Gartner conference URL, and award announcement URL if one exists.
- “Start here” essay selection (default none).
- Confirm the GitLab profile URL.

## Phase status

- Phase 0: complete.
- Phase 1 (P0): complete.
- Phase 2 (P1): **complete, with one intentional draft placeholder**.
- Phase 3 (P2): not started.

## Phase 3 changes (P2)

### Vision leadership placeholder filled

Replaced the draft placeholder with the approved practices:

> Every architecture decision that changes a boundary or a control gets a short decision record in the
> repository, written with the team, so the next engineer can reconstruct why. Security and compliance
> controls run in the pipeline against the real code and configuration, and every exception has an owner
> and a review date. Each engineer owns a platform area and presents its decisions, and every operational
> change leaves a runbook and a named operator who is not its author. These are the rules I would keep or
> introduce, and agree with the team.

The normal production build is green again: **no placeholders in `dist`**.

### `/cv/` HTML page

- Added a plain, ATS-friendly `/cv/` page built from `profile.ts`.
- Content: name/title/location/contact; profile; experience with dates, employer, title, scope,
  highlights and stack; credentials and award with issuer/date; languages; speaking; selected projects.
- No images. Country flags remain inline SVG.
- Person JSON-LD is included on `/cv/`.
- Linked from the About actions (“CV as web page”) and the footer (“CV”).
- Added to the sitemap.
- Page title/description set for search and ATS.

### QA

- `npm run build`: **23 pages**, no placeholders.
- `npm run build:cv`: **4 pages**.
- Overflow: 0 at 1440, 768 and 390 across all main routes, including `/cv/`.
- Sitemap: **22 URLs**, 0 failures.
- `/cv/` Lighthouse: **98 performance, 100 accessibility, 100 best practices, 100 SEO**.
- Home and Vision remain at 100 accessibility.

## Final status

- Phase 0: complete.
- Phase 1 (P0): complete.
- Phase 2 (P1): complete.
- Phase 3 (P2): complete.

The only remaining inputs are content refinements, not structural work:

- LGT regulations and a measurable result, if shareable.
- Credential years for LCCI, Puppet and the Cloud Native Rockstar award.
- Gartner conference URL and award announcement URL, if available.
- “Start here” essay selection.
- Confirm the GitLab profile URL (`https://git.it-lew.de/sle` currently returns 404).

## Post-phase refinement — TÜV certification context

- Updated the IT-Security Officer (TÜV) credential detail to:
  “Certified by TÜV Rheinland on 9 May 2019. Held for two three-year terms, 2019–2025; not renewed after moving to Switzerland.”
- Applied to `/about/`, `/cv/` and the CV PDF.
- Rebuilt: 23 pages, no placeholders. CV regenerated: 4 pages.

## Post-phase refinement — conferences

Verified against `https://wombat-gov.dev/staff_members/sascha/`:

| Date | Event | Location | Status |
| --- | --- | --- | --- |
| 28 May 2025 | Cloud Native Conference 2025 | Frankfurt, Germany | past |
| 13 May 2026 | Cloud Native Conference 2026 | Frankfurt, Germany | past |
| 29 Sep 2026 | Cloud Computing Conference (CCX) 2026 | Heidelberg, Germany | past |
| 12 May 2027 | Cloud Native Conference 2027 | Central Germany | upcoming |

Updated 18 Dec 2026 from the organiser's save-the-date: **CNC 2027 is 14–15 June 2027 in Cologne**;
`profile.conferences` and the home recognition card now carry that date and place.

Applied to:

- `profile.conferences`, used by `/about/` and `/cv/`.
- About “Speaking & writing” intro and event list.
- CV page “Speaking” event list.
- Home recognition card: CNC 2025/2026, CCX 2026, upcoming CNC 2027, Gartner line.

The Wombat profile says “4 Talks”; the four events above match that count. No talk titles were invented.

The CV PDF is back to **4 pages** by excluding the Personal projects section from print (screen `/about/` still shows it). Build: 23 pages, no placeholders.

## Post-phase refinement — modern print CV

The PDF is now generated from `/cv/` rather than `/about/`, with a dedicated A4 print layout:

- **Page 1 — summary:** name, title, contact, 12+/9+/8/4 facts, core skills, profile, leadership,
  selected outcomes, career-at-a-glance and languages.
- **Page 2 — experience:** five roles with dates, employer, title, scope, outcomes and stack.
- **Page 3 — credentials and speaking:** certifications, award, languages, conference events and
  articles.
- **Page 4 — projects:** selected projects and personal projects.

Design changes:

- Pastel-blue top rule and cobalt section labels in print.
- Two-column section labels/body, compact typography and explicit page breaks.
- Running “Sascha Lewandowski · Curriculum vitae” header on pages 2–4.
- No screen header/footer, cards or pastel section backgrounds in the PDF.
- About “Print this CV” now opens `/cv/?print=1`; the CV page has a Print button.
- `scripts/build-cv.mjs` prints `/cv/`.

QA: `npm run build` 23 pages and no placeholders; `npm run build:cv` 4 pages; `/cv/` Lighthouse
85 performance, 100 accessibility, 100 best practices, 100 SEO; no overflow at 1440/768/390.

## CV page CSS fix

- The print-only running headers (`.cv-print-running`) were visible on the screen `/cv/` page and
  disrupted the section grids. They are now `display:none` on screen and only shown in print.
- Screen-specific CV spacing was leaking into print because it was declared after the print block.
  It is now scoped inside `@media screen`.
- Tightened the screen CV rhythm (section padding, grid gaps, entry padding) so it reads as a CV, not a
  marketing page.
- Rebuilt: 23 pages, no placeholders; PDF remains 4 pages.

## Share metadata and OG image

- Changed the default canonical origin from `www.lewandos.me` to **`lewandos.me`**, matching the live
  GitHub Pages custom domain. `www` redirects to the apex.
- The live site was serving an older build with a malformed `og:image` (`https://lewandos.meog.jpg/`).
  The current build emits an absolute apex URL.
- Added a Pinterest-optimised **1200 × 1800 (2:3)** share card at `/og-pinterest.jpg` (107 KB).
- `og:image` now uses the 2:3 card with correct width, height, type and alt.
- `twitter:image` keeps the 1200 × 630 landscape `/og.jpg`.
- Added `og:locale`, `twitter:image:alt`, and `article:author` / `article:published_time` on article
  pages.
- The homepage remains `og:type=website`; Pinterest Rich Pins support Article/Product types, so validate
  a writing article for Rich Pins. The homepage cannot qualify as an Article Rich Pin.
- Deployment is required before share debuggers see the new tags.

Meta now builds as:

`og:image` → `https://lewandos.me/og-pinterest.jpg` (1200 × 1800)
`twitter:image` → `https://lewandos.me/og.jpg` (1200 × 630)

## Employer context, links and cover letter

- Updated **SMS digital** context: “Digital subsidiary of SMS group for the steel and metals industry.
  Now part of SMS group’s lifecycle services.”
- On `/cv/`, every employer name now links to its official page and has a one-line context:
  - Dresen → dresen.de
  - reuter.de → reuter.de
  - FLOWFACT → flowfact.de
  - SMS digital → SMS group brand page
  - LGT Capital Partners → lgtcp.com
- The print CV includes the same context and the domain as plain text for paper readers.
- About already showed the context and links; it now carries the updated SMS digital status.
- Added a private, one-page cover letter at
  `private/sascha-lewandowski-cover-letter.pdf`, generated by
  `npm run build:cover-letter`.
  - Separate from the CV, not published on the site, and `private/` is gitignored.
  - Generic “Hiring Manager” letter for cloud platform / security leadership in the Zurich area.
  - The date is generated at build time.
- QA: build 23 pages, no placeholders; CV 4 pages; cover letter 1 page.

## Cover introduction (supersedes the private cover letter)

- Replaced the private “Dear Hiring Manager” letter with a one-page **introduction cover**:
  name, position, the idea “Make the cloud provable.”, two paragraphs about the work and leadership,
  key facts, portrait and contact.
- The cover is now **page 1 of the CV PDF**, followed by the four CV pages.
- It is also available as a standalone one-page PDF:
  `public/downloads/sascha-lewandowski-introduction.pdf`.
- `/cv/` links both PDFs and the Print action opens the merged PDF, so printing includes the cover.
- `npm run build:cv` now generates the cover, the CV body and merges them with `pdf-lib`.
- Removed the private cover letter and the separate `build:cover-letter` command.
- QA: build 23 pages, no placeholders; merged CV 5 pages (cover + 4); introduction 1 page.

## Recommendations

- Added three LinkedIn recommendations as short, verbatim excerpts:
  - Mihai Anton, IT Manager — same team, June 2023.
  - Deepthi Magaji, Cloud Platform Engineer — senior to Deepthi, not a direct manager, June 2023.
  - Tiago Fortunato Lino, Senior Cloud Architect — worked together at different companies, January 2023.
- Shown on About and `/cv/`; print CV places them on the credentials/speaking page.
- No recommendation photos or invented profile links were added.
- QA: build 23 pages, no placeholders; CV 5 pages (cover + 4); introduction 1 page; no overflow at 1440/768/390.

## Missing pages and German entry

- Added `/speaking/`: upcoming and past conferences, topics, short bio and invitation contact.
- Added `/leadership/`: decision records, controls in the pipeline, ownership/runbooks, three examples,
  mentoring and the team-of-four facts. No line-management claim.
- Added Speaking to the main navigation and both pages to the footer.
- Added `/de/` German profile landing: hero, facts, skills, profile, leadership, outcomes, career,
  links to the English case studies and German contact. The site language switch is in the footer.
- Added `/speaking/`, `/leadership/` and `/de/` to the sitemap.
- Updated the header/footer to be language-aware for German.
- QA: build 26 pages, no placeholders; CV PDF 5 pages (cover + 4); introduction 1 page; no horizontal
  overflow at 1440/768/390.

The German entry is a profile/CV landing. The long-form About, CV and case-study pages remain
English for now; a full German translation is a separate content pass.

## AI as a speaking topic and direct German access

- Added “AI and automation” to the speaking topics, with the position that AI accelerates repetitive
  work while architecture, governance and responsibility stay human, and that automation is not the
  same as AI.
- Added the CCX 2026 session to the conferences list and to a new “Selected talks” block on
  `/speaking/`: “Keep Calm, AI Isn’t Taking Your Job – Warum Automatisierung ≠ KI ist und Menschen
  unersetzlich bleiben”, CCX Cloud Computing Conference 2026, linked to
  `https://www.ccxconference.de/2026-speaker-lewandowski-sascha`.
- The CCX conference entry now carries that session URL, so the event name links to the speaker page.
- Added a direct language switch to the header; the mobile menu and footer switch stay.
- The German page is reachable without the switch at `https://lewandos.me/de/`.
- QA: build 26 pages, no placeholders; no horizontal overflow at 1440/768/390 on `/speaking/`, `/de/`
  and `/`.

## Language switch — flag button

The first version put a text link (`DE` / `EN`) inside `.site-nav`. That nav is hidden below 1040px,
so on a phone the switch only existed inside the hamburger menu, and on desktop it was a 17×21 text
link squeezed between Contact and the CTA. Replaced with a flag button that is always visible:

- `DE` flag → `/de/`, `GB` flag → `/` (the German page shows the UK flag to go back).
- Lives in `.header-actions` beside the CTA, outside the nav, so it is present at every width; 42px
  desktop and 40px mobile round target with hover/focus-visible border and a pressed state.
- The accessible name says what it does (“Diese Seite auf Deutsch lesen” / “Read this site in
  English”), with `hreflang` and `lang` set on the link; the flag itself is decorative to the link.
- The mobile menu shows the same flag with the language name (“Deutsch” / “English”).
- Header grid at ≤1040px is now `1fr auto auto` (brand, switch, menu).
- Verified by clicking the switch at 1440, 768 and 390 in both directions: `/` → `/de/` (`lang=de`)
  and `/de/` → `/` (`lang=en`), 0 horizontal overflow.

## German recruiter path

Scope decision: German covers the pages a German-speaking recruiter needs, not the whole site.

- New `/de/lebenslauf/`: full German CV page (`lang="de"`, `bodyClass="cv-page"`, same print layout),
  with German profile, leadership, outcomes, career, experience, credentials, speaking,
  recommendations (quotes kept in the original English), selected and personal projects.
- New `/de/kontakt/`: German contact page with direct contact card and the copy-email button
  (“Kopiert” on German pages).
- New German content module `src/data/german.ts`: translations of profile, leadership practices,
  outcomes, the five roles, credentials, award, languages and project lists. English stays canonical.
- German navigation now links only to German pages: Profil, Lebenslauf and Kontakt; every link that
  leads to an English page carries an `(EN)` marker (header, mobile menu and footer). The German menu
  also lists “Führung (EN)” and “Über mich (EN)”.
- The flag switch now follows the page: `/cv/` ↔ `/de/lebenslauf/`, `/contact/` ↔ `/de/kontakt/`,
  `/about/` → `/de/`, and the German pages carry the matching `hreflang` alternates.
- New German PDFs, generated by `npm run build:cv`:
  `sascha-lewandowski-vorstellung.pdf` (1-page introduction cover, German) and
  `sascha-lewandowski-lebenslauf.pdf` (5 pages: German cover + 4 CV pages).
  The German cover lives in `scripts/cover-de.html`; the build script now prints both languages.
- `/de/` links to the German CV page and the German PDFs.
- Added `/de/lebenslauf/` and `/de/kontakt/` to the sitemap; Person JSON-LD on the German CV page.
- QA: build 28 pages, no placeholders; switch tested in both directions for `/cv/`, `/contact/`,
  `/about/`, `/de/`, `/speaking/`; no horizontal overflow at 1440/768/390; German PDF 5 pages,
  German introduction 1 page.
- Print fix found while checking the German CV: side headings in the 25mm print column overflowed into
  the CV body (“Recommendations” by 19px, “Berufserfahrung” by 6px). The print column is now 28mm with
  9.5pt headings and hyphenation; both languages measure clean, and both PDFs stay at 5 pages.

## Open Graph URLs — base path collision

The deployed site served `og:image` as `https://lewandos.meog-pinterest.jpg/` and
`twitter:image` as `https://lewandos.meog.jpg/`, so every share preview (Facebook, X, LinkedIn,
Pinterest) reported that the image could not be loaded.

- Cause: the GitHub Actions workflow exported a variable literally named `BASE_URL`. Vite promotes
  that name into `import.meta.env.BASE_URL`, shadowing the real base path, so
  `origin + '/og-pinterest.jpg'` became `https://lewandos.meog-pinterest.jpg`. It reproduced locally
  with `BASE_URL=https://lewandos.me npm run build`.
- Fix: the CI variable is now `SITE_BASE_URL` (workflow, `astro.config.mjs`, `scripts/rewrite-paths.mjs`),
  and `src/utils/base.ts` normalises `import.meta.env.BASE_URL` to a path so a stray `BASE_URL` can no
  longer corrupt asset, canonical, hreflang or sitemap URLs. Used by `Base.astro` and `site.url`.
- Verified with three builds: custom domain, project site under `/cv_sascha/`, and the legacy
  `BASE_URL` environment. Each produced correct absolute URLs, canonical, hreflang and sitemap entries.
