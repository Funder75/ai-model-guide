---
name: update-guide-data
description: >-
  Refresh AI model guide prices, ranks, scores, and the updated stamp in
  src/features/guide-data/. Use when maintainers change model numbers or
  catalog fields before merge.
---

# Update guide data

Steer safe refreshes of the statically imported guide catalog. Edit TypeScript modules only — do not fetch live prices, invent a parallel schema, or publish this skill to the Cursor Marketplace.

## When to use

A maintainer (or agent) is changing model prices, quality ranks/scores, skip/pool flags, or related catalog fields under `src/features/guide-data/`.

## What to edit

Authoritative values live in `src/features/guide-data/guide-data.ts` (`guideData`). Types are in `src/features/guide-data/types.ts`.

### Always bump with number changes

| Field | Where | Notes |
| ----- | ----- | ----- |
| `updated` | `guideData.updated` | Author as `YYYY-MM-DD`. **Must change in the same edit** as any price / rank / score refresh. |

### Model row fields (`models` → `ModelRow`)

Identity is the map key (no separate `id` on the row). Typical refresh targets:

| Field | Meaning |
| ----- | ------- |
| `input` / `output` | List $/1M (null when not applicable) |
| `priceLabel` | Optional label when list $/1M does not apply (e.g. `incl. pool`) |
| `intelNum` / `codingNum` / `arenaNum` | Stored quality numerics for AA Intel / Coding / Arena |
| `taskCostNum` | Stored $/task numeric |
| `pool` | `incl` \| `other` |
| `skip` | Skip-list flag for Price vs rank |
| `hasEffort` / `maxEffort` | Effort capability |
| `valueRole` / `note` / `name` | Display / role prose |

Do **not** store derived `valueScore` on a row — Value is computed at runtime (`getValueScore`). Do not reintroduce parallel display strings that can drift from the numerics.

### Other catalog fields (when the refresh needs them)

| Field | Where |
| ----- | ----- |
| `rankOrder` | Display / compare order of model ids |
| `workTypes` / task `options` | Priority order rows (model refs, effort, pros/cons) |
| `columnHelp` | Price vs rank header tooltips |
| `copy.effortNote` / `copy.rankSources` | Site blurbs |

Keep `ModelId` refs valid against `models` keys. Empty task `options` or bad ids must fail typecheck — do not ship visitor empty/error chrome.

## Required verify before merge

After every data edit (including the `updated` bump):

```bash
pnpm check
pnpm build
```

Both must pass. Incomplete catalogs, bad `ModelId` refs, or empty Priority order fail typecheck/build (`R9 (maintainer verify)`). CI also runs `pnpm check:ci` and `pnpm build` on PRs into `main`.

## Out of scope

- Marketplace publish of this skill
- Live Cursor billing sync or runtime fetch of prices
- Guide / Price vs rank UI redesign
- Squash-merge process onto `main` (separate land step)
