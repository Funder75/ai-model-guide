# AI model guide site — contracts

> Created because: Typed static model, work-type, and score shapes with completeness enforced by TypeScript (not a runtime assert or JSON Schema)

Types, API contracts, state ownership, and storage for **bootstrap-project**. [bootstrap-project.spec.md](./bootstrap-project.spec.md) owns scope, journeys, layout intent, wires, and decisions; cite them in full form (`see D3 (static data)`, `D6 (typed guide data)`). Do not restate those Design-owned facts here. UI landing notes are folded in Design Technical notes — not this file.

Read **Stack notes for spec docs** in `spec_docs/README.md` before filling this file.

## TL;DR

- All recommendations and comparison fields live in typed TypeScript modules under `src/features/guide-data/`, statically imported into the Vite bundle; no backend API, no JSON Schema, and no runtime data fetch/load in v1 (`see D6 (typed guide data)`, `D7 (smart-home conventions)`).
- Completeness that TypeScript can express (non-empty catalogs / Priority order via `NonEmptyArray`, `ModelId` as keyof the catalog, `satisfies` on the catalog export) fails `pnpm check` / `pnpm build` — not visitor empty/error or load UX (`see D5 (no empty data UX)`). Prefer explicit `: Type` elsewhere. Value-level checks (non-empty strings, numeric ranges, uniqueness, date format) are out of scope for v1; optional unit tests later if needed.
- Session UI state (page, selection, filters, sort) is client-only and not persisted; co-located in feature folders (`decide`, `price-vs-rank`, `shell`).

## Summary of changes

| Layer | Change | Lands in | Persisted? |
| ----- | ------ | -------- | ---------- |
| types | Guide catalog, work types, options; `NonEmptyArray` | `src/features/guide-data/types.ts` | no (source in git) |
| data | Authoritative `guideData` export (`as const` + `satisfies`) | `src/features/guide-data/guide-data.ts` | no (source in git) |
| decide | Selection + Priority order (one composable) | `src/features/decide/use-decide.ts` | no |
| price-vs-rank | Value score + filter/sort state | `src/features/price-vs-rank/` | no |
| shell | Page chrome / help | `src/features/shell/` | no |

## Types and fields

### `GuideData`

**Lands in:** `src/features/guide-data/types.ts` — new; authoritative values in `src/features/guide-data/guide-data.ts`

Root static payload the site statically imports (`see D3 (static data)`, `D6 (typed guide data)`). Shape is cleaned from [`workbook-reference.canvas.tsx`](./workbook-reference.canvas.tsx) for the public Cursor guide (no Canvas host APIs; no `assumptions` / `reasoning` / `skillGuide` — `see D9 (no rationale panel)`, `D10 (workbook reference)`).

**Authoring order:** define `models` first as `as const`, derive `ModelId = keyof typeof models`, then type `rankOrder`, option `model`, and the rest of `guideData` against that union. Export with `satisfies` so typecheck/build fails on incomplete or bad refs (allowed `satisfies` exception for literal inference — `see D6 (typed guide data)`, `D7 (smart-home conventions)`).

**Validation column:** type-enforced only (`NonEmptyArray`, unions, `ModelId` refs). Do not treat cells as runtime or string/number value rules. Authoring conventions (e.g. `updated` as `YYYY-MM-DD`) stay prose for maintainers; value checks are out of scope for v1.

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `updated` | `string` | yes | — (author as `YYYY-MM-DD`) | maintainer |
| `models` | `Record<ModelId, ModelRow>` | yes | identity is the map key | maintainer |
| `rankOrder` | `NonEmptyArray<ModelId>` | yes | ≥1; each id is a `ModelId` | maintainer |
| `workTypes` | `NonEmptyArray<WorkType>` | yes | ≥1 | maintainer |
| `columnHelp` | `NonEmptyArray<ColumnHelp>` | yes | ≥1 | maintainer |
| `copy` | `GuideCopy` | yes | — | maintainer |

```ts
/** At least one element — empty catalogs / Priority order fail at typecheck. */
export type NonEmptyArray<T> = [T, ...T[]];

/**
 * ModelId is NOT `string`. In guide-data.ts, after the catalog:
 *   const models = { … } as const;
 *   export type ModelId = keyof typeof models;
 */

export type PoolId = "incl" | "other";
export type ValueBasis = "intel" | "coding" | "arena";
export type PageId = "decide" | "rank";
export type PriorityAction = "Pin" | "Auto";

/**
 * Site-level prose blurbs (not model-keyed). Replaces workbook one-offs like
 * `neonCostFootnote` / `rankSources` with placement-named fields.
 */
export interface GuideCopy {
  /** Under Decide “Effort for this work type” — cross-model effort / measured-cost caveats. */
  effortNote: string;
  /** Under Price vs rank table — data provenance (“Sources: …”). */
  rankSources: string;
}

export interface GuideData {
  updated: string;
  models: Record<ModelId, ModelRow>;
  rankOrder: NonEmptyArray<ModelId>;
  workTypes: NonEmptyArray<WorkType>;
  columnHelp: NonEmptyArray<ColumnHelp>;
  copy: GuideCopy;
}
```

