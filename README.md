# AI model guide

Public static site that helps people pick a Cursor AI model, tier, and effort. Built with Vue, Vite, and Nuxt UI. Recommendations and comparison rows come only from typed modules under `src/features/guide-data/` that Vite bundles at build time — no fetch, secrets, or runtime data load.

**Live site:** [https://funder75.github.io/ai-model-guide/](https://funder75.github.io/ai-model-guide/)

## Requirements

- Node.js 22+
- [pnpm](https://pnpm.io/) 11+

## Local development

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (default `http://localhost:5173/ai-model-guide/`).

## Visitor behaviour

- **Guide** — Always one work type and one task selected. **Priority order** is a numbered list of options with pros/cons for that task. **Prefer included first** lists included-pool options before 3rd-party while keeping relative order within each group. Effort and suggested skills follow the selected work type and task.
- **Price vs rank** — Full-width comparison table. Pool filter dims non-matching rows (leading `·`) instead of hiding them. Skip-list models are omitted until **Show skip list** is on. Value = selected quality ÷ blended list $/1M with a $2 denominator floor; changing Value basis resorts by Value descending. Sort only from column-header clicks (↑/↓ on the active column); header tooltips explain each column.
- Shell tabs switch Guide ↔ Price vs rank in memory (no router). Header **theme** switch toggles light and dark (persisted via VueUse). **GitHub** opens the public repo. Help (header icon) opens a page-specific slideover. The **Updated** stamp comes from `guideData.updated`.

Maintainers edit `src/features/guide-data/guide-data.ts` and run `pnpm check` / `pnpm build` — incomplete catalogs or bad model ids fail typecheck/build before merge. For guided refreshes of prices, ranks, scores, and the `updated` stamp, use the in-repo Cursor skill [`.cursor/skills/update-guide-data/`](./.cursor/skills/update-guide-data/SKILL.md).

## CI and GitHub Pages

On pull requests and pushes to `main`, GitHub Actions runs `pnpm check:ci` and `pnpm build` (see [`.github/workflows/ci-pages.yml`](./.github/workflows/ci-pages.yml)). Pushes to `main` also upload the production `dist/` artifact (including `.nojekyll` from `public/`) and deploy via GitHub Pages from Actions to [https://funder75.github.io/ai-model-guide/](https://funder75.github.io/ai-model-guide/).

Vite `base` is `/ai-model-guide/` for that project Pages URL. Guide ↔ Price vs rank is shell page state only (no history-mode router).

## Scripts

| Command | Purpose |
| ------- | ------- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Vite dev server |
| `pnpm check` | Biome lint/format (writes fixes) |
| `pnpm check:ci` | Biome check without write (CI) |
| `pnpm build` | Production build + `vue-tsc` |
| `pnpm preview` | Serve the production build locally |

Production assets assume GitHub Pages project path `base` `/ai-model-guide/`.

## License

MIT — see [LICENSE](./LICENSE).
