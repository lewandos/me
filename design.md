# Design system — The Provable Cloud

## Theme language

**Signal: a technical, pastel portfolio for provable cloud.**

The site is an argument with evidence attached, not a service menu. It should read like a precise
product surface built by an infrastructure architect: calm, engineered, legible, and quietly confident.
The cover states the thesis; the proof card shows the method; the chapters answer what is broken,
what changes, and what that looks like in practice.

Three words: **argument, evidence, place.**

- **Argument** — cloud architecture should be checked, not believed.
- **Evidence** — case studies, recognition, and writing are the proof; WOMBAT is one project in the
  work index, not the homepage.
- **Place** — Au ZH and Lake Zurich are the station where the work happens. The place appears as a
  full-colour photograph, never as a decorative wash.

The visual language is modern technical: Space Grotesk for the claim, Inter for the reading, IBM Plex
Mono for the metadata. Pastel fields carry the chapters. White surfaces carry the work.

## Colour

A cool paper ground, an ink argument, white surfaces, and pastel fields. Powder blue leads; lilac,
mint, butter, and blush support it.

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#F4F7FA` | Cool paper ground |
| `--paper-2` | `#E9EFF5` | Quiet ground and section bands |
| `--ink` | `#0C1523` | Headlines, primary text, dark actions |
| `--ink-2` | `#2B3746` | Body text and leads |
| `--muted` | `#4C5A6B` | Secondary text and metadata |
| `--pastel-blue` | `#CFE3F7` | Lead accent: hero, vision head, shift, footer, contact panel |
| `--pastel-blue-2` | `#B7D3EE` | Deeper pastel blue: borders, active chips |
| `--pastel-lilac` | `#E8E3F5` | Evidence chapter |
| `--pastel-mint` | `#DCECE4` | Tags, status badges, "what it changes" chips |
| `--pastel-butter` | `#F5ECD8` | Founder note and warm asides |
| `--pastel-blush` | `#F6E4DE` | Quotes and pull moments |
| `--cobalt` | `#28527F` | Accessible dusty-blue accent: links, labels, focus |
| `--cobalt-2` | `#1E4066` | Hover and stronger accent |
| `--navy` | `#16263A` | Code blocks only |
| `--white` | `#FFFFFF` | Cards, consoles, screenshot mats |
| `--rule` | `rgba(12, 21, 35, 0.12)` | Hairlines and card borders |
| `--mist` | `#E9EFF5` | Quiet panel |

Rules:

1. **One idea per chapter.** Paper is the default. A pastel field marks a chapter or a complete
   surface, never a decorative stripe.
2. **Pastel blue leads.** It carries the hero, the shift chapter, the vision page head, the footer, and
   the contact panel. Lilac is evidence. Butter is the founder note. Mint is status. Blush is a quote.
3. **White carries the work.** Cards, screenshots, and the proof card sit on white. The pastel is the
   ground they sit on, not a tint over everything.
4. **Ink on pastel.** No white text on a pastel field. Body is ink-2, metadata is muted, links are the
   dusty-blue accent.
5. **No gradients, no glass, no ornamental shadows.** One soft shadow is allowed on the hero console to
   lift it off the pastel field. Everything else separates with a hairline and a radius.
6. **Radii are structural.** Cards `12px`, controls `8px`, pills `999px`. Not every element is rounded;
   the grid and the rules stay square.
7. **Contrast.** Muted clears 4.5:1 on the deepest field (`#B7D3EE`); the accent clears 5:1 on every
   field. Ink and ink-2 clear 7:1.

## Typography

Three faces, each with a job:

- **Space Grotesk** — the claim. Hero, page titles, chapter titles, card titles, stat values. Geometric,
  technical, slightly engineered. Weight 500–600, tracking `-0.04em` to `-0.055em`.
- **Inter** — the reading. Body, leads, buttons, navigation, case narrative. 16–18px, line-height 1.6–1.75.
- **IBM Plex Mono** — the record. Kickers, section indices, metadata, stats labels, tags, footer
  legal. 10–12px, no uppercase transform, no decorative letter-spacing.