### `GuideCopy`

**Lands in:** `src/features/guide-data/types.ts` — new (with `GuideData`)

Maintainer-authored site blurbs shared across pages. Keep these as prose: they are editorial caveats and provenance, not sortable fields. Do **not** name fields after a single model (workbook `neonCostFootnote` was a porting smell — the text covers Neon’s AA ladder *and* other models’ effort caps).

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `effortNote` | `string` | yes | — | maintainer |
| `rankSources` | `string` | yes | — | maintainer |

### `ModelRow`

**Lands in:** `src/features/guide-data/types.ts` — new

One model in the catalog. **Store sortable numerics** (`intelNum`, `codingNum`, `arenaNum`, `taskCostNum`, list `input` / `output`). Format AA Intel / Coding / Arena / $/task **display cells** in a small helper (do not duplicate parallel display strings that can drift). Keep `priceLabel` only when list $/1M does not apply (e.g. `incl. pool`). **Identity is the `models` map key** — rows do not carry a separate authoritative `id` (`see D6 (typed guide data)`). Callers that need an id pair it from `Object.entries(models)`.

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `name` | `string` | yes | — | maintainer |
| `pool` | `PoolId` | yes | `incl` \| `other` | maintainer |
| `input` | `number \| null` | yes | — | maintainer |
| `output` | `number \| null` | yes | — | maintainer |
| `priceLabel` | `string` | no | — (e.g. `incl. pool`) | maintainer |
| `hasEffort` | `boolean` | yes | — | maintainer |
| `maxEffort` | `string` | no | — (e.g. `high`) | maintainer |
| `skip` | `boolean` | yes | — | maintainer |
| `valueRole` | `string` | yes | — | maintainer |
| `intelNum` | `number \| null` | yes | — | maintainer |
| `codingNum` | `number \| null` | yes | — | maintainer |
| `arenaNum` | `number \| null` | yes | — | maintainer |
| `taskCostNum` | `number \| null` | yes | — | maintainer |
| `note` | `string` | no | — | maintainer |

> **Agent — Preserve:** Do not treat stored `valueScore` on a row as authoritative. Value is always derived via `getValueScore` (`see R3 (value score)`). Do not reintroduce workbook parallel score strings (`aaIntel`, `codingAgent`, `arenaText`, `aaTaskCost`) on the row.

### `WorkType` / `Task` / `PriorityOption`

**Lands in:** `src/features/guide-data/types.ts` — new

Decide tree. Workbook snapshot `steps` plus any escalate follow-on become a flat `options` list; each option authors `pros` and `cons` (`see R2 (priority order)`, `D8 (priority pros cons)`, `D10 (workbook reference)`).

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `WorkType.id` | `string` | yes | — | maintainer |
| `WorkType.label` | `string` | yes | — | maintainer |
| `WorkType.skillsNote` | `string` | no | — | maintainer |
| `WorkType.effort` | `NonEmptyArray<EffortRow>` | yes | ≥1 | maintainer |
| `WorkType.tasks` | `NonEmptyArray<Task>` | yes | ≥1 | maintainer |
| `Task.id` | `string` | yes | — | maintainer |
| `Task.title` | `string` | yes | — | maintainer |
| `Task.note` | `string` | no | — | maintainer |
| `Task.options` | `NonEmptyArray<PriorityOption>` | yes | ≥1 (empty fails typecheck — critical data bug, not empty UI) | maintainer |
| `Task.skills` | `SkillSuggestion[]` | yes | — (may be empty) | maintainer |
| `PriorityOption.model` | `ModelId` | yes | catalog key (`keyof typeof models`) | maintainer |
| `PriorityOption.effort` | `string \| null` | yes | — (null when no effort control) | maintainer |
| `PriorityOption.action` | `PriorityAction` | yes | `Pin` \| `Auto` | maintainer |
| `PriorityOption.suffix` | `string` | no | — | maintainer |
| `PriorityOption.pros` | `string` | yes | — | maintainer |
| `PriorityOption.cons` | `string` | yes | — | maintainer |

```ts
export interface EffortRow {
  level: string;
  when: string;
}

export interface SkillSuggestion {
  name: string;
  source: string;
  status: "ready" | "install";
  command?: string;
  why: string;
}

export interface PriorityOption {
  model: ModelId;
  effort: string | null;
  action: PriorityAction;
  suffix?: string;
  pros: string;
  cons: string;
}

export interface Task {
  id: string;
  title: string;
  note?: string;
  options: NonEmptyArray<PriorityOption>;
  skills: SkillSuggestion[];
}

export interface WorkType {
  id: string;
  label: string;
  skillsNote?: string;
  effort: NonEmptyArray<EffortRow>;
  tasks: NonEmptyArray<Task>;
}
```

### `ColumnHelp`

**Lands in:** `src/features/guide-data/types.ts` — new

Header tooltip copy for Price vs rank (`see` J1).

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `key` | `string` | yes | — (column id) | maintainer |
| `title` | `string` | yes | — | maintainer |
| `body` | `string` | yes | — | maintainer |

