# Implementation plan — recruiting clarity for lewandos.me

Status: **All four phases complete on 18 Dec 2026. The Vision placeholder is filled and the production build is green. The optional `/cv/` HTML page is live.**
Source: the change playbook supplied by the owner on 18 Dec 2026.
Baseline: `npm run build` produces **22 pages** in about 0.8–0.9 s. `astro check` is not installed.
Lighthouse baseline is recorded in `CHANGES.md` (`/` 75 performance, 100 accessibility/SEO/best-practices;
About 93, Work 79, Contact 98 performance). The GitHub Pages workflow and base-path handling are already
in place and must keep working.

The plan follows the playbook’s ground rules: no visual redesign, no route changes, no invented facts,
and `[[FILL: ...]]` for anything the owner has not confirmed.

### Resolved owner decisions (18 Dec 2026)

1. **Home experience:** keep the five-column career strip. Do not add per-step summaries to it; add a
   “Full experience →” link to `/about/`. The detailed timeline lives on About.
2. **WOMBAT footer:** add one plain text link under “Elsewhere”. No mark, card or product pitch.
3. **Associate Director:** use “Associate Director | Cloud Architect” everywhere, including the LGT case
   study fact strip. No promotion date.
4. **Public cloud:** publish **9+** and “nine” everywhere; `publicCloudSince: 2017-02`.
5. **CV:** add the reproducible Playwright build script (`scripts/build-cv.mjs`, `npm run build:cv`).
   The PDF stays committed; the script is run locally, not in the Pages deploy.

Still defaulted, not contradicted by the owner:

- no top bar (keeps the current header layout);
- no fifth hero stat tile (keeps the four-column grid);
- skip the optional `/cv/` HTML page until the P0/P1 work is stable.

## 1. What already exists

| Area | Current state | Playbook expectation |
| --- | --- | --- |
| Hero | “Make the cloud provable.”, kicker “The Provable Cloud · Au ZH, Switzerland”, stats 12+ / 8+ / 75% / 3×, proof card, CTAs “See the evidence”, “Download CV” | Add role eyebrow, 9+ public cloud, 75% footnote link, header label “Get in touch” |
| Header | Nav + “Start a conversation” button; no top bar | “Get in touch”; top bar with email/LinkedIn/GitHub assumed |
| Home experience | Five-column career strip with dates, logo, title, country flag; no summaries | Timeline summaries per employer |
| About | “From plan to production.”, profile, founder note, full five-role timeline with bullets and company descriptions, credentials with flags, speaking, selected projects, personal projects, print | Add intro, Leadership block, scope lines, credential issuer/date table |
| Contact | “Test the argument.”, email/social block, advisory sentence | Neutral “Get in touch” with role / architecture question / collaboration |
| Case studies | Hero, side Role/Year/Result, brief, approach, diagram, outcome, quote, next | “In short” box, fact strip, scope/team/regulation, result placeholders |
| Work index | Cases first, then WOMBAT, then writing; WOMBAT links to `/wombat/` | Direct WOMBAT site/repo links, employer/role/period as text |
| Vision | Manifesto, four principles; problem headings include “Compliance theatre”, “Slide-deck architecture” | “In short” box, glossary, balanced paragraph, softened headings, leadership close |
| Metadata | Page-specific titles/descriptions, Person JSON-LD with `worksFor` LGT, `jobTitle` “Cloud architect and founder” | Exact CS14 titles, no `worksFor`, Associate Director title |
| CV PDF | Generated from the About print styles by a temporary Playwright script outside the repo; currently 4 pages | Update from `profile.ts`, reproducible source |
| Facts | Repeated in `site.ts`, `vision.ts`, `work.ts` and page copy; public cloud still 8+ | One `profile.ts` source; 9+ public cloud |

Already done and worth keeping:

- Company and certification country flags.
- The five-employer timeline on About, including Dresen and the corrected reuter.de attribution.
- The downloadable CV, robots/sitemap/feed, and GitHub Pages build plumbing.
- The cloud hero treatment and the existing design tokens.

