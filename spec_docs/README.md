# Spec docs

Planning documents for this repo. One folder per feature spec. The spec workflow skill reads **Project conventions** below when it needs a project fact. It does not use the rest of this file as its process.

A repo may have more than one `spec_docs` tree (repo root and package trees). Home for a new folder is author-chosen at create — not inferred from Touched paths. Folder identity is the full repo-relative path under that tree. Slug uniqueness is per tree (active + that tree’s `archive/`); the same slug in another tree is fine.

| Path | Role |
| ---- | ---- |
| `<slug>/` | Active spec or epic. Start at `<slug>.spec.md`, or at `<slug>.epic.md` for an epic |
| `<slug>/<slug>.spec.md` | Stakeholder Design overview (scope, journeys / behaviour lists, Kind; epic link when a child). Lean new emits omit Progress, Depth, Present?, and Doc index. Linear FKs (`work_item`, URLs) live in YAML frontmatter |
| `<slug>/<slug>.gate.md` | Folder gate after the first Progress write: Kind, epic when applicable, `Progress` (canonical; drives `/spec next`), Present? (`yes` / `folded → …` / `not needed` / `pending` for logic, contracts, UI), and `## Flow` (stakeholder glance; checkmarks mirror Progress only). Emit state lives on the gate. Created at Tech promote or when the gate first appears for a lean packet. No phase status. Design stays free of Progress, Depth, Present?, Flow, and Doc index. Older gates may still carry Depth (dual-read when Present? is absent) |

| `<slug>/<slug>.epic.md` | Epic overview. Kind is epic. No Progress line, no Depth line, and no Present? table. Suggested specs are numbered sections (`S1 (short name)`), each with its own Depends on. Tasks have no folder |
| `<slug>/<slug>.logic.md` | Rules, workflows, state transitions (when needed) |
| `<slug>/<slug>.contracts.md` | Types, API contracts, state ownership, storage (when needed) |
| `<slug>/<slug>.ui.md` | Optional tech-only UI sibling (components, binding interactions/states, i18n, a11y). Fold into Technical notes by default; emit only when the promote emit bar is met |
| `<slug>/<slug>.plan.md` | Phases and the only phase status. Always emitted; for a lean packet, written in the same create session as a thin 1-phase plan |
| `<slug>/<slug>.wire.html` | Optional Chalk wireframe (advisory). Offered once at create for UI-primary features. Styles via pinned chalk-css CDN |
| `<slug>/<slug>.data.md` | Legacy data doc (same as contracts) after a hand rename of bare `data.md` |
| `archive/<slug>/` | Finished specs |

## How to use

When this file and the **spec** skill disagree on process, the skill wins.

Paths below are relative to **this** `spec_docs` tree. When only this tree exists, that is the usual root layout. When several trees exist, cite folders by their full repo-relative path.

For new work, sibling emit state is **Present?** on `<slug>.gate.md` (with Progress): `yes`, `folded → …`, `not needed`, or `pending` for logic, contracts, and UI. Lean Design omits Progress, Depth, Present?, and Doc index. Promote records Present? after author approval; a lean packet records folded / not needed when the gate first appears. Do not pick lite / standard / full as the sibling contract for new folders. Older folders may still carry Depth; stages dual-read it when Present? is absent.

`Kind` in `<slug>.spec.md` is `feature` (default) or `bugfix` (also copied onto the gate after first Progress write). Say `create … as bugfix` to set Kind without a recommend ask. Bugfix design uses behaviour lists and Root cause instead of User journeys and Work split.

Invoke the **spec** skill with `/spec`. Do not edit the skill to record progress.

## Reading these docs

| Marker | Meaning |
| ------ | ------- |
| `[SUGGESTION: …]` | A draft. It is not accepted until the marker is removed |
| `> **Open:** Q1 (name)` | Points at an open question in that spec's `<slug>.spec.md` |
| `(advisory)` | A hint. The implementer may deviate, and records the deviation in the phase **Close-out** |

Binding: goals, rules, deliverables, acceptance scenarios, Done when, Close, Gates, and field tables. Approach, sketches, diagrams, and optional Chalk wireframe HTML are advisory.

IDs use a short name, for example `G1 (writing style)`: **G** goal, **R** rule, **D** decision, **Q** open question, **S** suggested spec, **A2.1** acceptance scenario, **C1 / W1 / O1** audit findings. Search `G1 (` to find citations (a plain `G1` also hits `G10`).

