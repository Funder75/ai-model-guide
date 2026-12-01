---
work_item: n/a
tracker_spec_url: n/a
epic: n/a
---

# AI model guide site

**Kind:** feature
**Depends on:** —

## TL;DR

- **What:** A public static site that helps people pick an AI model, tier, and effort from the model-selection workbook.
- **Why:** The workbook only lives in Cursor today, so people outside that workflow cannot use it, and data updates are ad hoc.
- **v1 includes:** `smart-home`-adapted Cursor rules/settings/Biome/TS first; Decide and Price vs rank on Vue + Vite + Nuxt UI under `src/features/`; static model data; OSS docs; GHA build and GitHub Pages deploy on `main`; an in-repo skill to refresh prices, ranks, and scores.
- **v1 excludes:** Accounts, backend API, paid hosting beyond GitHub Pages, live Cursor billing sync, marketplace skill publish, and a native mobile app.

## Source

> Chat create for a new open-source service in this empty repo. Product basis: personal Cursor skill `model-selection-workbook` (Decide + Price vs rank canvas). OSS shape inspired by `spec-skill-set`. CI/deploy, Cursor rules, VS Code settings, Biome/TS, and feature-folder conventions adapted from `smart-home` (`see D7 (smart-home conventions)`). Stack: Nuxt UI (not full Nuxt), TypeScript, Biome, Vite.

## Problem and current behaviour

**In short:** Model advice is trapped in a Cursor Canvas. There is no public site, no repo tooling, and no repeatable way to refresh prices and ranks.

| Path | What it does today |
| ---- | ------------------ |
| (this repo) | Empty except `spec_docs/` bootstrap |
| model-selection-workbook skill / canvas | Decide + Price vs rank beside chat only |
| `spec-skill-set` (inspiration) | OSS README, LICENSE, CONTRIBUTING pattern |
| `smart-home` (inspiration) | Biome, GHA on `main`, `.cursor/rules`, `.vscode`, feature folders, strict TS |

- **Canvas only.** Visitors without Cursor cannot open the workbook.
- **Manual updates.** Changing prices, ranks, or scores means editing the canvas by hand with no project skill here.
- **No ship path.** This repo has no app, CI, Pages deploy, coding rules, or editor/TS/Biome project settings yet.

## Goals and acceptance criteria

### G1 (public guide) — Visitors can decide and compare models on the web

Source: —

- A visitor can open the site, pick a work type and task on Decide, and see a priority order (with pros/cons), effort guidance, and suggested skills for that task.
- A visitor can open Price vs rank, filter by pool / skip list, switch Value score basis, and compare models in a header-sortable table of static price and score fields.
- Guide catalogs and every task’s Priority order options are complete typed TypeScript modules, statically imported into the build (`see D3 (static data)`, `D6 (typed guide data)`). Empty option lists or broken refs are critical data bugs caught by typecheck/build — not visitor empty/error UX and not a runtime data-load path.

### G2 (maintain data) — Maintainers can refresh prices, ranks, and scores with a skill

Source: —

- An in-repo Cursor skill steers updates to the static model data (prices, ranks, scores, and the data `updated` stamp).
- After a skill-guided update, `pnpm check` and `pnpm build` can pass without hand-rewriting the UI.

### G3 (ship open) — The repo ships as open source with rules and Pages deploy

Source: —

- Root OSS docs exist (at least README, LICENSE, CONTRIBUTING).
- Cursor coding rules, editor settings, Biome, and TypeScript config are adapted from `smart-home` **before** guide UI work (`see D7 (smart-home conventions)`): feature-folder layout under `src/features/`, strict TS options, Biome-only lint/format, Nuxt UI + minimal-styling rules — stripped of HA / monorepo / Result / Zod requirements that conflict with this site’s Project conventions.
- Pull requests and pushes to `main` run Biome and build in GitHub Actions.
- Merges to `main` deploy the production build to GitHub Pages.

## Non-goals

- User accounts, login, or per-user saved preferences (later).
- Backend API, database, or server-rendered Nuxt/Nitro app (later if needed).
- Paid hosting beyond GitHub Actions and GitHub Pages.
- Live sync with Cursor billing or usage pools.
- Publishing the update skill to the Cursor Marketplace (later).
- A native iOS or Android app.