## 2. Conflicts and decisions to settle first

These are the places where the playbook and the current site cannot both be followed literally. Resolve
them before coding; otherwise the agent will either invent layout changes or silently drop a requirement.

1. **Home experience timeline (CS2) — resolved.**
   Keep the five-column career strip. Add a “Full experience →” link to About. The detailed timeline on
   About carries the summaries; do not add per-step summaries to the home strip.

2. **WOMBAT footer link (CS13) — resolved.**
   Add one plain text link under “Elsewhere”. No mark, card or product pitch. Keep the homepage itself
   free of WOMBAT.

3. **Top bar (CS13) — resolved by default.**
   Skip the top bar; keep the existing footer and mobile-menu social links with `rel="me"`. This avoids
   a header layout change.

4. **Fifth stat tile (CS1).**
   The hero stat grid is four columns. A fifth tile (“8 yrs technical lead”) would change the grid.
   Recommendation: skip it, as the playbook allows, and put the leadership fact in the hero eyebrow,
   About Leadership block and proof card. No layout change.

5. **Associate Director title — resolved.**
   Use “Associate Director | Cloud Architect” on About, the timeline, the CV, the LGT case study fact
   strip and the JSON-LD. No promotion date. Do not keep a second title for the same role.

6. **Public cloud 9+ — resolved.**
   Publish 9+ and “nine” everywhere. Public cloud started in February 2017; this becomes 10+ in
   February 2027.

7. **“Independent” wording.**
   The current cover foot, footer tagline, `site.description` and an unused `site.availability` field say
   “independent practice / open to select architecture and advisory conversations”. The playbook’s
   consistency rules forbid freelance/consultant/job-search signals except the existing advisory sentence.
   Recommendation: remove all of these except the advisory sentence on Contact/About. This is required
   even though no single CS names it.

8. **Current employer in structured data.**
   The current JSON-LD contains `worksFor: LGT Capital Partners`. CS14 says do not add the employer or
   `worksFor`. Remove it. Keep `founderOf` only if the owner wants the open-source credential in metadata.

9. **Top bar / social links.**
   The current footer social links already use `rel="me"`; verify menu links and add it where missing.

10. **CV PDF source — resolved.**
    Add `scripts/build-cv.mjs` and `npm run build:cv` using Playwright as a dev dependency. The PDF stays
    committed and is regenerated locally after the About facts are final; it is not built in the Pages
    workflow.

## 3. Page → source map

| URL | Primary source | Shared pieces |
| --- | --- | --- |
| `/` | `src/pages/index.astro`; `src/data/vision.ts`; `src/data/site.ts`; `src/data/work.ts` | `Base.astro`, `SiteHeader`, `SiteFooter`, `Invitation`, `Flag`, `redesign.css` |
| `/vision/` | `src/pages/vision.astro`; `src/data/vision.ts` | same base components |
| `/work/` | `src/pages/work/index.astro`; `src/data/work.ts`; `src/data/wombat.ts`; `src/data/site.ts` | same |
| `/work/[slug]/` | `src/pages/work/[slug].astro`; `src/data/work.ts` | same |
| `/wombat/` | `src/pages/wombat.astro`; `src/data/wombat.ts` | same |
| `/about/` | `src/pages/about.astro`; `src/data/site.ts`; `src/data/vision.ts`; `src/data/wombat.ts` | same |
| `/contact/` | `src/pages/contact.astro`; `src/data/site.ts`; `src/data/vision.ts` | same |
| `/writing/` | `src/pages/writing/index.astro`; `src/content/**` | same |
| `/writing/[slug]/` | `src/pages/writing/[slug].astro`; `src/content/**` | same |
| `/imprint/`, `/privacy/`, `/credits/` | corresponding pages | same |
| Global head/meta | `src/layouts/Base.astro` | title/description props, Person JSON-LD |
| CV PDF | `src/pages/about.astro` print view → `scripts/build-cv.mjs` (planned) → `public/downloads/sascha-lewandowski-cv.pdf` | print styles in `journal.css`/`redesign.css` |
| GitHub Pages | `.github/workflows/deploy.yml`, `scripts/rewrite-paths.mjs`, `astro.config.mjs` | keep base-path behavior |

