# AGENTS.md

Weather CLI app built with Bun + TypeScript + OpenMeteo. Currently a scaffold (`index.ts` is still the `bun init` hello-world). README and intended UI strings are in **Spanish** — keep user-facing output Spanish.

## Commands

- Install: `bun install`
- Run: `bun run index.ts`
- Typecheck: `bun run typecheck` (runs `bun check`; only check in package.json)
- No tests, no lint config.

## Domain

- OpenMeteo requires a two-step request (example URLs in README.md):
  1. Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json` → get lat/lon
  2. Forecast: `https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current=temperature_2m`
- Features: default city, multiple saved cities, unit settings (°C), interactive numbered menu (mockup in README.md).
- End goal is a compiled executable binary (`bun build --compile`).

## Conventions

- ESM (`"type": "module"`, `verbatimModuleSyntax`, `noUncheckedIndexedAccess` on) — imports need `.ts` extensions when importing other files.