## Users and context

- **Primary user:** Someone choosing which Cursor AI model and effort to use for a task.
- **When:** Before or during work, when they want a public Decide / Price vs rank guide.
- **Who may do this:** Anyone with the public site URL. Maintainers with repo access run the update skill and merge.

## User journeys

### J1 — Visitor picks a model

Starting point: A visitor wants a model recommendation without opening Cursor.

1. Opens the public site on GitHub Pages.
2. Lands on Decide. Chooses a work type, then a task (left master is navigation, not a ranking).
3. Optionally toggles Best fit first vs Prefer included first, then reads Priority order (numbered options with pros/cons; later rows are still valid when earlier ones are not enough), Effort for this work type, and Suggested skills for this task.
4. Switches to Price vs rank; optionally filters by pool, toggles the skip list, picks a Value score basis, and sorts by clicking column headers (hover headers for column meaning).
5. Leaves with a model and effort or tier choice.

End state: The visitor knows what to try first and what it roughly costs.

Goes wrong when:

- Static guide data violates types or completeness (empty catalogs, empty Priority order for a task, broken model refs) — treat as a critical data bug; catch in `pnpm check` / `pnpm build` via typed modules (`see D6 (typed guide data)`), not with visitor empty/error chrome or load handling (`G1 (public guide)`, `see D5 (no empty data UX)`).

Covers: `G1 (public guide)`

- **Layout regions:** Single header row (title · Decide / Price vs rank · Updated · `?`). Decide is master–detail: collapsible left master lists all work types and the tasks for the selected type (exactly one of each always selected); main detail shows **3rd-party model priority** (`Best fit first` | `Prefer included first` plus short helper copy), **Priority order** (short guidance blurb + numbered option cards: title row is Pin model · effort left with **list price** `$/1M in/out` or `incl. pool` right-aligned; pool badge + role meta; pros/cons — no separate “Escalate” label; the last row is just another option), **Effort for this work type** (Setting / When to use table), **Suggested skills for this task** (why + links), and collapsible **Why these model choices** (closed by default). Help is a slideover from `?` (“How to read this page”), not an inline callout. Price vs rank is a full-width Operate stack under the same chrome (default: All pools · skip hidden · Value (Intel) ↓): pool filter (`All pools` | `Included only` | `3rd-party only`; dims non-matching rows with a `·` prefix — does not hide them) + `Show skip list` (off by default; skip rows omitted until on); Value score basis (`Intel` | `Coding` | `Arena`) with short helper (Value = selected quality ÷ blended list $/1M with $2 min denom; changing basis resorts by Value ↓; overview is value-for-money, not an included-vs-3rd-party board); sticky **UTable** comparison (Model, Pool, $/1M, Value *(label reflects basis, e.g. Value (AA Intel))*, AA Intel, Coding, Arena, $/task, Role) sorted only by **column-header clicks** (active column shows ↑/↓); each header carries a **UTooltip** for column meaning (workbook COLUMN_HELP); sources blurb; page-specific help slideover. No Sort-by strip; no “What the columns mean” collapsible.
- **Main interactions:** Select work type; select task; collapse/expand master; toggle Best fit first vs Prefer included first; open help slideover; switch Decide / Price vs rank in the header; on Price vs rank — change pool filter (dim, don’t hide), toggle skip list, change Value basis (resorts by Value ↓), sort by clicking column headers, hover/focus headers for column hints.
- **Empty / error:** Out of scope for visitor UX. Data is in-repo typed TypeScript modules statically imported into the Vite bundle (`see D3 (static data)`, `D6 (typed guide data)`); there is no DB, network lookup, or runtime data load. Empty Priority order or broken refs is a critical bug that fails typecheck/build (`see D5 (no empty data UX)`), not a graceful empty/error or loading state to design in the wires.
- **Glance vs control:** Decide glance is Priority order (effort + right-aligned price, pool, pros/cons), Effort, and Suggested skills; control is work-type/task selection, Best fit first / Prefer included first, sidebar collapse, and header nav/help. Price vs rank glance is the Value-sorted comparison table (plus sources); control is pool filter, skip toggle, Value basis, header-click sort, and header tooltips.