## 4. Execution plan

### Phase 0 — Foundation (before visible copy changes)

**CS0. Repository and baseline**

- Confirm the repo and create branch `recruiting-clarity` (the local folder is not a git repository;
  initialise or attach the existing GitHub remote first).
- Create `CHANGES.md` with the page/source map above and the baseline results.
- Capture Lighthouse (mobile and desktop) for `/`, `/about/`, `/work/`, `/contact/`; record build time
  and warnings.
- Run a link checker over `dist` and record failures.
- Install `@astrojs/check` and `typescript` as dev dependencies if type checking is part of the CI gate;
  `npm run check` currently prompts to install them.

**CS0b. Single source of truth: `src/data/profile.ts`**

Create the typed module from playbook section 3:

- identity: `name`, `headline`, `location`, `yearsInfrastructure`, `yearsPublicCloud`, `publicCloudSince`
- `roles[]`: employer, title, start, end, summary, logo, logoAlt, country, caseSlug, scope, team
- `credentials[]`: name, issuer, date, url, country
- `talks[]`, `awards[]`, `links[]`
- Keep case-study prose in `work.ts`; keep vision narrative in `vision.ts`.
- Migrate repeated facts from `site.ts`, `vision.ts`, home and About. `site.ts` can re-export from
  `profile.ts` during the transition.
- Update public cloud to `9+` / “nine” and the LGT title to `Associate Director | Cloud Architect`.
- Remove the unused `site.availability` job-search wording.

Acceptance: a repository search for “8+”, “the last eight”, “TÜV”, “Associate Director” and employer
dates returns the data module or deliberate narrative only.

**CS0c. Placeholder guard**

- Add `scripts/check-placeholders.mjs` exactly as in playbook 8.1.
- Wire it into the build: `astro build && node scripts/rewrite-paths.mjs && node scripts/check-placeholders.mjs`.
- Allow `ALLOW_PLACEHOLDERS=1` for draft previews.
- Document the draft build command in `CHANGES.md`.

**CS0d. Reproducible CV build**

- Add `playwright` as a dev dependency, `scripts/build-cv.mjs` and `npm run build:cv`.
- The script should build if needed, serve `dist`, open `/about/`, emulate print media, save
  `public/downloads/sascha-lewandowski-cv.pdf`, and report the page count.
- Run it locally only; commit the resulting PDF. Do not add browser downloads to the Pages workflow.
- Regenerate after the About facts are final.

### Phase 1 — P0: facts, hero, contact, About, case studies, index, metadata

**CS1 — Home hero and header**

Files: `src/pages/index.astro`, `src/data/vision.ts`/`profile.ts`, `src/components/SiteHeader.astro`,
`redesign.css`, `site.ts` metadata.

- Replace the kicker with the eyebrow “Cloud architect and technical lead · Zurich area” (existing
  small-text style).
- Keep H1 “Make the cloud provable.” exactly once.
- Replace the sub-line with H-1 from the copy bank; two sentences.
- Update public-cloud stat to 9+.
- Make the 75% tile a link to `/work/hybrid-cloud/`, with the caption “Full month before vs full month
  after, selected cost fields at SMS digital”.
- Skip the fifth stat tile (layout constraint); record in `CHANGES.md`.
- Change header CTA to “Get in touch”; target unchanged.
- Remove “Independent cloud architect” from the cover foot; replace with the role/location wording.
- Do not add availability or job-search copy.

Acceptance: first viewport at 1280×800 and 390×844 contains name, role, location, CV button; no mobile
horizontal scroll; no “open to/looking for” language.

**CS2 — Experience timeline**

Files: `src/pages/about.astro`, `src/pages/index.astro`, `src/data/profile.ts`/`site.ts`,
`redesign.css`.

- About: ensure each role has employer text, dates, title, one summary line; current data already has
  detail and bullets, so tighten to the playbook summaries.
