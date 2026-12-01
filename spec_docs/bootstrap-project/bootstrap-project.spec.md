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
- **Bootstrap:** Public GitHub remote first (Cloud Agents need it); implement on `bootstrap-project` with `main` nearly empty until a squash-merge lands the finished feature (`see D11 (remote and branch)`).
- **v1 includes:** `smart-home`-adapted Cursor rules/settings/Biome/TS first; Decide and Price vs rank on Vue + Vite + Nuxt UI under `src/features/`; static model data; OSS docs; GHA build and GitHub Pages deploy on `main`; an in-repo skill to refresh prices, ranks, and scores.
- **v1 excludes:** Accounts, backend API, paid hosting beyond GitHub Pages, live Cursor billing sync, marketplace skill publish, and a native mobile app.

## Source

> Chat create for a new open-source Cursor model guide in this repo. Product basis: Decide + Price vs rank from the workbook snapshot in this folder ([`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx)). OSS shape inspired by `spec-skill-set`. CI/deploy, Cursor rules, VS Code settings, Biome/TS, and feature-folder conventions adapted from `smart-home` (`see D7 (smart-home conventions)`). Stack: Nuxt UI (not full Nuxt), TypeScript, Biome, Vite.

## Problem and current behaviour

**In short:** Model advice is trapped in a Cursor Canvas. There is no public site, incomplete app tooling, and no repeatable way to refresh prices and ranks in this repo.

| Path | What it does today |
| ---- | ------------------ |
| (this repo) | Conventions, Biome/TS, and `src/features/*` skeleton on `bootstrap-project`; `main` stays nearly empty until squash-merge; Vue + Vite + Nuxt UI app not bootstrapped yet |
| [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx) | Snapshot of Decide + Price vs rank for porting (temporary; lives only with this spec folder) |
| `spec-skill-set` (inspiration) | OSS README, LICENSE, CONTRIBUTING pattern |
| `smart-home` (inspiration) | Biome, GHA on `main`, `.cursor/rules`, `.vscode`, feature folders, strict TS |

- **Canvas only.** Visitors without Cursor cannot use the guide in a browser.
- **Manual updates.** Changing prices, ranks, or scores still means editing canvas-shaped data by hand with no in-repo update skill.
- **No ship path.** This repo has no runnable app, CI, or Pages deploy yet (conventions and feature-folder skeleton are already in place). Cloud Agents also need a GitHub remote before implementing (`see D11 (remote and branch)`).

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

- **Layout regions:** Single header row (title · Decide / Price vs rank · Updated · `?`). Decide is master–detail: collapsible left master lists all work types and the tasks for the selected type (exactly one of each always selected); main detail shows **3rd-party model priority** (`Best fit first` | `Prefer included first` plus short helper copy), **Priority order** (short guidance blurb + numbered option cards: title row is Pin/Auto · effort left with **list price** `$/1M in/out` or `incl. pool` right-aligned; pool badge + role meta; authored **pros** and **cons** — no separate “Escalate” label; the last row is just another option), **Effort for this work type** (Setting / When to use table), and **Suggested skills for this task** (why + links). No “Why these model choices” panel in v1 (`see D9 (no rationale panel)`). Help is a slideover from `?` (“How to read this page”), not an inline callout. Price vs rank is a full-width Operate stack under the same chrome (default: All pools · skip hidden · Value (Intel) ↓): pool filter (`All pools` | `Included only` | `3rd-party only`; dims non-matching rows with a `·` prefix — does not hide them) + `Show skip list` (off by default; skip rows omitted until on); Value score basis (`Intel` | `Coding` | `Arena`) with short helper (Value = selected quality ÷ blended list $/1M with $2 min denom; changing basis resorts by Value ↓; overview is value-for-money, not an included-vs-3rd-party board); sticky **UTable** comparison (Model, Pool, $/1M, Value *(label reflects basis, e.g. Value (AA Intel))*, AA Intel, Coding, Arena, $/task, Role) sorted only by **column-header clicks** (active column shows ↑/↓); each header carries a **UTooltip** for column meaning (`columnHelp`, ported from the workbook snapshot); sources blurb; page-specific help slideover. No Sort-by strip; no “What the columns mean” collapsible.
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
└──────────────┴───────────────────────────────────────────┘
  Collapse: master → thin vertical rail (expand icon only; selection kept).
  [?] → slideover: How to read this page (nav vs priority; toggle; effort/skills).
  No “Why these model choices” panel (`see D9 (no rationale panel)`).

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

- **Preserve:** Adapted Cursor rules, `.vscode/`, Biome, strict TS, and `src/features/*` skeleton already in-repo (`see D7 (smart-home conventions)`).
- **Conventions source:** Adapt remaining Scaffold app bits from the sibling `smart-home` repo as needed — strip HA/monorepo/`Result`/Zod conflicts (`see D7 (smart-home conventions)`).
- **Remote first:** A public GitHub `origin` remote MUST exist before implementation / Cloud Agents (`see D11 (remote and branch)`).
- **Branch policy (bootstrap):** Keep `main` nearly empty until this feature is done. All bootstrap work (specs, conventions, app, CI) lives on `bootstrap-project`; land on `main` only via squash-merge when the feature is complete (`see D11 (remote and branch)`).
- **Audience:** Public site for people choosing **Cursor** models (Pin/Auto, Included vs 3rd-party pools, suggested skills). Not a general multi-product model catalogue.
- **i18n:** English only for v1 (`none` in Project conventions).
- **Accessibility:** Basic usable HTML controls; do not invent a full WCAG program in v1.
- **Security:** Public static site only; no secrets in the client bundle; no auth surface.
- **Performance:** Static assets suitable for GitHub Pages; no required backend round-trip for recommendations.
- **GitHub Pages:** Static file hosting only — set Vite `base` to the real site path, ship `.nojekyll` in the deploy artifact, and do not use history-mode deep routes (`see D12 (pages static hosting)`, `D2 (stack)`).

## Notes

- **Workbook snapshot.** Port source of truth for behaviour and data shape is [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx) in this folder (`see D10 (workbook reference)`). Do not point implementers at a personal skill path. This site is the public port, not a Cursor Canvas host. Once the site works, the personal workbook can be dropped; this whole `spec_docs/bootstrap-project/` folder (including the snapshot) is expected to archive/delete after implementation, so the public app repo does not keep a long-lived local workbook pointer.
- **Inspiration only.** `spec-skill-set` and `smart-home` are references for OSS docs, GHA, and conventions — not runtime dependencies. Core conventions already landed in-repo (adapted rules, `.vscode/`, Biome, strict `tsconfig`, pnpm, `src/features/*` skeleton per `D7 (smart-home conventions)`). Remaining Scaffold work is the Vue + Vite + Nuxt UI app, then CI/Pages and the update skill.
- **Data ownership.** After port, the update skill and `src/features/guide-data/` own the site’s static data. Do not port workbook `assumptions`, `reasoning`, or `skillGuide` blocks into v1 site data (`see D9 (no rationale panel)`).

## Concerns

- **Stale snapshot during bootstrap.** If authors refresh numbers only in an old personal canvas and not in guide-data (or this folder’s snapshot while still porting), the public site ships wrong prices. Touches `G2 (maintain data)`.
## Proposed solution

**In short:** Create the public GitHub remote and keep bootstrap work on `bootstrap-project` with `main` nearly empty (`see D11 (remote and branch)`). Then adapt `smart-home` Cursor rules, VS Code settings, Biome, and TypeScript conventions into this single-package site (`see D7 (smart-home conventions)`), bootstrap a Vue + Vite + Nuxt UI static app whose recommendations come from typed in-repo data statically imported into the bundle, and wire OSS docs, GitHub Actions, Pages deploy, and a maintainer skill around that data. Squash-merge to `main` only when the feature is done.

Ship Decide and Price vs rank as the two primary surfaces under `src/features/` (feature folders, not layer trees). Keep model catalogs, task trees, prices, ranks, and scores as typed TypeScript modules the app imports at build time — no JSON Schema, no runtime assert helper, no dynamic fetch or load handling (`see D6 (typed guide data)`). On every pull request and push to `main`, run Biome and build. On merge to `main`, deploy the build to GitHub Pages. Give maintainers an in-repo Cursor skill that knows which fields to change and how to verify.

### Capabilities (v1)

- **Decide surface.** Work-type / task master–detail; Best fit first vs Prefer included first; Priority order with authored pros/cons (no Escalate label); effort table; suggested skills; help slideover. No rationale essay panel (`see D9 (no rationale panel)`).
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

0. **Remote and branch layout.** Covers process for Cloud Agents / `G3 (ship open)`. Outcome: public GitHub `origin` exists; `main` is nearly empty; all bootstrap work is on `bootstrap-project` ready for Cloud Agents. Squash-merge to `main` only after later steps finish (`see D11 (remote and branch)`). **Do not start Scaffold/UI until the remote and branch layout exist.**
1. **Scaffold (conventions first).** Covers `G3 (ship open)`. Outcome: finish any remaining `D7 (smart-home conventions)` gaps, then a runnable Vue + Vite + Nuxt UI app on the existing `src/features/` skeleton. Main surface: conventions + tooling. **Do not start Decide/Price UI until the app boots on those conventions.**
2. **Guide UI and data.** Covers `G1 (public guide)`. Outcome: Decide and Price vs rank work from complete statically imported typed data; broken catalogs fail typecheck/build (no visitor empty/error or load chrome). Main surface: UI and domain data under `src/features/`.
3. **CI and Pages.** Covers `G3 (ship open)`. Outcome: GHA checks on PR/`main` and deploys the build to GitHub Pages on merge with correct Vite `base` and `.nojekyll` (`see D12 (pages static hosting)`). Main surface: workflows.
4. **Update skill.** Covers `G2 (maintain data)`. Outcome: In-repo skill documents and steers safe data refreshes. Main surface: skill + guide-data modules.
5. **Land on main.** Squash-merge `bootstrap-project` into `main` when the feature is done so Pages/CI on `main` serve the finished site (`see D11 (remote and branch)`).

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
- **How:** Artifact and Vite `base` follow `D12 (pages static hosting)`.

### D2 (stack) — Vue + Vite + Nuxt UI (not full Nuxt), TypeScript, Biome

- **Date:** 2026-12-01 · **Area:** tooling / UI
- **Why:** Author-required stack; Nuxt UI docs and MCP cover components without a Nitro app. Price vs rank uses Nuxt UI `UTable` (TanStack under the hood) for sticky header-click sort. Shell `page` state (no `vue-router`) also keeps v1 safe on static GitHub Pages (`see D12 (pages static hosting)`).
- **Rejected:** Full Nuxt/Nitro fullstack for v1; Pinia or another global store; Zod / JSON Schema / runtime assert helpers for guide data; `vue-router` (shell `page` state only); adding `@tanstack/vue-table` outside what `UTable` already pulls; i18n libraries; other UI kits (e.g. PrimeVue).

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

### D8 (priority pros cons) — Each Priority option authors pros and cons

- **Date:** 2026-12-01 · **Area:** data / UI
- **Why:** Decide cards show Pros/Cons as product truth in J1 and the Decide wire. The workbook snapshot only had a single `reason`; the public site needs explicit fields so maintainers can author them.
- **Rejected:** Inventing pros/cons in the UI with no data fields; keeping a leftover escalate `reason` field instead of pros/cons.

### D9 (no rationale panel) — v1 omits “Why these model choices”

- **Date:** 2026-12-01 · **Area:** UI / data
- **Why:** The workbook’s global `reasoning` / `skillGuide` essays are private-plan voice and have no clean public home. Help slideover plus effort note and Priority pros/cons cover v1.
- **Rejected:** Porting `DATA.reasoning` / `skillGuide` into `GuideData`; a closed-by-default rationale collapsible on Decide.

### D10 (workbook reference) — Spec folder holds a temporary workbook snapshot for porting

- **Date:** 2026-12-01 · **Area:** process / data
- **Why:** Implementers need the Decide + Price vs rank source without citing a personal skill path that must not live in the public app. [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx) is that snapshot. After the site works, drop the personal workbook; archive/delete this spec folder (snapshot included) so the shipped repo does not keep a local workbook pointer.
- **Rejected:** Pointing Source / Touched paths at a machine-local skill path; committing the snapshot into `src/` as a permanent public artifact.

### D11 (remote and branch) — Public GitHub remote first; bootstrap on `bootstrap-project`; squash-merge to empty `main` when done

- **Date:** 2026-12-01 · **Area:** process / SCM
- **Why:** Cursor Cloud Agents need a GitHub remote before implementation. Keeping `main` nearly empty until this feature is complete avoids shipping half-finished bootstrap to the default branch / Pages path; a single squash-merge keeps `main` history readable.
- **Rejected:** Implementing on `main` before the feature is done; delaying the GitHub remote until after Scaffold; merge commits (non-squash) for the bootstrap land.
- **How (binding until land):**
  - Create a **public** GitHub repo and set it as `origin` before Scaffold/UI work or Cloud Agent runs (`see D4 (pages access)`).
  - Default branch `main` holds only a minimal placeholder (e.g. short README) — no app, workflows, or bootstrap payload.
  - All bootstrap work (this spec folder, conventions, app, CI, skill) happens on branch `bootstrap-project`.
  - When Work split steps 1–4 are done, squash-merge `bootstrap-project` into `main` (then enable/verify Pages from Actions on `main`).

### D12 (pages static hosting) — Treat GitHub Pages as static files: correct `base`, `.nojekyll`, no history-mode routes

- **Date:** 2026-12-01 · **Area:** CI / hosting
- **Why:** Pages serves files only. History-mode client paths 404 on refresh/direct open; a wrong Vite `base` breaks asset URLs on project sites (`https://<owner>.github.io/<repo>/`); Jekyll can drop `_`-prefixed paths unless `.nojekyll` is present. Soft size/bandwidth quotas are irrelevant for this guide.
- **Rejected:** History-mode `vue-router` (or path deep links) without an SPA fallback; assuming `base: '/'` on a project Pages URL; relying on Netlify-style `_redirects` / custom response headers; a v1 `404.html` SPA rewrite hack.
- **How (binding for Scaffold / CI):**
  - Keep Decide / Price vs rank as shell `page` state — no `vue-router`, no shareable path URLs in v1 (`see D2 (stack)`).
  - Set Vite `base` to the real site path: project Pages → `'/<repo>/'`; user/org site at the root → `'/'`.
  - Ensure the production artifact uploaded to Pages includes `.nojekyll` (workflow or build step).
  - Do not depend on custom headers, server redirects, or SSR on Pages (`see` Non-goals, `D3 (static data)`).

## Technical notes (folded)

### UI

**In short:** Layout and interactions stay in J1 and the Chalk wires. This fold only names Nuxt UI landings and feature folders for implementers.

- **Shell.** `src/App.vue` (thin) + `src/features/shell/` own header chrome: title, Decide / Price vs rank (`UTabs` or equivalent segmented control), `updated` stamp, and `?` → `USlideover` help. Cite [`./bootstrap-project.wire.html`](./bootstrap-project.wire.html) and [`./bootstrap-project.price-vs-rank.wire.html`](./bootstrap-project.price-vs-rank.wire.html) for layout.
- **Decide.** Master–detail under `src/features/decide/` (advisory): collapsible master (`UCollapsible` / custom rail), priority option cards with `pros` / `cons`, effort table, skills list; selection and Priority order rebuild live in one composable (`use-decide.ts`). No rationale collapsible (`see D9 (no rationale panel)`).
- **Price vs rank.** Under `src/features/price-vs-rank/`: `UTable` sticky comparison with header-click sort; each sortable header wrapped in `UTooltip` using `columnHelp`. Pool / skip / Value basis controls above the table — no Sort-by strip. Value scoring co-located here. Score cells format from numeric fields (`see` contracts `ModelRow`).
- **Guide data.** Typed catalog modules under `src/features/guide-data/` (`see D6 (typed guide data)`). Port content from [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx), not from a personal skill path (`see D10 (workbook reference)`).
- **i18n / a11y.** English only; basic usable controls (`see` Constraints). No visitor empty/error or load copy for Priority order or guide data (`see D5 (no empty data UX)`, `D6 (typed guide data)`).

### Conventions (Scaffold)

**In short:** Land adapted `smart-home` rules and settings before UI (`see D7 (smart-home conventions)`). Feature folders and strict TS are binding for implementers; exact rule wording is adapted at Scaffold time from the live `smart-home` tree.

### Pages (CI)

**In short:** Deploy is static only (`see D1 (pages deploy)`, `D12 (pages static hosting)`). Configure Vite `base` for the chosen Pages URL shape; include `.nojekyll` in the artifact; do not add history-mode routing or server redirects for v1.

## Open questions

_(none)_