```text
┌──────────────────────────────────────────────────────────┐
│ AI model guide  [Decide] [Price vs rank]  Updated  [?]   │
├──────────────┬───────────────────────────────────────────┤
│ Work type    │ 3rd-party model priority                  │
│ (all; 1 sel) │ [Best fit first] [Prefer included first]  │
│ Task         │ Priority order (Pin·effort … $/1M right)  │
│ (1 selected) │ Effort for this work type                 │
│ [Collapse]   │ Suggested skills for this task            │
│              │ Why these model choices (▾ closed def.)   │
└──────────────┴───────────────────────────────────────────┘
  Collapse: master → thin vertical rail (expand icon only; selection kept).
  [?] → slideover: How to read this page (nav vs priority; toggle; effort/skills).

Price vs rank (same header; full-width body — no sidebar):
┌──────────────────────────────────────────────────────────┐
│ AI model guide  [Decide] [Price vs rank]  Updated  [?]   │
├──────────────────────────────────────────────────────────┤
│ [All pools] [Included only] [3rd-party only] [Show skip] │
│ Value score basis  [Intel] [Coding] [Arena]  + helper    │
│ UTable: headers clickable to sort; ⓘ/hover = column hint │
│   Model · Pool · $/1M · Value (basis) · scores · $/task  │
│ Sources blurb                                            │
└──────────────────────────────────────────────────────────┘
  Default: All pools · skip hidden · Value (Intel) ↓.
  Pool filter dims non-matching rows (· prefix); does not hide them.
  Skip rows omitted until Show skip list is on.
  Changing Value basis resorts by Value ↓ (column label reflects basis).
  [?] → slideover: How to read this page (value overview; filters; skip; header hints).
```

- **Companion:** [`bootstrap-project.wire.html`](./bootstrap-project.wire.html) (Chalk; Decide — master expanded / thin collapsed rail + help slideover; priority title row = Pin · effort left, list price right-aligned). [`bootstrap-project.price-vs-rank.wire.html`](./bootstrap-project.price-vs-rank.wire.html) (Chalk; Price vs rank — pool/skip/Value basis + UTable header-click sort + header tooltips + help slideover). Wires are product truth for these layouts.

### J2 — Maintainer refreshes numbers

Starting point: A maintainer has new prices, ranks, or scores.

1. Opens this repo in Cursor and invokes the in-repo update skill.
2. Follows the skill to edit the static model data and bump the `updated` stamp.
3. Runs verify (`pnpm check`, `pnpm build`) and opens a pull request or merges to `main`.
4. GitHub Actions deploys; the live site shows the new figures.

End state: Public guide data matches the latest agreed numbers without rewriting UI code by hand.

Goes wrong when:

- An edit breaks types or Biome — verify fails before merge (`G2 (maintain data)`).
- Deploy runs on an empty build output — Pages must serve the production build artifact (`G3 (ship open)`).

Covers: `G2 (maintain data)`, `G3 (ship open)`

## Constraints

- **Preserve:** n/a — greenfield repo (only `spec_docs/` exists today).
- **Conventions source:** Adapt from the sibling `smart-home` repo (rules, `.vscode`, Biome, strict TS, feature folders) as Scaffold step zero — strip HA/monorepo/`Result`/Zod conflicts (`see D7 (smart-home conventions)`).
- **i18n:** English only for v1 (`none` in Project conventions).
- **Accessibility:** Basic usable HTML controls; do not invent a full WCAG program in v1.
- **Security:** Public static site only; no secrets in the client bundle; no auth surface.
- **Performance:** Static assets suitable for GitHub Pages; no required backend round-trip for recommendations.

## Notes

- **Workbook origin.** Behaviour and copy intent come from the personal `model-selection-workbook` canvas (Decide + Price vs rank). This site is the public port, not a Cursor Canvas host.
- **Inspiration only.** `spec-skill-set` and `smart-home` are references for OSS docs, GHA, and conventions — not runtime dependencies. Core conventions already landed in-repo (adapted rules, `.vscode/`, Biome, strict `tsconfig`, pnpm, `src/features/*` skeleton per `D7 (smart-home conventions)`). Remaining Scaffold work is the Vue + Vite + Nuxt UI app, then CI/Pages and the update skill.
- **Data ownership.** The update skill in this repo owns the site’s static data. Keeping the personal canvas in sync is outside this spec unless we add it later.