- LGT title: “Associate Director | Cloud Architect” everywhere in the role entry and CV.
- Link FLOWFACT → `/work/aws-landing-zone/`, SMS digital → `/work/hybrid-cloud/`, LGT →
  `/work/azure-platform/`.
- Keep FLOWFACT 2016–2019 on timeline/About; case study stays 2017–2019.
- Home career strip: keep the five-step strip and add “Full experience →” to `/about/`. Do not add
  per-step summaries to the strip.
- Verify employer names are real text and logo alt text is correct.

Acceptance: every role has employer text, dates, title, summary; all case links resolve; no date overlap.

**CS3 — Contact**

Files: `src/pages/contact.astro`, `src/data/vision.ts`/`profile.ts`, `redesign.css`.

- Heading “Get in touch”; intro C-1: role, architecture question, collaboration in one sentence.
- Keep the existing constraint/deadline/recurring-problem paragraph as the second paragraph.
- Keep the mailto and subject unchanged.
- Keep “I reply within two working days”.
- Do not add form, phone, calendar, availability, start date or employer note.
- Change the contact card label and home invitation CTA to “Get in touch” where applicable.

Acceptance: no words from playbook 0.3; mailto identical; no job-search signal.

**CS4 — About**

Files: `src/pages/about.astro`, `src/data/site.ts`/`profile.ts`, `src/data/vision.ts`,
`redesign.css`.

- Add the A-1 intro above the role list.
- Add the Leadership block A-2 between intro and timeline.
- Add “Scope” lines to FLOWFACT, SMS digital and LGT (playbook CS4 item 3). Do not invent numbers.
- Convert credentials to a readable list/table with Name, Issuer, Date:
  - TÜV / TÜV Rheinland / 9 May 2019.
  - Puppet / `[[FILL: issuer and year]]`.
  - LCCI / `[[FILL: level and year]]`.
  - Cloud Native Rockstar / Cloud Native Conference / `[[FILL: year]]`.
  - Add AWS/Azure certifications only if supplied.
- Keep the existing advisory sentence; remove any “looking for” phrasing. There is no current
  “Looking for” paragraph, so no replacement is needed beyond the intro.
- Add “Download CV (PDF)” at the end of the intro.
- Move personal projects below credentials and shorten to one line each.
- Keep Dresen’s IHK thesis line.
- Ensure print preview is not cut off; add print rules only if broken.

Acceptance: one certificate title, every credential has issuer, CV link present, no placeholders in
production.

**CS5 — LGT case study**

Files: `src/pages/work/[slug].astro`, `src/data/work.ts`, `redesign.css`.

- Add an “In short” box at the top using W-1 LGT text; two sentences.
- Add a fact strip: employer, 2023–present, role “Associate Director | Cloud Architect”, scope,
  team of four, regulation `[[FILL: confirmed regulations]]`.
- Add “Details are limited to what my employer allows me to share.”
- Add Result items with placeholders:
  - `[[FILL: time to provision a team environment before/after]]`
  - `[[FILL: audit outcome or finding count]]`
  - `[[FILL: number of controls enforced/checked/team-owned]]`
- Name IaC/pipeline/policy tools only after confirmation: `[[FILL: tools]]`.
- If a number is unavailable, remove the row; do not replace it with vague prose.

Acceptance: first screen states role, scope, measurable result; no placeholders at release.

**CS6 — Hybrid case study**

Files: `src/pages/work/[slug].astro`, `src/data/work.ts`, `redesign.css`.

- Add the SMS digital “In short” box.
- Add fact strip: 2019–2023, Senior cloud engineer, technical lead team of four, AWS/Azure hybrid path,
  security architecture, Terraform, CI/CD.
- Add the 75% basis sentence directly under the figure: full monthly spend in affected cost fields
  before vs full month after; keep “up to” and “selected cost fields”.
- Keep the testimonial unchanged.
- Add one other measurable result or remove the sentence: `[[FILL: result]]`.
- Cost-field names optional: `[[FILL: cost fields]]`; award URL optional: `[[FILL: award URL]]`.

