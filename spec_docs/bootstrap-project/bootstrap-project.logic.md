# AI model guide site — business logic

> Created because: Distinct Guide / Price vs rank / bundled-data rules, Value scoring, and multi-step visitor and maintainer workflows

Rules for **bootstrap-project**. [bootstrap-project.spec.md](./bootstrap-project.spec.md) owns scope, non-goals, glossary, journeys, layout intent, wires, and decisions; cite them in full form (`see D3 (static data)`). Do not restate those Design-owned facts here.

## TL;DR

- Guide always keeps one work type and one task selected, and builds Priority order from static steps (prefer-included may reorder).
- Price vs rank derives Value client-side, dims by pool without hiding, and omits skip rows until shown.
- Broken or empty statically imported data is a critical bug (typecheck/build fail), not visitor empty/error or load UX; maintainers edit typed data modules and verify before merge (`see D6 (typed guide data)`).
- Scaffold adapts `smart-home` rules/settings and uses `src/features/` before guide UI (`see R10 (conventions first)`, `D7 (smart-home conventions)`).
- Bootstrap runs on `bootstrap-project` with a public GitHub remote; `main` stays nearly empty until squash-merge (`see R11 (bootstrap branch)`, `D11 (remote and branch)`).
- Pages deploy is static-only: correct Vite `base`, `.nojekyll`, no history-mode routes (`see R12 (pages static hosting)`, `D12 (pages static hosting)`).

## Rules

### R1 (always selected)

**Lands in:** `src/features/guide/use-guide.ts` › new

- The guide MUST keep exactly one work type and exactly one task selected at all times after the shell mounts with imported guide data.
- Selecting a work type MUST set the task to that type’s first task when the previous task is not in the new type.
- The master collapse control MUST NOT clear the current selection.

### R2 (priority order)

**Lands in:** `src/features/guide/use-guide.ts` › new (same composable as `R1 (always selected)`)

- Priority order MUST be built from the selected task’s ordered option rows in static data (every task MUST have ≥1 option via `NonEmptyArray` — `see R7 (bundled data)`, `D5 (no empty data UX)`, `D6 (typed guide data)`).
- Any escalate-style follow-on from [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx) MUST appear as an ordinary numbered option row. The UI MUST NOT show a separate “Escalate” label (`see` J1 layout in Design, `D10 (workbook reference)`).
- **Best fit first** MUST keep source order. **Prefer included first** MUST list included-pool options before 3rd-party options, preserving relative order within each group.
- Each option row MUST resolve the model id against the model catalog for display fields (name, pool, price label or $/1M, role meta) and MUST show that option’s authored `pros` and `cons` (`see D8 (priority pros cons)`).

### R3 (value score)

**Lands in:** `src/features/price-vs-rank/value-score.ts` › new

- Value MUST equal selected quality ÷ blended list $/1M, with a **$2** minimum on the denominator only.
- Blended list $/1M MUST be `input + output / 3` using the model’s list prices.
- Quality for basis **Intel** / **Coding** / **Arena** MUST use `intelNum` / `codingNum` / `arenaNum` respectively.
- When quality or list input price is missing, Value MUST be null (display as an em dash).
- Changing the Value score basis MUST re-sort the comparison by Value descending and MUST refresh the Value column label to reflect the basis.

### R4 (pool dim)

**Lands in:** `src/features/price-vs-rank/use-price-vs-rank.ts` › new

- Pool filter **All pools** / **Included only** / **3rd-party only** MUST NOT remove rows from the table.
- Non-matching rows MUST stay visible and MUST be marked dimmed (including a leading `·` in the Model cell).

### R5 (skip list)

**Lands in:** `src/features/price-vs-rank/use-price-vs-rank.ts` › new

- When **Show skip list** is off, models with `skip: true` MUST be omitted from the table.
- When on, skip rows MUST appear with the same columns as other rows.
- Default on first visit MUST be skip list off (`see` J1 Price vs rank defaults).

### R6 (header sort)

**Lands in:** `src/features/price-vs-rank/use-price-vs-rank.ts` › new

- Sort MUST change only from comparison column-header clicks. There MUST NOT be a separate Sort-by control strip.
- Clicking the active column MUST toggle ascending / descending. Clicking a new column MUST select that column and apply its default direction (Value and quality scores default descending; name, pool, and price fields default ascending unless Close-out records otherwise).
- The active column MUST show ↑ or ↓ in the header.