## Commands

| Name | Lands in | Validates | Mutates |
| ---- | -------- | --------- | ------- |
| `buildPriorityOrder` | `src/features/decide/use-decide.ts` (pure helper in-file or exported) | R2 (priority order) | none |
| `getValueScore` | `src/features/price-vs-rank/value-score.ts` | R3 (value score) | none |
| `formatScoreCell` | `src/features/guide-data/format-score.ts` | ModelRow nums → display | none |
| `selectWorkType` | `src/features/decide/use-decide.ts` | R1 (always selected) | selection state |
| `setPreferIncluded` | `src/features/decide/use-decide.ts` | R2 (priority order) | prefer flag |
| `setPoolFilter` | `src/features/price-vs-rank/use-price-vs-rank.ts` | R4 (pool dim) | filter state |
| `setShowSkip` | `src/features/price-vs-rank/use-price-vs-rank.ts` | R5 (skip list) | skip flag |
| `setValueBasis` | `src/features/price-vs-rank/use-price-vs-rank.ts` | R3 (value score) | basis + sort |
| `toggleHeaderSort` | `src/features/price-vs-rank/use-price-vs-rank.ts` | R6 (header sort) | sort key/dir |

> Completeness of bundled guide data is not a command. It is enforced by types in `src/features/guide-data/guide-data.ts` and fails in `pnpm check` / `pnpm build` (`see D6 (typed guide data)`, `R7 (bundled data)`). There is no `assertGuideInvariants` module in v1.

### `getValueScore`

**Payload** (binding):

| Field | Type | Required | Validation | Source |
| ----- | ---- | -------- | ---------- | ------ |
| `model` | `ModelRow` | yes | — | catalog |
| `basis` | `ValueBasis` | yes | enum | UI |

**Side effects:** none. Returns `number | null` per `R3 (value score)`.

### `formatScoreCell`

**Payload** (binding): a `number | null` (and optional style for `$` / em dash).

**Side effects:** none. Returns the table display string for AA Intel, Coding, Arena, or $/task from the stored numeric — never a separately authored parallel string on `ModelRow`.

## External contracts

### Static guide module

- **Kind:** storage (git-tracked TypeScript module) · **Lands in:** `src/features/guide-data/guide-data.ts` › `guideData`
- **Request:** static `import` into the app — Vite bundles the data at build time; no fetch, no dynamic import, no async load
- **Response:** `GuideData` (synchronous module value)
- **Boundary validation:** TypeScript only — `as const` catalog, `ModelId` as `keyof typeof models`, `NonEmptyArray` for catalogs and every task’s `options`, `satisfies GuideData` (or equivalent) on the export. No JSON Schema, no runtime assert helper, and no string/number value rules in v1 (`see D6 (typed guide data)`). Verify path: `pnpm check` and `pnpm build`. Value-level checks (non-empty strings, ranges, uniqueness) may be added later as unit tests if needed.
- **Errors:** typecheck or build failure with maintainer-facing diagnostics (`see R7 (bundled data)`, `D5 (no empty data UX)`). Empty Priority order and broken refs are critical data bugs — not visitor empty/error or load chrome. No Result/Ok union and no loading state in v1.

### GitHub Pages artifact

- **Kind:** storage / hosting · **Lands in:** `.github/workflows/` deploy job
- **Request:** production Vite build output on merge to `main`, built with Vite `base` matching the live Pages URL shape, including `.nojekyll` (`see D12 (pages static hosting)`)
- **Response:** public static site URL (project site `https://<owner>.github.io/<repo>/` or user/org root — whichever the repo uses)
- **Boundary validation:** CI `pnpm check:ci` (or equivalent) and `pnpm build` before upload; artifact non-empty and contains `.nojekyll` (`see D1 (pages deploy)`, `D12 (pages static hosting)`)
- **Errors:** failed check, wrong `base`, or empty artifact fails the workflow; no client fallback and no SPA history-route rewrite in v1

## State ownership and lifecycle

| State | Owner | Load | Refresh | Invalidate | Persisted? |
| ----- | ----- | ---- | ------- | ---------- | ---------- |
| `GuideData` | `src/features/guide-data/` › `guideData` | static import (bundled) | rebuild / full page reload of new artifact | — | no (bundled) |
| `page` | `src/features/shell/` | default `decide` | tab control | — | no |
| work type / task / prefer | `src/features/decide/use-decide.ts` | first type/task; prefer off | user controls | work-type change resets task | no |
| pool / skip / basis / sort | `src/features/price-vs-rank/use-price-vs-rank.ts` | all · skip off · intel · Value ↓ | user controls | basis change forces Value ↓ | no |
| master collapsed | Decide layout | expanded | collapse control | — | no |
| help slideover open | `src/features/shell/` | closed | `?` control | — | no |

## Persistence changes

Omit. v1 has no database or browser persistence for guide preferences (`see` Non-goals in Design). Source of truth is git-tracked typed TypeScript modules under `src/features/guide-data/` edited by maintainers and statically imported into the build (`see D6 (typed guide data)`).