## Concerns

- **Data drift.** If maintainers update only the personal canvas skill, the public site goes stale. If left: visitors see wrong prices. Touches `G2 (maintain data)`.
## Proposed solution

**In short:** First adapt `smart-home` Cursor rules, VS Code settings, Biome, and TypeScript conventions into this single-package site (`see D7 (smart-home conventions)`), then bootstrap a Vue + Vite + Nuxt UI static app whose recommendations come from typed in-repo data statically imported into the bundle, then wire OSS docs, GitHub Actions, Pages deploy, and a maintainer skill around that data.

Ship Decide and Price vs rank as the two primary surfaces under `src/features/` (feature folders, not layer trees). Keep model catalogs, task trees, prices, ranks, and scores as typed TypeScript modules the app imports at build time — no JSON Schema, no runtime assert helper, no dynamic fetch or load handling (`see D6 (typed guide data)`). On every pull request and push to `main`, run Biome and build. On merge to `main`, deploy the build to GitHub Pages. Give maintainers an in-repo Cursor skill that knows which fields to change and how to verify.

### Capabilities (v1)

- **Decide surface.** Work-type / task master–detail; Best fit first vs Prefer included first; Priority order with pros/cons (no Escalate label); effort table; suggested skills; collapsible rationale; help slideover.
- **Price vs rank surface.** Full-width comparison: pool filter (dim), skip-list toggle, Value score basis (Intel/Coding/Arena; resorts Value ↓), sticky UTable with header-click sort and header tooltips, sources blurb, page help slideover.
- **Data update skill.** Guided edits to prices, ranks, scores, and the data updated stamp.
- **CI and Pages.** Automated check on PR/`main` and deploy on merge to `main`.
- **Contributor baseline.** OSS docs plus Cursor rules, VS Code settings, Biome, and TS config adapted from `smart-home` for this stack (`see D7 (smart-home conventions)`).

## Touched paths

| Path | Area | Change |
| ---- | ---- | ------ |
| `.cursor/rules/`, `.cursor/mcp.json`, `.vscode/` | conventions | Adapted from `smart-home` first (`see D7 (smart-home conventions)`) |
| `package.json`, Vite/TS/Biome config | tooling | New app toolchain; strict TS + Biome-only scripts |
| `src/features/` (shell, decide, price-vs-rank, guide-data) | UI / domain | Feature folders; Decide, Price vs rank, typed data |
| `.github/workflows/` | CI / deploy | Biome, build, Pages on `main` |
| `.cursor/skills/` or `skills/` | maintainer skill | Update prices / ranks / scores |
| `README.md`, `LICENSE`, `CONTRIBUTING.md` | docs | Open-source project baseline |

## Work split

1. **Scaffold (conventions first).** Covers `G3 (ship open)`. Outcome: `smart-home` rules/settings/Biome/TS adapted into this repo (`see D7 (smart-home conventions)`), then a runnable Vue + Vite + Nuxt UI app with feature-folder skeleton under `src/features/`. Main surface: conventions + tooling. **Do not start Decide/Price UI until rules and project settings land.**
2. **Guide UI and data.** Covers `G1 (public guide)`. Outcome: Decide and Price vs rank work from complete statically imported typed data; broken catalogs fail typecheck/build (no visitor empty/error or load chrome). Main surface: UI and domain data under `src/features/`.
3. **CI and Pages.** Covers `G3 (ship open)`. Outcome: GHA checks on PR/`main` and deploys the build to GitHub Pages on merge. Main surface: workflows.
4. **Update skill.** Covers `G2 (maintain data)`. Outcome: In-repo skill documents and steers safe data refreshes. Main surface: skill + guide-data modules.

## Glossary