### R7 (bundled data)

**Lands in:** `src/features/guide-data/guide-data.ts` › `guideData`; `src/features/guide-data/types.ts` › `NonEmptyArray` / `ModelId`

- Recommendations and comparison rows MUST come only from in-repo **typed TypeScript modules** that are **statically imported** into the Vite bundle (`see D3 (static data)`, `D6 (typed guide data)`). The app MUST NOT fetch, dynamically import, or otherwise load guide data at runtime. v1 MUST NOT use JSON Schema or a runtime `assertGuideInvariants` helper as the completeness gate.
- The shell MUST use the imported catalog, work types, rank order, column help, `copy` blurbs (`effortNote`, `rankSources`), and `updated` stamp directly for Guide and Price vs rank — no loading state for guide data.
- Authored data MUST encode completeness in types: define `models` first as `as const`, derive `ModelId` as `keyof typeof models`, use `NonEmptyArray` for catalogs and every task’s `options`, and export with `satisfies` (literal-inference exception — prefer `: Type` elsewhere; `see D7 (smart-home conventions)`). Missing catalogs, empty Priority order, or bad model refs MUST fail `pnpm check` / `pnpm build` (critical data bugs — `see D5 (no empty data UX)`). The product MUST NOT ship visitor empty Priority order, graceful load-error chrome, or a data-load path that needs empty/error UX.

### R8 (no client secrets)

**Lands in:** `src/` › app bundle

- The client bundle MUST NOT include API keys, tokens, or other secrets.
- v1 MUST NOT call a backend for recommendations or prices.

### R9 (maintainer verify)

**Lands in:** `.cursor/skills/` (or `skills/`) update skill › new; verify via root scripts

- After a skill-guided data edit, maintainers MUST be steered to run `pnpm check` and `pnpm build` before merge (`see G2 (maintain data)`).
- The skill MUST document which static fields to change and that the data `updated` stamp MUST be bumped in the same change.

### R10 (conventions first)

**Lands in:** `.cursor/rules/`, `.vscode/`, `biome.json`, `tsconfig*.json`, `src/features/` › Scaffold

- Scaffold MUST adapt Cursor rules, editor settings, Biome, and TypeScript conventions from `smart-home` **before** building Guide / Price vs rank UI (`see D7 (smart-home conventions)`, `G3 (ship open)`).
- App code MUST live under `src/features/<concern>/` (shell, guide, price-vs-rank, guide-data); MUST NOT introduce a primary `src/components/` / `src/composables/` / `src/domain/` taxonomy.
- New `.ts` modules MUST use kebab-case filenames and a file-level `/** … */` responsibility header.

### R11 (bootstrap branch)

**Lands in:** git remote / branches › process (`see D11 (remote and branch)`)

- A public GitHub `origin` remote MUST exist before Scaffold, guide UI, or Cloud Agent implementation runs.
- Until this feature lands, bootstrap commits MUST go to `bootstrap-project`, not `main`. `main` MUST stay nearly empty (minimal placeholder only).
- Landing on `main` MUST be a squash-merge of `bootstrap-project` after Work split steps 1–4 are done.

### R12 (pages static hosting)

**Lands in:** Vite config + `.github/workflows/` deploy job (`see D12 (pages static hosting)`, `D1 (pages deploy)`)

- The production build MUST set Vite `base` to the live GitHub Pages path (project site `'/<repo>/'`, or `'/'` only for a user/org root site).
- The Pages deploy artifact MUST include `.nojekyll`.
- v1 MUST NOT use history-mode client routes or a `404.html` SPA rewrite; Guide / Price vs rank stay shell `page` state (`see D2 (stack)`).
- v1 MUST NOT rely on custom response headers or server-side redirects on Pages.

## Actors and entry points