| Role | Size | Face | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Hero | `clamp(52px, 6.8vw, 100px)` | Space Grotesk | 600 | `-0.055em` |
| H1 | `clamp(42px, 5.4vw, 84px)` | Space Grotesk | 600 | `-0.05em` |
| H2 | `clamp(32px, 4.2vw, 58px)` | Space Grotesk | 500 | `-0.04em` |
| H3 | `clamp(22px, 2vw, 30px)` | Space Grotesk | 500 | `-0.03em` |
| Lead | `18–19px` | Inter | 400 | 0 |
| Body | `16.5px` | Inter | 400 | 0 |
| Meta | `10.5–12px` | IBM Plex Mono | 400 | 0.01em |

Rules:

- Headlines are two lines wherever possible. The hero is the exception: it is the masthead.
- Mono is a label, never a paragraph. Do not set body copy in mono.
- Do not use the serif. The editorial serif system has been retired.
- Sentence case for headings. No forced uppercase.

## Layout

- Max width `1320px`; gutter `clamp(20px, 5vw, 64px)`.
- Section rhythm `clamp(72px, 8vw, 118px)`.
- Hero: two columns, `1.06fr / 0.94fr`. Claim, stats, and actions on the left; proof card on the right.
  Below, a hairline foot with the practice and a scroll cue, then the trust strip.
- Chapters: a numbered mono label and note above a two-line heading, then the content. The number is
  generated by a CSS counter (`01 / The premise`), not written into the copy.
- Premise: three white cards with a mono index, a sans title, and a short body. One pastel-blue pull
  quote below.
- Shift: a pastel-blue field with four from → to rows in Space Grotesk. The "from" is muted; the "to" is
  ink.
- Principles: a sticky mono index on the left, white principle cards on the right.
- Evidence: a lilac field with white evidence cards, one white screenshot panel, and the company logos in
  black below.
- Person: a full-colour portrait in a rounded frame, a letter in Inter, four white stat cards.
- Invitation: a full-colour place photograph with a white card on the left. No tinted wash, no centered
  text over the image.
- Footer: a pastel-blue field with mono section labels and sans links.

## Components

### Hero and proof card

- Pastel-blue ground, mono kicker, the claim "Make the cloud provable." in Space Grotesk, a future-facing
  Inter subcopy, a four-stat row, and two actions: **See the evidence** and **Download CV**.
- The stats are visible, not hidden: 12+ years in infrastructure, 8+ in public cloud, 75% cost savings,
  3× Cloud Native speaker.
- The right side is a white proof card: the LGT portrait, the name, the role "Cloud architect · founder",
  and three static rows — Traceability, Criteria, Evidence. Nothing is hidden behind tabs.
- WOMBAT is not named in the hero. "Founder" is the credential; the project lives in the work index and
  its own dossier, not in the homepage pitch.
- Directly below the hero, a white trust strip reads "Built inside" and shows the company logos (Dresen,
  reuter.de, FLOWFACT, SMS digital, LGT Capital Partners). This is the first credibility signal after the
  claim.
- The CV is a real PDF at `/downloads/sascha-lewandowski-cv.pdf`, linked from the hero and the About page.

### Chapter

- Hairline top rule, mono index/label on the left, mono note on the right.
- Space Grotesk title, Inter lead, then the section's own composition.
- Paper chapters for premise, principles, person. Pastel-blue for the shift. Lilac for evidence.

### Premise

- Three white cards with a mono index, sans title, short body, and a final `→ response` line: the
  problem is paired with what gets built instead.
- A pastel-blue pull quote below with a mono attribution.

### Shift

- Pastel-blue field. Four from → to rows. Muted "from", ink "to", Inter explanation on the right.
- Hairlines between rows. No cards.

### Principles

- Sticky mono index. The active item is a pastel-blue pill.
- Each principle is a white card: sans title, Inter lead, an "in practice" mono line, Inter body, and a
  mint "what it changes" chip.

### Evidence

- Three case studies and field notes; no product card on the home. WOMBAT is one project in the work
  index.