- **Decide:** Work-type and task master–detail with a numbered Priority order (pros/cons), effort table, and suggested skills; Best fit first vs Prefer included first reorders 3rd-party vs included models.
- **Price vs rank:** Full-width comparison of models by list price and public score fields; Value = selected quality ÷ blended list $/1M ($2 min denom); sort via column-header clicks.
- **Static model data:** In-repo typed TypeScript tables (`satisfies`, non-empty arrays, `ModelId` literals) statically imported into the Vite bundle; not JSON Schema, not a live API or runtime fetch (`see D6 (typed guide data)`).
- **Feature folder:** Package-local folder under `src/features/<concern>/` that co-locates the Vue SFCs, composables, and pure TS for one product concern (shell, decide, price-vs-rank, guide-data) — not a top-level `components/` / `composables/` / `domain/` taxonomy (`see D7 (smart-home conventions)`).

## Decisions

### D1 (pages deploy) — Deploy the production build to GitHub Pages from GHA on `main`

- **Date:** 2026-12-01 · **Area:** CI / hosting
- **Why:** Matches “deploy when merging to main” without a second host account.
- **Rejected:** Cloudflare Pages via GHA; build-only CI with manual deploy.

### D2 (stack) — Vue + Vite + Nuxt UI (not full Nuxt), TypeScript, Biome

- **Date:** 2026-12-01 · **Area:** tooling / UI
- **Why:** Author-required stack; Nuxt UI docs and MCP cover components without a Nitro app.
- **Rejected:** Full Nuxt/Nitro fullstack for v1.

### D3 (static data) — Recommendations come from in-repo static data statically imported into the build

- **Date:** 2026-12-01 · **Area:** data
- **Why:** Keeps v1 a static Pages site and matches Project conventions. Catalogs, task trees, and Priority order rows are authored as typed TypeScript modules and imported directly into the Vite bundle — not looked up from a database/API and not fetched or dynamically loaded at runtime. Direct import avoids visitor load/empty handling.
- **Rejected:** Backend API or database for v1; runtime fetch or dynamic import of guide data.

### D4 (pages access) — Public GitHub repo with default GitHub Pages from Actions

- **Date:** 2026-12-01 · **Area:** CI / hosting
- **Why:** Matches the public guide goal and uses the default Pages-from-Actions path without plan-gated private Pages.
- **Rejected:** Private repo with plan-gated Pages, or delaying the public URL until the repo is public.

### D5 (no empty data UX) — Empty Priority order and broken catalogs are critical data bugs, not visitor empty/error or load states

- **Date:** 2026-12-01 · **Area:** data / UI
- **Why:** Guide recommendations are statically imported (`see D3 (static data)`). There is no database, remote lookup, or runtime data load; a missing Priority order or broken catalog means authored data is wrong and should fail typecheck/build before ship (`see D6 (typed guide data)`).
- **Rejected:** Visitor-facing empty Priority order copy; graceful load-error or loading chrome for guide data; a runtime data-load path that needs empty/error UX.
- **Closes:** Q1 (empty error copy).

### D6 (typed guide data) — Author guide data as typed TypeScript modules; completeness via types, not assert or JSON Schema

- **Date:** 2026-12-01 · **Area:** data
- **Why:** Maintainers and the update skill already edit TypeScript. Encoding non-empty catalogs, Priority order rows, and model refs in types (`satisfies`, `NonEmptyArray`, `ModelId` as keyof the catalog) makes `pnpm check` / `pnpm build` the verify path without a parallel schema language or a named runtime assert module.
- **Rejected:** `assertGuideInvariants` as the completeness gate; JSON Schema (or Zod) as source of truth for guide data in v1; authoring guide catalogs as untyped JSON that needs a separate validator.
- **How:** Define `models` first as `as const`, derive `ModelId = keyof typeof models`, type `rankOrder` / option `model` against that union, use `NonEmptyArray` for catalogs and every task’s `options`, export `guideData` with `satisfies`. Model id is the map key (no redundant key===id runtime check). Prefer explicit `: Type` elsewhere; `satisfies` is reserved for this literal-inference case (`see D7 (smart-home conventions)`).

### D7 (smart-home conventions) — Adapt `smart-home` rules, editor settings, Biome, and TypeScript conventions first