Acceptance: every 75% occurrence carries scope; testimonial unchanged.

**CS7 — AWS case study**

Files: `src/pages/work/[slug].astro`, `src/data/work.ts`, `redesign.css`.

- Add the FLOWFACT “In short” box.
- Keep the role period 2017–2019; note “employed at FLOWFACT since 2016”.
- Keep “10 accounts, 1 baseline, under 3 months”.
- Add one sentence defining the baseline: identity, networking, logging, guardrails (already in page
  content; combine, do not invent).
- Add the fact strip with employer, period, role, no team row.
- Add “Later work building on this: hybrid cloud at SMS digital” → `/work/hybrid-cloud/`.

Acceptance: period matches timeline and About; baseline is explained.

**CS8 — Work index**

Files: `src/pages/work/index.astro`, `src/data/work.ts`, `src/data/wombat.ts`, `redesign.css`.

- WOMBAT card: link primarily to `https://wombat-gov.dev/`; add a direct repository link
  `https://github.com/waf2p/wafpass-core` (verified 200). Use `rel="noopener"`.
- Add one plain sentence under each case title (same as the “In short” first sentence).
- Add employer, role and period as text on each card (current `study.role` includes employer; make the
  structure explicit).
- WOMBAT line: “Founder and maintainer. Apache 2.0.” plus optional `[[FILL: stars/contributors]]`.
- Keep nav label “Evidence”; set page title “Evidence: case studies and open source | Sascha Lewandowski”.
- Keep the company logo strip.

Acceptance: reader can get employer/role/period from the index and open the WOMBAT repository.

**CS14 — Metadata and JSON-LD**

Files: `src/layouts/Base.astro`, every page’s `<Base>` props, maybe `profile.ts`.

- Apply the exact titles/descriptions from playbook CS14.
- Add Person JSON-LD only on `/` and `/about/` with the given fields; remove `worksFor`; use
  “Associate Director | Cloud Architect”; add `addressRegion: ZH`, `knowsAbout`; use the sample.
- Keep OG/Twitter tags consistent with the new title/description; reuse the existing portrait/og image.
- Do not add a street address, phone, or employer.

Acceptance: titles/descriptions match; JSON-LD passes a structured-data check; no `worksFor`.

**CS15 — CV PDF**

Files: About/print, `scripts/build-cv.mjs` (if added), `public/downloads/...`.

- Regenerate from the updated profile/About facts after CS4 and CS2.
- Ensure dates, titles, credentials and leadership facts match the site.
- If the PDF remains static, add an owner task; do not edit the binary by hand.
- Record the page count and verify logos/flags still print.

Acceptance: PDF and site show identical dates/titles/credentials; no placeholders.

### Phase 2 — P1: thought leadership and consistency

**CS9 — Vision**

- Add V-1 “In short”.
- Add `<abbr>` first-use definitions and a `<details>` glossary with the five definitions in the
  playbook.
- Add V-2 balance paragraph after premise, before shift.
- Soften problem headings: “Checklists that pass while the system fails” and “Architecture that lives
  in slides”; keep body use limited.
- Add “How I lead technical work” with `[[FILL: three concrete practices]]`.
- Change closing CTA to “Get in touch” → `/contact/`.
- Preserve principle anchors used by the home page (`#principle-…`).

**CS10 — Home premise/shift/principles**

- Add one example sentence under each principle, linked to the matching case study (traceability →
  AWS landing zone, criteria → hybrid, evidence → Azure/WOMBAT, open → WOMBAT). Use existing case copy.
- Shorten the premise paragraph to at most four sentences.
- Recognition card: link items where URLs exist; placeholders for award announcement, SMS techblog and
  Gartner page.
- Keep the four principles and existing anchors.

**CS11 — Home contact block**

- Keep text; change button label to “Get in touch”; target `/contact/`.
- No hiring line or anchor.

**CS12 — Writing**

- Read the index and posts; ensure title, year, one-line description per row.
- Newest first.
- Do not add “Start here” until the owner chooses up to three essays; default none.