- Each case card ends with a mint outcome chip: accounts, cost savings, or handover readiness.
- A white recognition card sits on the right: the Cloud Native Rockstar award, the conference talks,
  the open-source framework, and the published writing. The product dashboard belongs to `/wombat/`, not
  to the home evidence section.
- The cards lift 2px on hover and their border shifts to pastel blue.

### Person

- Full-colour portrait with a `12px` radius, cropped square around the face and shoulders.
- The portrait is by a photographer of LGT Capital Partners; the credit appears below the image and in
  the credits page.
- A letter with a sans lead, Inter paragraphs, four white stat cards, and three text links.
- The person supports the argument; the portrait is not the hero.

### Invitation

- A full-colour place photograph covering the section.
- A white card on the left with a large sans title, a short paragraph, an ink action, and an email link.
- The photograph is visible; the text never sits directly on it.

### Inner pages

- Page head: mono label/note, Space Grotesk H1, Inter lead, optional mono chips for contents.
- Evidence index: white cards with a thumbnail in the meta column, tags in mint, and a logo strip.
- Case file: display title, full-width image, white sticky metadata panel, white body, pastel-blue
  architecture diagram, blush quote.
- Project dossier: pastel-blue hero with the mark and dashboard, white sections, eight pillar rows,
  three steps, product screenshots, founder role.
- Field notes: one white featured card, mono filters, a clean note index.
- Article: display title, colour lead image, Inter body, blush quotes.
- About: display head, colour portrait, CV grid, butter founder note, company and credential logos,
  print and PDF.
- Contact: display title and a pastel-blue contact panel with an ink action.
- 404: pastel-blue field, display title, ink action.

## Motion

- Header: transparent over the hero, solid paper with a hairline after scroll, hides on scroll down,
  returns on scroll up.
- Reveals: 700ms rise and fade, 60–80ms stagger; content stays visible without JavaScript.
- The home proof card is static; no carousel, no autoplay, no hidden tabs.
- Cards: 2px lift and border change on hover.
- Principles index: active state follows the section.
- Reading progress: dusty-blue bar on the vision and article pages.
- Every move respects `prefers-reduced-motion`.
- The browser chrome adopts the page: `theme-color` is pastel blue on the home, vision, WOMBAT, and 404,
  and paper on the reading pages.

## Voice

- First person. Take a position. Name the problem before the tool.
- Short sentences, concrete nouns, no hype. No "revolutionary", "synergy", "cutting-edge", "unlock
  potential".
- Sound like an architect thinking in public, not a brand selling a service.
- The recurring lines:
  - **Cloud architecture should be checked, not believed.**
  - **Traceability instead of gut feeling. Criteria instead of buzzwords.**
  - **The argument has to survive contact.**

## Deliberate devices

The design-taste house style prefers no hairlines and no rows of similar cards. This system keeps:

- the 1px chapter rule and the numbered mono chapter labels;
- the evidence cards and the four principle cards;
- the proof card as a compact credential, not a product interface;
- the mono metadata layer.

These are deliberate parts of the technical dossier, not decoration. Everything else still applies:
no gradients, no glass, no ornamental shadows, no tiny uppercase labels.

## Implementation

- Active visual layer: `src/styles/redesign.css` (tokens, typography, hero console, cards, inner pages).
- Structural layer: `src/styles/journal.css` (the page skeletons the redesign overrides).
- Fonts: `public/fonts/SpaceGrotesk.woff2`, `Inter.woff2`, `IBMPlexMono-400.woff2`,
  `IBMPlexMono-500.woff2`.
- Thesis copy and principles: `src/data/vision.ts`
- Home and proof card: `src/pages/index.astro`
- Full thesis: `src/pages/vision.astro`
- Evidence: `src/pages/work/index.astro` and `src/pages/work/[slug].astro`
- Project: `src/pages/wombat.astro`
- Field notes: `src/pages/writing/index.astro` and `src/pages/writing/[slug].astro`
- Person/CV: `src/pages/about.astro`
- Contact: `src/pages/contact.astro`

Palette or type changes belong in this file and in the `:root` block of `redesign.css`.
