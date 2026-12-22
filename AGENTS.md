# Working on omoniyialimi.com

Instructions for AI coding agents (Codex, Claude Code) working in this repo.
Omoniyi reviews and merges every change herself.

## The site

- React 19 single-page app built with Vite 8 and React Router 7. Not Next.js.
- Hosted on Netlify: functions in `netlify/functions`, edge functions in
  `netlify/edge-functions`. `scripts/build-metadata.mjs` writes each route's
  static HTML head, sitemap and redirects at build time, and fills each public
  page with its real text (`src/entry-server.jsx`, `scripts/static-content.mjs`)
  for readers that don't run JavaScript. So components must render without
  `window`: read browser state in effects, or give it a build-time default.
- Package manager is **npm**. Do not add pnpm, yarn or a second lockfile.
- Content lives in `src/data` (case studies, observations, résumé).

## Workflow

- Never commit to `main`. Work on a branch and open a pull request with a
  short, plain summary and a checklist of what to look at on the deploy
  preview.
- Discuss design changes before building them. Small, routine fixes can go
  straight into the PR.
- Before opening a PR, run all of these and make sure they pass:
  - `npm run lint`
  - `npm run build`
  - `node --test scripts/tests/*.mjs`

## Skills to follow

Both live in `.claude/skills/` and are copied unchanged from their sources
(see `.claude/skills/SOURCES.md`).

**`react-best-practices`** (Vercel). Use it when writing or reviewing React
code. On this site:
- Apply the bundle, client, re-render, rendering, JavaScript and advanced
  rules.
- Skip the `server-*` rules, `async-api-routes`, and the hydration rules:
  there is no server rendering here.
- Where a rule says `next/dynamic`, use `React.lazy` with `Suspense`.
- Pages are already split by route and preload when someone hovers or focuses
  a link to them (`src/App.jsx`). Keep large data out of the main bundle:
  import it from the page that needs it, not from `App.jsx` or anything that
  renders on every page.

**`craft-design-engineering`** (Craft). Use it when building or reviewing UI.
Its rules hold here, except its "instant hover": on this site every hover
state fades or glides. Use transitions (not keyframes) for anything a person can toggle, a faint inner outline on images, tabular numbers for
changing digits, and spending motion only on rare moments.

## Design rules for this site

- Identity: an editorial field journal. Warm paper, graph-paper grid,
  handwritten notes in Caveat, a lavender accent, Newsreader for display and
  Satoshi for body text.
- Motion: one source of truth. CSS reads `html[data-motion="reduce"]` and JS
  reads `isMotionReduced()` from `src/lib/motionPreference.js`. Content must
  be complete and visible with motion off.
- Novelty budget: at most one or two expressive moments per page. Everything
  else is calm and quick.
- Phones (600px and below) keep a flat, plain reading card on the homepage:
  no paper texture behind text.
- Focus: Portfolio pages draw every focus outline as
  `var(--focus-ring-width) solid var(--focus-ring-color)` (2px lavender/700,
  from `tokens/semantic.css`); pick only the offset per shape. Studio,
  LaunchKit, the résumé and decks keep their own accent.
- Controls: use `Button appearance="portfolio"` for non-hero primary and
  secondary actions, with the secondary variant for outlines. Keep the
  Soft treatment scoped to that appearance so Studio/UI Kit themes remain
  intact. Ordinary inline/navigation links remain links.
- Hero: airmail labels belong only in the hero, and each hero has one
  action. The résumé and LaunchKit live in the header shortcuts instead.
  Preserve destinations, analytics and persona callbacks;
  decorative postmarks must never delay navigation or imply delivery.
- Accessibility: visible focus on every control, decorative art
  `aria-hidden`, text contrast at WCAG AA, and nothing that moves for more
  than five seconds without a way to stop it.
- Copy: write in Omoniyi's plain, direct voice. No em dashes in on-page copy.
  Never invent outcomes or metrics; case studies only claim what the work
  shows.

## Icon buttons, tags, glass

- Tags use the shared `.tag` class (`src/components/shared/tag/tag.css`): an outlined lavender/700 pill, never filled.
- Eyebrows use `--text-eyebrow` (lavender/700). Errors use `--error` (pink/700), never red.
- Text links are Satoshi and underlined at rest. The underline fades out on hover.
- No ✦ glyphs. The only star of that kind is printed in the hero's ink stamp.
- Corners never get rounder than the sharp card they sit in.
- Arrow-only controls use the shared `.icon-button` class (`src/components/shared/button/icon-button.css`) with `icon-button--prev` or `--next`, an `aria-label`, and an 18px icon at 1.25 stroke. At the end of a list they go disabled, never hidden.
- Glass cards take their fill from `--glass-plain` or a `--glass-*` tint in `tokens/gradients.css`, with `--glass-blur`, a `--glass-edge` border and 16px corners. Text on a tint is ink/900, ink/700 or plum/800; lavender/700 and ink/500 go on plain glass only.
- Recommendation highlights come from `highlights` in `src/data/recommendations.js`; the quotes stay verbatim.