## Project conventions

### Work items

This repo has no work-item system. Specs come from chat or free text. If a future id scheme appears, keep title, description, and acceptance criteria, and map each criterion to a goal **Source** line (for example `WI AC2`).

### Verify tiers

| Tier | Verify |
| ---- | ------ |
| Low | `pnpm check` (Biome) |
| Medium | `pnpm check` + `pnpm build` |
| High | `pnpm check` + `pnpm build` (+ tests later if added) |

Run from the repo root after `pnpm install`.

### Complexity hotspots

### Project structure & TypeScript

Conventions are adapted from `smart-home` (root `.cursor/rules/`, `.vscode/`, Biome, strict TS) into this single-package Vue + Vite + Nuxt UI site. Core tooling is already in-repo (`.cursor/rules/`, `.vscode/`, `biome.json`, `tsconfig.json`, pnpm + feature folder skeleton). Remaining Scaffold work is the Vite + Nuxt UI app. Treat the following as binding (`see` bootstrap-project `D7 (smart-home conventions)`):

- **Feature folders:** Organize under `src/features/<concern>/` (advisory: `shell`, `decide`, `price-vs-rank`, `guide-data`). Co-locate SFCs, composables, and pure helpers for one concern. Do not use a primary `src/components/` / `src/composables/` / `src/domain/` taxonomy.
- **Shallow depth:** Normally no more than two levels inside a feature. Prefer many small focused files over large multipurpose files.
- **TS modules:** Kebab-case `.ts` filenames. Every new `.ts` file starts with a file-level `/** … */` responsibility header (what it owns / must not do). Prefer functions over classes. Prefer `: Type` annotations; use `satisfies` only when literal inference is required (guide catalog).
- **Strict TS:** `strict`, `verbatimModuleSyntax`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`; `import type` for type-only imports; no implicit `any`; avoid `as` / `!` unless truly safe.
- **Vue:** `<script setup lang="ts">` only; typed `defineProps` / `defineEmits`; composables return explicitly typed objects; no Pinia unless asked.
- **Lint/format:** Biome only (no ESLint/Prettier). Double-quote JS/TS style aligned with `smart-home`.
- **Styling:** Nuxt UI + Tailwind semantic tokens; minimal class lists; no speculative custom CSS (`html-css-minimal-styling` rule once adapted).
- **Do not copy from `smart-home` into this site:** HA / Digital Alchemy / monorepo `pnpm --filter`, Portainer secrets layout, deprecated `hass-ui` Lit rules, Zod-at-every-boundary, or `Result`/`Ok` as the v1 error style.

### Stack notes for spec docs

The skill reads this when filling `<slug>.contracts.md` and `<slug>.ui.md`.

- **UI library:** Nuxt UI on Vue + Vite (not full Nuxt). Look up props via Nuxt UI MCP / [ui.nuxt.com](https://ui.nuxt.com/docs).
- **Data access:** Client-side static data under `src/features/guide-data/` (workbook model tables / recommendations in-repo). No backend API in v1 unless scope says otherwise.
- **Validation:** TypeScript types on static modules (`as const` + `satisfies` on guide catalog, `NonEmptyArray`, `ModelId` as keyof catalog); no Zod, no JSON Schema, no runtime assert helper for guide data in v1
- **Errors:** Thrown `Error` caught at the app shell (no Result/Ok union in v1)
- **i18n:** none

### SCM (bootstrap)

Until `bootstrap-project` squash-merges into `main` (`see` bootstrap-project `D11 (remote and branch)`):

- Public GitHub `origin` is required before Cloud Agents / implementation.
- Work on branch `bootstrap-project`; keep `main` nearly empty (minimal placeholder only).
- Land the finished feature with a squash-merge into `main`.

### Documenting changes

- **Policy:** always when behaviour changes
- **Project docs:** README.md
- **Code docs:** file-level module headers on new `.ts` files; TSDoc on non-obvious exports when helpful
- **Other markdown:** CONTRIBUTING (+ LICENSE / SECURITY as needed); no separate changelog unless added later

### Other commands

| Task | Command | Notes |
| ---- | ------- | ----- |
| Dev server | `pnpm dev` | Vite + Nuxt UI app locally |
| Production build | `pnpm build` | Static/output check before merge |
| Preview build | `pnpm preview` | Serve production build locally |
| Biome fix | `pnpm check` | `biome check --write .` (CI uses `pnpm check:ci` / no write) |