**CS13 — Footer, social links, external links**

- Add a single plain WOMBAT link under “Elsewhere”; label “WOMBAT”, target
  `https://wombat-gov.dev/`. No mark or product card.
- Keep LinkedIn, GitHub, GitLab, Xing, Imprint, Privacy, Credits.
- Add `rel="me"` where missing; verify every social/external link returns 200.
- Skip the top bar unless the owner requires it (layout decision).

### Phase 3 — P2

**CS16 — `/cv/` HTML page (optional)**

- Add a plain HTML CV from `profile.ts` using existing layout components, logos only, Person JSON-LD,
  link from About and footer, add to sitemap.
- Do not duplicate case-study prose.

## 5. Placeholder register

Record every placeholder in `CHANGES.md` as it is introduced. Expected set:

| Area | Placeholder |
| --- | --- |
| About credentials | Puppet issuer and year |
| About credentials | LCCI level and year |
| About credentials | Cloud Native Rockstar year |
| About credentials | Any AWS/Azure certifications (default: none) |
| LGT case | Regulations actually applied |
| LGT case | Time to provision a team environment before/after |
| LGT case | Audit outcome or finding count |
| LGT case | Controls enforced vs checked vs team-owned |
| LGT case | IaC/pipeline/policy tool names |
| Hybrid case | One measurable result other than 75% |
| Hybrid case | Cost fields (optional) |
| Hybrid case | Award announcement URL (optional) |
| Home recognition | Award announcement URL |
| Home recognition | SMS group techblog URL |
| Home recognition | Gartner conference page URL |
| Vision leadership close | Three concrete leadership practices |
| Work index | WOMBAT stars/contributors (optional) |
| Writing | “Start here” essay selection (default none) |

Known facts that must not become placeholders: 12+ infrastructure, 9+ public cloud, Associate Director,
team of four at SMS/LGT, 75% basis, FLOWFACT dates, Dresen thesis, TÜV title/date, WOMBAT repo URL
(verified).

## 6. QA and guards

- **Placeholder guard:** `scripts/check-placeholders.mjs` fails production builds with `[[FILL:`.
  Draft previews use `ALLOW_PLACEHOLDERS=1`.
- **Build:** `npm run build` stays GitHub Pages-compatible; test both base `/` and a project base with
  `SITE_URL`/`BASE_URL`.
- **Lighthouse:** no regression against the baseline; accessibility and SEO ≥ 95 on `/`, `/about/`,
  `/work/`, `/contact/`.
- **Keyboard/contrast:** skip link, focus, tab order; all new text AA.
- **Links:** link checker for internal/external; report external failures, do not remove without owner.
- **Print:** About and CV print preview at A4; flags/logos print; no cut-off.
- **No job-search language:** grep for the playbook word list before every P0 commit.
- **No layout changes:** new blocks reuse `cv-section`, `cv-list`, `case-side`, `tag`, `chapter` and the
  existing tokens; screenshot review at 1440/768/390.

## 7. Owner inputs still needed

The five structural decisions are locked (section “Resolved owner decisions”). Still needed:

1. Supply the placeholders in section 5, especially LGT regulations/results, credential years, award
   URLs and the three leadership practices.
2. Choose up to three “Start here” essays (default none).
3. Confirm whether any AWS/Azure certification logos or years should be added (default none).

## 8. Suggested commit order

1. `CS0: baseline, CHANGES.md, branch`
2. `CS0b: profile data module, 9+ public cloud, Associate Director`
3. `CS0c: placeholder build guard`
4. `CS1: hero, header, 75% scope`
5. `CS2: experience timeline`
6. `CS3: contact`
7. `CS4: about intro, leadership, credentials`
8. `CS5–CS7: case study In short boxes and fact strips`
9. `CS8: work index`
10. `CS14: metadata and JSON-LD`
11. `CS15: CV regeneration`
12. `CS9–CS13: vision, principles, contact block, writing, footer/links`
13. `CS16: optional /cv/ page`

Do not merge or deploy; the owner reviews the branch and fills placeholders first.
