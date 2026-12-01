# AI model guide site — implementation plan

Phases for [bootstrap-project.spec.md](./bootstrap-project.spec.md).

**Status values:** `Not started` · `Started` · `Reviewing` · `Awaiting sign-off` · `Done` · `Deferred` · `Blocked`

## Pre-flight

| Item | Kind | Answer | Asked from |
| ---- | ---- | ------ | ---------- |
| Public GitHub `origin` + `bootstrap-project` / nearly empty `main` | consent | Done — `origin` is `https://github.com/Funder75/ai-model-guide.git`; work is on `bootstrap-project`; `main` is nearly empty (`D11 (remote and branch)`) | global |
| Add Vue, Vite, and Nuxt UI packages | dependency | Accepted — `D2 (stack)` | 1 |
| Vite `base` for GitHub Pages | config | `/ai-model-guide/` — project Pages URL for this repo (`D12 (pages static hosting)`) | 3 |
| SPDX license for root `LICENSE` | consent | MIT | 1 |

## Progress overview

| Phase | Status | Name | Tier | Close | Depends on | Combinable with |
| ----- | ---- | ------ | ---- | ----- | ---------- | --------------- |
| **1** | Done | Scaffold app | High | automated | — | — |
| **2** | Done | Guide UI and data | High | automated | 1 | — |
| **3** | Done | CI and Pages | Medium | automated | 2 | 4 |
| **4** | Done | Update skill | Low | automated | 2 | 3 |
| **5** | Not started | Land on main | Low | human | 3, 4 | — |

```mermaid
flowchart LR
  P1[1 Scaffold app] --> P2[2 Guide UI and data]
  P2 --> P3[3 CI and Pages]
  P2 --> P4[4 Update skill]
  P3 -.->|combinable| P4
  P3 --> P5[5 Land on main]
  P4 --> P5
```

## Prerequisites

- [x] Public GitHub `origin` exists (Cloud Agents / implement need it — `R11 (bootstrap branch)`, `D11 (remote and branch)`).
- [x] Bootstrap work is on `bootstrap-project`; `main` stays nearly empty until phase 5.
- [x] Pre-flight SPDX license Answer filled (MIT).

## Phase 1 — Scaffold app

**Tracker phase:** n/a

**Goal:** A runnable Vue + Vite + Nuxt UI app boots on the existing `src/features/` skeleton and adapted `smart-home` conventions.

**Covers:** `G3 (ship open)`, `R8 (no client secrets)`, `R10 (conventions first)`, `D2 (stack)`, `D7 (smart-home conventions)`

**Read first:**

