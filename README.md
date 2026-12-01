# AI model guide

Public static site that helps people pick a Cursor AI model, tier, and effort. Built with Vue, Vite, and Nuxt UI; recommendations come from typed in-repo data (Guide and Price vs rank land after Scaffold).

## Requirements

- Node.js 22+
- [pnpm](https://pnpm.io/) 11+

## Local development

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (default `http://localhost:5173/ai-model-guide/`).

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
