# Contributing

## Setup

```bash
pnpm install
```

## Day-to-day

- `pnpm dev` — run the SPA locally
- `pnpm check` — Biome lint/format before you push
- `pnpm build` — production build and TypeScript check (`vue-tsc`)

CI uses `pnpm check:ci` (no write) and `pnpm build`.

## Conventions

- App code lives under `src/features/<concern>/` (shell, guide, price-vs-rank, guide-data). Do not add a primary `src/components/`, `src/composables/`, or `src/domain/` tree.
- Package manager is **pnpm**. Lint/format with **Biome** only.
- New `.ts` modules use kebab-case filenames and a file-level `/** … */` responsibility header.
- Do not put API keys, tokens, or other secrets in client code or the Vite bundle.

See `.cursor/rules/` for fuller project conventions.