- [bootstrap-project.spec.md › Technical notes › Conventions (Scaffold)](./bootstrap-project.spec.md#conventions-scaffold)
- [bootstrap-project.spec.md › Technical notes › UI](./bootstrap-project.spec.md#ui) (shell landings only)
- [bootstrap-project.logic.md › R10 (conventions first)](./bootstrap-project.logic.md#r10-conventions-first)
- [bootstrap-project.logic.md › R8 (no client secrets)](./bootstrap-project.logic.md#r8-no-client-secrets)

**Tier:** High — first Vue + Vite + Nuxt UI app in this repo (no in-repo pattern to copy).

**Close:** automated

**Not in this phase:** Guide / Price vs rank product UI; guide-data catalog content; GHA workflows; update skill; squash-merge to `main`.

**Deliverables:**

- `package.json` — extend: Vue, Vite, Nuxt UI, and scripts `dev` / `build` / `preview` (keep `check` / `check:ci`).
- `vite.config.ts` — new, because: Vite entry for the static SPA (`D2 (stack)`); set `base` to Pre-flight value.
- `index.html`, `src/main.ts`, `src/App.vue` — new, because: thin app shell entry (`D7 (smart-home conventions)` root stays thin).
- `src/features/shell/` — extend: minimal chrome placeholder (title + page stub) so the app mounts.
- `.cursor/rules/`, `.vscode/`, `biome.json`, `tsconfig.json`, `.cursor/mcp.json` — extend only if Scaffold gaps remain vs `D7 (smart-home conventions)` (do not re-vendor blindly).
- `README.md` — new, because: Documenting changes / OSS baseline (`G3 (ship open)`).
- `LICENSE` — new, because: OSS baseline; SPDX from Pre-flight.
- `CONTRIBUTING.md` — new, because: Documenting changes Other markdown.

**Approach** (advisory):

1. Confirm Pre-flight SPDX Answer is filled; write `LICENSE` to match.
2. Add Vue + Vite + Nuxt UI deps and wire `vite.config.ts` with `base` from Pre-flight (do not add `vue-router`).
3. Create thin `index.html` → `src/main.ts` → `src/App.vue`; mount a shell stub under `src/features/shell/`.
4. Close any remaining `D7 (smart-home conventions)` gaps only (rules / VS Code / Biome / TS). Leave feature folders as the primary layout.
5. Write root `README.md` and `CONTRIBUTING.md` for local `pnpm install` / `pnpm dev` / `pnpm check` / `pnpm build`.
6. Run Medium verify; confirm the client bundle has no secrets (`R8 (no client secrets)`).

### Acceptance scenarios

- [x] **A1.1 — App boots locally**
  - Journey: —
  - Check: agent
  - Given deps and Vite entry are in place
  - When the implementer runs `pnpm dev` and opens the app
  - Then the shell stub mounts without a router or backend

- [x] **A1.2 — Feature-folder layout holds**
  - Journey: —
  - Check: automated
  - Given Scaffold deliverables land
  - When `pnpm check` and `pnpm build` run
  - Then app code stays under `src/features/<concern>/` with no primary `src/components/` / `composables/` / `domain/` tree (`R10 (conventions first)`)

- [x] **A1.3 — No client secrets**
  - Journey: —
  - Check: agent
  - Given the production build output
  - When the implementer scans the client bundle / env usage
  - Then no API keys, tokens, or secrets are included (`R8 (no client secrets)`)

### Done when

- [x] `pnpm check` and `pnpm build` pass (Medium verify — Project conventions)
- [x] Project docs / code docs updated per Documenting changes (`README.md`, `CONTRIBUTING.md`, `LICENSE`, module headers on new `.ts` files)

### Gates

| Check | Owner | Evidence |
| ----- | ----- | -------- |
| `pnpm check` + `pnpm build` | automated | Close-out command result |
| A1.1 | agent | Close-out note + local URL or screenshot ref |
| A1.2 | automated | Close-out command result + tree paths |
| A1.3 | agent | Close-out note + scanned artifact paths |

**Ask-before:** —

### Close-out

- Verified: `pnpm check` exit 0 (Biome, 12 files). `pnpm build` exit 0 (`vite build` → `dist/index.html`, `dist/assets/index-*.js|css`, `Toast-*.js`; then `vue-tsc --noEmit`). **A1.1:** `pnpm dev --host 127.0.0.1 --port 5173` → `http://127.0.0.1:5173/ai-model-guide/`; curl HTML 200 with Vite client + `#app`; fetched `/src/features/shell/ShellStub.vue` render includes title “AI model guide” and “Shell stub” (no browser tool in this session — HTML/module curl only). No `vue-router`. **A1.2:** `src/` thin (`main.ts`, `App.vue`, `main.css`, `env.d.ts`); features under `src/features/{shell,guide,guide-data,price-vs-rank}/`; no `src/components|composables|domain`. **A1.3:** no `.env*`; no `import.meta.env` / `VITE_` / `process.env` in `src/` or `vite.config.ts`; credential-pattern scan of `dist/` → 0 hits (Nuxt UI i18n “Hide password”/“Show password” strings only). Failure modes checked: wrong Pages `base` (would 404 assets — verified Vite prints `/ai-model-guide/`); layer-tree layout (asserted absent); secrets via env/bundle scan.
- Deviations: Nuxt UI Vite `ui({ router: false })` so `vue-router` is not installed (matches `D2`/`D12`). Added `pnpm-workspace.yaml` with `allowBuilds.vue-demi: true` so pnpm 11 script runs do not fail on ignored transitive `vue-demi` postinstall. `build` runs `vite build && vue-tsc --noEmit` (typecheck after Vite writes Nuxt UI declaration files).
- Follow-ups: Phase 2 Guide / Price vs rank UI + guide-data. Optional: browser screenshot of shell stub for richer A1.1 evidence.
- Blocked: —
- Ran while awaiting: —

## Phase 2 — Guide UI and data

**Tracker phase:** n/a

**Goal:** Guide and Price vs rank work from complete statically imported typed data; bad catalogs fail typecheck/build.

**Covers:** `G1 (public guide)`, `R1 (always selected)`, `R2 (priority order)`, `R3 (value score)`, `R4 (pool dim)`, `R5 (skip list)`, `R6 (header sort)`, `R7 (bundled data)`, `R8 (no client secrets)`, `D3 (static data)`, `D5 (no empty data UX)`, `D6 (typed guide data)`, `D8 (priority pros cons)`, `D9 (no rationale panel)`, `D10 (workbook reference)`

**Read first:**

- [bootstrap-project.spec.md › Technical notes › UI](./bootstrap-project.spec.md#ui)
- [bootstrap-project.wire.html](./bootstrap-project.wire.html) and [bootstrap-project.price-vs-rank.wire.html](./bootstrap-project.price-vs-rank.wire.html) (advisory layout)
- [workbook-reference.canvas.tsx](./workbook-reference.canvas.tsx) (port source — `D10 (workbook reference)`)
- [bootstrap-project.contracts.md › GuideData](./bootstrap-project.contracts.md#guidedata)
- [bootstrap-project.contracts.md › ModelRow](./bootstrap-project.contracts.md#modelrow)
- [bootstrap-project.contracts.md › WorkType / Task / PriorityOption](./bootstrap-project.contracts.md#worktype--task--priorityoption)
- [bootstrap-project.contracts.md › Commands](./bootstrap-project.contracts.md#commands)
- [bootstrap-project.contracts.md › State ownership and lifecycle](./bootstrap-project.contracts.md#state-ownership-and-lifecycle)
- [bootstrap-project.logic.md › R1 (always selected)](./bootstrap-project.logic.md#r1-always-selected)
- [bootstrap-project.logic.md › R2 (priority order)](./bootstrap-project.logic.md#r2-priority-order)
- [bootstrap-project.logic.md › R3 (value score)](./bootstrap-project.logic.md#r3-value-score)
- [bootstrap-project.logic.md › R4 (pool dim)](./bootstrap-project.logic.md#r4-pool-dim)
- [bootstrap-project.logic.md › R5 (skip list)](./bootstrap-project.logic.md#r5-skip-list)
- [bootstrap-project.logic.md › R6 (header sort)](./bootstrap-project.logic.md#r6-header-sort)
- [bootstrap-project.logic.md › R7 (bundled data)](./bootstrap-project.logic.md#r7-bundled-data)

**Tier:** High — typed catalog contract other surfaces rely on, plus multi-rule Guide / Price vs rank behaviour.

**Close:** automated

**Not in this phase:** GHA workflows; Pages deploy; update skill; squash-merge to `main`; rationale / `assumptions` / `skillGuide` port (`D9 (no rationale panel)`).

**Deliverables:**

- `src/features/guide-data/types.ts` — new, because: shared `NonEmptyArray` / `GuideData` / row types (`D6 (typed guide data)`).
- `src/features/guide-data/guide-data.ts` — new, because: authoritative `guideData` export (`as const` + `satisfies`).
- `src/features/guide-data/format-score.ts` — new, because: numeric → display helper reused by Price vs rank (and any Guide price label formatting).
- `src/features/guide/use-guide.ts` — new, because: selection + Priority order ownership (`R1 (always selected)`, `R2 (priority order)`).
- `src/features/guide/` Vue SFCs — new, because: master–detail Guide surface (wires + Technical notes › UI).
- `src/features/price-vs-rank/value-score.ts` — new, because: pure Value derivation (`R3 (value score)`).
- `src/features/price-vs-rank/use-price-vs-rank.ts` — new, because: filter / skip / basis / sort state (`R4 (pool dim)`, `R5 (skip list)`, `R6 (header sort)`).
- `src/features/price-vs-rank/` Vue SFCs — new, because: full-width comparison (`UTable` + tooltips).
- `src/features/shell/` — extend: header chrome (tabs, `updated`, help `USlideover`) per Technical notes › UI.
- `README.md` — extend: how Guide / Price vs rank behave for visitors (Documenting changes — behaviour change).

**Approach** (advisory):

1. Port catalog content from `workbook-reference.canvas.tsx` into `guide-data` types + `guideData` (`models` first, then `ModelId`, then trees). Drop `assumptions` / `reasoning` / `skillGuide`. Flatten escalate follow-ons into ordinary `options` with authored `pros` / `cons`.
2. Implement `formatScoreCell` and `getValueScore` as pure helpers; do not store authoritative `valueScore` on rows.
3. Implement `use-guide` (always one type/task; prefer-included reorder) and Guide SFCs to match the Guide wire.
4. Implement `use-price-vs-rank` (pool dim, skip omit, basis → Value ↓, header-click sort) and Price vs rank SFCs to match that wire.
5. Wire shell page state (`guide` | `rank`) with no `vue-router`.
6. Confirm a deliberately empty `options` tuple or bad `ModelId` fails `pnpm check` / `pnpm build` (do not ship visitor empty/error chrome).

### Sub-tasks

| Sub-task | Deliverable | Done when | Status |
| -------- | ----------- | --------- | ------ |
| 2a | `src/features/guide-data/` types + `guideData` port | `pnpm check` types-green on catalog | Done |
| 2b | Guide composable + SFCs | J1 Guide controls work in `pnpm dev` | Done |
| 2c | Price vs rank helpers + SFCs | J1 rank controls work in `pnpm dev` | Done |
| 2d | Shell chrome + README behaviour note | Header tabs / help / stamp wired | Done |

### Acceptance scenarios

- [x] **A2.1 — Guide selection and Priority order**
  - Journey: J1 — Visitor picks a model, steps 2–3
  - Check: agent
  - Given the app is on Guide with imported `guideData`
  - When the visitor selects a work type and task (and optionally Prefer included first)
  - Then Priority order, effort, and suggested skills match Design / wire behaviour (`R1 (always selected)`, `R2 (priority order)`)

- [x] **A2.2 — Price vs rank compare**
  - Journey: J1 — Visitor picks a model, step 4
  - Check: agent
  - Given the visitor switches to Price vs rank
  - When they change pool, skip, Value basis, or header sort
  - Then rows follow `R3 (value score)`, `R4 (pool dim)`, `R5 (skip list)`, and `R6 (header sort)` (dim not hide; skip omitted by default; basis resorts Value ↓)

- [x] **A2.3 — Help slideover, no rationale panel**
  - Journey: J1 — Visitor picks a model, step 3 (help / layout)
  - Check: agent
  - Given Guide or Price vs rank is open
  - When the visitor opens `?` help
  - Then a slideover explains the page and no “Why these model choices” panel is present (`D9 (no rationale panel)`)

- [x] **A2.4 — Broken catalog fails verify**
  - Journey: —
  - Check: automated
  - Given a temporary bad ref or empty task `options` in guide-data
  - When `pnpm check` or `pnpm build` runs
  - Then verify fails (critical data bug — `R7 (bundled data)`, `D5 (no empty data UX)`); revert the bad edit before Done

- [x] **A2.5 — Static import only**
  - Journey: —
  - Check: agent
  - Given Guide and Price vs rank are wired
  - When the implementer inspects data access
  - Then recommendations come only from static imports — no fetch / dynamic import / load UX (`R7 (bundled data)`, `D3 (static data)`)

### Done when

- [x] `pnpm check` and `pnpm build` pass (High verify — Project conventions)
- [x] Project docs / code docs updated per Documenting changes (README behaviour note; module headers on new `.ts` files)

### Gates

| Check | Owner | Evidence |
| ----- | ----- | -------- |
| `pnpm check` + `pnpm build` | automated | Close-out command result |
| A2.1–A2.3 | agent | Close-out notes + screenshot or path refs |
| A2.4 | automated | Close-out red-then-green verify excerpt (bad edit reverted) |
| A2.5 | agent | Close-out note + import paths |

**Ask-before:** —

### Close-out

- Verified: `pnpm check` exit 0; `pnpm build` exit 0 (`vite build` + `vue-tsc --noEmit`). **A2.1:** `pnpm dev` → `http://127.0.0.1:5173/ai-model-guide/` HTTP 200; Vite module curl of `GuidePage.vue` shows Work type / Prefer included / Priority order / Effort / Suggested skills; logic evidence `/opt/cursor/artifacts/a2-logic-evidence.txt` — coding/feature options flatten escalate to 3 rows (Composer → Hydrogen → Neon) with pros/cons; draft-spec prefer-included reorders `neon > grok > neon` → `grok > neon > neon`; UI module excerpt `/opt/cursor/artifacts/a2-ui-module-evidence.txt`. **A2.2:** same logic file — Hydrogen Value(intel)=13.5, Neon=7.5, Auto=null; skip off hides 5 skip models (8/13 visible); Value↓ order matches R3; pool dim flag for Neon under incl filter; `PriceVsRankPage` wires pool/skip/basis/`toggleHeaderSort`/`UTable`/`UTooltip`. **A2.3:** `AppShell` `USlideover` help copy present; no `assumptions`/`reasoning`/`skillGuide` on `guideData`; no “Why these model choices” string in `src/features`. **A2.4:** temporary `model: "not-a-real-model"` → `pnpm build` exit 2 with `TS2322` not assignable to `ModelId`; reverted; green build exit 0 — excerpt `/opt/cursor/artifacts/a2-4-red-green.txt`. **A2.5:** no `fetch(`/`import(`/axios/XHR in features; all consumers static-import `guide-data` — `/opt/cursor/artifacts/a2-static-import-evidence.txt`. Failure modes checked: bad ModelId fails verify; no rationale panel; static import only; empty/error chrome not shipped. Headless Chrome screenshots unavailable in this VM (GPU/Vulkan trap); evidence is curl + Node strip-types + typecheck.
- Deviations: Guide master uses expand/collapse buttons rather than `UCollapsible` (same behaviour as wire). Price vs rank sorting is owned by `use-price-vs-rank` with header buttons calling `toggleHeaderSort` (UTable displays pre-sorted rows; no separate Sort-by strip). Authored `pros`/`cons` generated from workbook roles/escalate reasons during port (workbook lacked those fields). Added missing `auto` to `rankOrder` so Auto appears in Price vs rank (workbook omitted it). Biome renames `*Props` interfaces that are not Vue props → used `PriorityOrderRow`.
- Follow-ups: Phase 3 CI/Pages. Optional: browser screenshot once GPU-capable runner available.
- Blocked: —
- Ran while awaiting: —

## Phase 3 — CI and Pages

**Tracker phase:** n/a

**Goal:** GitHub Actions runs Biome and build on PR/`main`, and the deploy artifact is Pages-ready (correct `base`, `.nojekyll`).

**Covers:** `G3 (ship open)`, `R12 (pages static hosting)`, `D1 (pages deploy)`, `D4 (pages access)`, `D12 (pages static hosting)`

**Read first:**

- [bootstrap-project.spec.md › Technical notes › Pages (CI)](./bootstrap-project.spec.md#pages-ci)
- [bootstrap-project.logic.md › R12 (pages static hosting)](./bootstrap-project.logic.md#r12-pages-static-hosting)
- [bootstrap-project.contracts.md › GitHub Pages artifact](./bootstrap-project.contracts.md#github-pages-artifact)

**Tier:** Medium — first GHA + Pages artifact wiring in this repo; shape is specified in `D12 (pages static hosting)`.

**Close:** automated

**Not in this phase:** Squash-merge to `main` or live Pages cutover (phase 5); update skill; Guide UI changes.

**Deliverables:**

- `.github/workflows/` — new, because: CI check on PR/`main` and deploy-on-`main` jobs do not exist yet (`D1 (pages deploy)`).
- `vite.config.ts` — extend: confirm `base` matches Pre-flight Pages path.
- Build or workflow step that ensures `.nojekyll` is in the uploaded artifact.
- `README.md` — extend: CI / Pages notes (Documenting changes).

**Approach** (advisory):

1. Add a workflow that runs `pnpm check:ci` and `pnpm build` on pull requests and pushes to `main`.
2. Add a deploy job on `main` that uploads the production build with `.nojekyll` via the default Pages-from-Actions path (`D4 (pages access)`).
3. Keep shell `page` state only — no history-mode routes or `404.html` SPA rewrite (`R12 (pages static hosting)`).
4. Document in README that live Pages is verified after phase 5 land.

### Acceptance scenarios

- [x] **A3.1 — CI checks on main path**
  - Journey: J2 — Maintainer refreshes numbers, step 3
  - Check: automated
  - Given workflow files are present
  - When the implementer validates workflow steps against repo scripts
  - Then PR/`main` paths run Biome (`check:ci`) and build before merge readiness (`G3 (ship open)`)

- [x] **A3.2 — Pages artifact shape**
  - Journey: —
  - Check: automated
  - Given a local or CI production build
  - When the deploy artifact is inspected
  - Then it includes `.nojekyll` and asset URLs assume Pre-flight `base` (`R12 (pages static hosting)`)

- [x] **A3.3 — No history-mode deep routes**
  - Journey: —
  - Check: agent
  - Given the shipped app entry
  - When routes / router usage are inspected
  - Then Guide / Price vs rank remain shell `page` state only (`D2 (stack)`, `D12 (pages static hosting)`)

### Done when

- [x] `pnpm check` and `pnpm build` pass (Medium verify — Project conventions)
- [x] Workflow YAML references `pnpm check:ci` and `pnpm build`; artifact step includes `.nojekyll`
- [x] Project docs updated per Documenting changes (README CI / Pages notes)

### Gates

| Check | Owner | Evidence |
| ----- | ----- | -------- |
| `pnpm check` + `pnpm build` | automated | Close-out command result |
| A3.1–A3.2 | automated | Close-out paths + workflow / artifact refs |
| A3.3 | agent | Close-out note + entry paths |

**Ask-before:** —

### Close-out

- Verified: `pnpm check` exit 0; `pnpm build` exit 0 (`vite build` + `vue-tsc --noEmit`). **A3.1:** `.github/workflows/ci-pages.yml` — `on.pull_request` + `on.push` to `main`; check job runs `pnpm check:ci` then `pnpm build`; deploy job only on push to `main` after check (`upload-pages-artifact` path `dist` → `deploy-pages`). Evidence `/opt/cursor/artifacts/a3-a4-evidence.txt`. **A3.2:** `public/.nojekyll` copied into `dist/.nojekyll` by Vite; `dist/index.html` asset URLs use `/ai-model-guide/…`; `vite.config.ts` `base: "/ai-model-guide/"`. Failure modes checked: wrong base (assets would not be under `/ai-model-guide/`); missing `.nojekyll` (present in artifact). **A3.3:** no `vue-router` / `createWebHistory` / `createRouter` / `404.html` under `src/` or `package.json`; shell `page` is `ref<PageId>("guide")` in `src/features/shell/AppShell.vue` (Guide | rank tabs only).
- Deviations: Single combined workflow `ci-pages.yml` (check on PR/`main`, deploy on `main`) instead of separate CI and deploy workflow files. `.nojekyll` via Vite `public/` rather than a post-build shell step.
- Follow-ups: Phase 5 squash-merge + live Pages cutover / README public URL. Phase 4 update skill (same unit).
- Blocked: —
- Ran while awaiting: —

## Phase 4 — Update skill

**Tracker phase:** n/a

**Goal:** An in-repo Cursor skill steers safe refreshes of prices, ranks, scores, and the `updated` stamp.

**Covers:** `G2 (maintain data)`, `R9 (maintainer verify)`

**Read first:**

- [bootstrap-project.logic.md › R9 (maintainer verify)](./bootstrap-project.logic.md#r9-maintainer-verify)
- [bootstrap-project.contracts.md › GuideData](./bootstrap-project.contracts.md#guidedata)
- [bootstrap-project.contracts.md › ModelRow](./bootstrap-project.contracts.md#modelrow)
- [bootstrap-project.logic.md › Maintainer refreshes numbers](./bootstrap-project.logic.md#maintainer-refreshes-numbers)

**Tier:** Low — skill documents decided fields; `pnpm check` / `pnpm build` catch bad edits.

**Close:** automated

**Not in this phase:** Marketplace publish; live Cursor billing sync; Guide UI redesign; squash-merge to `main`.

**Deliverables:**

- `.cursor/skills/` (or `skills/`) update-skill folder — new, because: maintainer refresh path does not exist yet (`G2 (maintain data)`).
- `CONTRIBUTING.md` or `README.md` — extend: point maintainers at the skill + verify commands (Documenting changes).

**Approach** (advisory):

1. Add an in-repo skill that names which `guide-data` fields to edit (prices, ranks, scores, `updated`) and requires bumping `updated` in the same change.
2. Steer maintainers to run `pnpm check` and `pnpm build` before merge (`R9 (maintainer verify)`).
3. Do not publish to the Cursor Marketplace (Non-goals).

### Acceptance scenarios

- [x] **A4.1 — Skill steers data refresh**
  - Journey: J2 — Maintainer refreshes numbers, steps 1–2
  - Check: agent
  - Given the skill file is present
  - When a maintainer follows it for a price / rank / score edit
  - Then it names the static fields, requires an `updated` bump, and steers `pnpm check` + `pnpm build` (`R9 (maintainer verify)`)

### Done when

- [x] `pnpm check` passes (Low verify — Project conventions); `pnpm build` still passes after skill docs land
- [x] Project docs updated per Documenting changes (README or CONTRIBUTING pointer to the skill)

### Gates

| Check | Owner | Evidence |
| ----- | ----- | -------- |
| `pnpm check` (+ `pnpm build` if touched) | automated | Close-out command result |
| A4.1 | agent | Close-out note + skill path |

**Ask-before:** —

### Close-out

- Verified: `pnpm check` exit 0; `pnpm build` exit 0 after skill + docs land. **A4.1:** skill at `.cursor/skills/update-guide-data/SKILL.md` names price fields (`input`/`output`/`priceLabel`), ranks/scores (`intelNum`/`codingNum`/`arenaNum`/`taskCostNum`), requires `guideData.updated` bump in the same change, and steers `pnpm check` + `pnpm build` before merge; explicitly no Marketplace publish. README + CONTRIBUTING point at the skill. Failure mode checked: skill omitting `updated` bump — skill table marks bump as required with prices/ranks/scores. Evidence `/opt/cursor/artifacts/a3-a4-evidence.txt`.
- Deviations: Skill folder named `update-guide-data` (clearer than literal `update-skill`) under preferred `.cursor/skills/`.
- Follow-ups: Phase 5 land on main (human squash-merge) — not started in this unit.
- Blocked: —
- Ran while awaiting: —

## Phase 5 — Land on main

**Tracker phase:** n/a

**Goal:** Squash-merge `bootstrap-project` into `main` so CI/Pages on `main` serve the finished site.

**Covers:** `G3 (ship open)`, `R11 (bootstrap branch)`, `D11 (remote and branch)`, `D1 (pages deploy)`

**Read first:**

- [bootstrap-project.logic.md › R11 (bootstrap branch)](./bootstrap-project.logic.md#r11-bootstrap-branch)
- [bootstrap-project.spec.md › D11 (remote and branch)](./bootstrap-project.spec.md#d11-remote-and-branch)
- [bootstrap-project.contracts.md › GitHub Pages artifact](./bootstrap-project.contracts.md#github-pages-artifact)

**Tier:** Low — process land; complexity is sign-off, not design.

**Close:** human

**Not in this phase:** Further product features; marketplace skill publish; changing `base` away from Pre-flight without a Design update.

**Deliverables:**

- GitHub `main` — extend: squash-merge of finished `bootstrap-project` (`D11 (remote and branch)`).
- GitHub Pages settings — extend: enable/verify Pages from Actions on `main` if not already set.
- `README.md` — extend: public site URL once live (Documenting changes).

**Approach** (advisory):

1. Confirm phases 1–4 are `Done`.
2. Squash-merge `bootstrap-project` into `main` (no merge-commit land).
3. Confirm GHA check + deploy on `main` succeed; artifact serves at the project Pages URL.
4. Record the public URL in README.

### Acceptance scenarios

- [ ] **A5.1 — Main deploys the site**
  - Journey: J2 — Maintainer refreshes numbers, step 4
  - Check: human
  - Given phases 1–4 are Done and the squash-merge landed
  - When GHA runs on `main`
  - Then check + deploy succeed and Pages serves the production artifact (`D1 (pages deploy)`)

- [ ] **A5.2 — Visitor opens the public Guide**
  - Journey: J1 — Visitor picks a model, step 1
  - Check: human
  - Given Pages is live
  - When a visitor opens the public site URL
  - Then Guide loads from static files at the configured `base` (`G1 (public guide)`, `R12 (pages static hosting)`)

### Done when

- [ ] Squash-merge completed; `main` GHA check + deploy green
- [ ] Person accepts live Pages Guide load (A5.1–A5.2)
- [ ] README lists the public URL (Documenting changes)

### Gates

| Check | Owner | Evidence |
| ----- | ----- | -------- |
| A5.1–A5.2 | human | Unchecked until person accept |
| README public URL | agent | Close-out note + README path |

**Ask-before:** Explicit OK to squash-merge `bootstrap-project` into `main` and enable/verify Pages.

### Close-out

- Verified:
- Deviations:
- Follow-ups:
- Blocked:
- Ran while awaiting: —