- **Date:** 2026-12-01 · **Area:** tooling / conventions
- **Why:** This repo is empty of AI rules and project settings. `smart-home` already has the habits we want for Vue + Nuxt UI + TypeScript + Biome (feature folders, module headers, strict TS, minimal styling, git SCM discipline). Importing those as Scaffold step zero avoids inventing a parallel house style and keeps file/folder structure and TS conventions consistent before any guide UI lands.
- **Rejected:** Hand-rolling rules after UI exists; copying deprecated `services/hass-ui` Lit/Lovelace rules as the primary baseline; keeping a layer taxonomy (`src/components/`, `src/composables/`, `src/domain/`) as the primary layout.
- **How (binding for Scaffold):**
  - **Rules (adapt, do not vendor blindly):** From `smart-home` root `.cursor/rules/` — `project-core.mdc` (alwaysApply), `vue-nuxt-ui.mdc`, `html-css-minimal-styling.mdc`, `git-commits.mdc`. Strip HA entity, Digital Alchemy, monorepo/`pnpm --filter`, Portainer, and “future kiosk” wording. Do **not** treat deprecated `hass-ui` package rules as the app baseline; fold useful TS bits (prefer `: Type` over `satisfies` except when literal inference is required; `import type` / `verbatimModuleSyntax`; honor `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`) into this repo’s `project-core`.
  - **Keep this site’s Project conventions where they diverge:** no Zod / JSON Schema for guide data; thrown `Error` at the app shell (no `Result`/`Ok` union in v1); Biome-only (no ESLint/Prettier); Vue + Vite + Nuxt UI without full Nuxt/Nitro (`see D2 (stack)`, Stack notes in `spec_docs/README.md`).
  - **Editor / MCP:** Adapt `.vscode/settings.json`, `extensions.json`, and Tailwind CSS custom data; add `.cursor/mcp.json` with the Nuxt UI MCP server.
  - **Biome / TS:** Root `biome.json` for this package (double quotes; Tailwind CSS parser; no monorepo `services/**` includes). `tsconfig` uses strict options aligned with `smart-home`’s `tsconfig.base.json` plus DOM/Bundler settings suitable for Vue + Vite (as in `smart-tv-homescreen`’s app tsconfig).
  - **Structure:** Organize under `src/features/<concern>/` (advisory: `shell`, `decide`, `price-vs-rank`, `guide-data`); shallow depth; co-locate SFCs with their composables and pure helpers; kebab-case `.ts` module names; every new `.ts` file starts with a file-level `/** … */` responsibility header. Root stays thin (`main.ts`, `App.vue`, styles, env typings).

## Technical notes (folded)

### UI

**In short:** Layout and interactions stay in J1 and the Chalk wires. This fold only names Nuxt UI landings and feature folders for implementers.

- **Shell.** `src/App.vue` (thin) + `src/features/shell/` own header chrome: title, Decide / Price vs rank (`UTabs` or equivalent segmented control), `updated` stamp, and `?` → `USlideover` help. Cite [`./bootstrap-project.wire.html`](./bootstrap-project.wire.html) and [`./bootstrap-project.price-vs-rank.wire.html`](./bootstrap-project.price-vs-rank.wire.html) for layout.
- **Decide.** Master–detail under `src/features/decide/` (advisory): collapsible master (`UCollapsible` / custom rail), priority option cards, effort table, skills list, closed-by-default rationale (`UCollapsible`); selection + priority builders co-located in the same feature folder.
- **Price vs rank.** Under `src/features/price-vs-rank/`: `UTable` sticky comparison with header-click sort; each sortable header wrapped in `UTooltip` using `columnHelp`. Pool / skip / Value basis controls above the table — no Sort-by strip. Value scoring co-located here.
- **Guide data.** Typed catalog modules under `src/features/guide-data/` (`see D6 (typed guide data)`).
- **i18n / a11y.** English only; basic usable controls (`see` Constraints). No visitor empty/error or load copy for Priority order or guide data (`see D5 (no empty data UX)`, `D6 (typed guide data)`).

### Conventions (Scaffold)

**In short:** Land adapted `smart-home` rules and settings before UI (`see D7 (smart-home conventions)`). Feature folders and strict TS are binding for implementers; exact rule wording is adapted at Scaffold time from the live `smart-home` tree.

## Open questions

_(none)_