| Entry point | User action | System response | Handled by |
| ----------- | ----------- | --------------- | ---------- |
| Public site | Open Pages URL | Mount with statically imported data; show Guide | `src/App.vue` + `src/features/shell/` › boot |
| Guide | Change type / task / prefer toggle | Rebuild Priority order and detail | `src/features/guide/use-guide.ts` |
| Price vs rank | Filter, skip, basis, header sort | Recompute visible/sorted rows | `src/features/price-vs-rank/` (`use-price-vs-rank` / `value-score`) |
| Maintainer skill | Refresh prices / ranks / scores | Edit static modules + stamp | update skill + `src/features/guide-data/` |
| Cloud Agent / implementer | Start bootstrap work | Require `origin` + `bootstrap-project` (`see R11 (bootstrap branch)`) | git / Cursor Cloud Agents |
| GHA on `main` | Squash-merge after feature done | Check then deploy build | `.github/workflows/` |

## Workflows

### Visitor decides and compares

```mermaid
sequenceDiagram
    participant Visitor
    participant Shell as App shell
    participant Data as guideData import
    participant GuideLogic as Guide logic
    participant Rank as Price vs rank logic

    Visitor->>Shell: Open site
    Note over Shell,Data: guideData already in bundle (static import)
    Shell-->>Visitor: Guide (default)
    Visitor->>GuideLogic: Select type/task; prefer toggle
    GuideLogic-->>Visitor: Priority order + effort + skills
    Visitor->>Rank: Switch tab; filter/sort
    Rank-->>Visitor: Sorted comparison table
```

1. Shell mounts with statically imported `guideData` — `src/features/guide-data/guide-data.ts` (types already green in check/build)
2. Default surface is Guide with first work type and its first task — `use-guide`
3. Prefer-included toggle rebuilds Priority order — `use-guide`
4. Price vs rank applies pool dim, skip omit, Value basis, and header sort — `use-price-vs-rank`
5. Visitor leaves with a model / effort or tier choice — journey end state in Design

### Maintainer refreshes numbers

1. Invoke in-repo update skill — skill entry
2. Edit static model fields and bump `updated` — `src/features/guide-data/` modules
3. Run `pnpm check` and `pnpm build` — root scripts
4. Open a PR into `main` (or squash-merge `bootstrap-project` when landing the whole feature) — git / GHA
5. After land on `main`, GHA deploys Pages artifact — workflows

## States and transitions

| From | Event | Guard | To | Side effect |
| ---- | ----- | ---- | -- | ----------- |
| — | app mount | guide data imported; types already green in check/build | ready | Seed Guide defaults from `guideData` |
| ready | select work type | type exists | ready | Reset task if needed |
| ready | toggle prefer included | — | ready | Rebuild Priority order |
| ready | change pool / skip / basis / sort | — | ready | Recompute rank rows |
| ready | switch Guide / Price vs rank | — | ready | Keep shared header stamp |

> Broken catalogs / empty Priority order are not product states. They fail typecheck/build before ship (`see D5 (no empty data UX)`, `D6 (typed guide data)`).

## Conditions and error cases

| Rule | Condition | Behaviour | Handled by | User message |
| ---- | --------- | --------- | ---------- | ------------ |
| R7 (bundled data) | Module missing or types incomplete / bad refs | typecheck or build fails; treat as critical data bug | `src/features/guide-data/` types + `pnpm check` / `pnpm build` | Maintainer-facing tsc/Biome/CI failure only — not visitor empty/error or load UX |
| R7 (bundled data) | Task has zero option rows | fails `NonEmptyArray` / `satisfies` (critical data bug) | `src/features/guide-data/` types | — (must not reach Guide empty Priority order) |
| R3 (value score) | Missing quality or input price | Value null; sort treats as lowest | `value-score` | — |
| R9 (maintainer verify) | Biome or build fails | Block merge readiness | CI / local scripts | Tool output |
| R10 (conventions first) | Guide UI started without adapted rules/settings | Block Scaffold Done when; finish `D7 (smart-home conventions)` adaptations first | Scaffold / plan Close-out | — |
| R11 (bootstrap branch) | No GitHub remote, or bootstrap commits targeting `main` before land | Block Cloud Agent / Scaffold start; create public `origin`, use `bootstrap-project`, keep `main` nearly empty | git / Work split step 0 | — |
| R12 (pages static hosting) | Wrong Vite `base`, missing `.nojekyll`, or history-mode deep routes on Pages | Broken assets / 404 on refresh; block CI Done when until `base` and artifact match `D12` | Vite config + deploy workflow | — |
