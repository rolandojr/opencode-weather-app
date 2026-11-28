# AGENTS.md

Weather CLI app built with Bun + TypeScript + OpenMeteo. UI strings are in **Spanish** — keep user-facing output Spanish.

## Commands

- Install: `bun install`
- Run: `bun run start` (equivalently `bun run src/index.ts`)
- Test: `bun test` (Bun's built-in runner; suite lives in `test/`)
- Typecheck: `bun run typecheck` (runs `bun check`; only check in package.json)
- Build binary: `bun run build` (runs `bun test` first — **build is blocked if any test fails** — then `bun build --compile src/index.ts --outfile weather-cli`)
- No lint config.

## Structure

Entry point: `src/index.ts` (main loop + menu dispatch). Layers (reference doc: `references/file-system.md`):

- `src/actions/` — one module per menu action: `getWeather.ts` (default + all cities), `listCities.ts`, `addCity.ts`, `removeCity.ts`, `setDefaultCity.ts`, `settings.ts` (unit toggle), `getForecast.ts`. Actions are self-contained: load → mutate → save their own data; no shared mutable state.
- `src/presentation/` — console I/O: `menu.ts` (render), `input.ts` (capture/validate), `output.ts` (messages).
- `src/storage/` — persists to `~/.config/weather-cli/`: `citiesStorage.ts` → `cities.json`, `settingsStorage.ts` → `settings.json` (`unit`, `defaultCityId`); `migrate.ts` does a one-time migration from the legacy single `config.json`.
- `src/types/` — shared contracts: `City.ts`, `Weather.ts` (`Unit`, `DailyEntry`, `ForecastResponse`), `Settings.ts`, `MenuOption.ts`.
- `src/api/` — OpenMeteo integration: `geocoding.ts` (city → lat/lon), `weather.ts` (current temp + daily forecast), `client.ts` (shared `fetchJson`).
- `src/utils/` — `colors.ts` (ANSI, honors `NO_COLOR`/`FORCE_COLOR`/TTY), `format.ts` (labels/symbols/date formatting), `constants.ts` (API URLs, config dir, menu strings).
- `test/` — Bun test suite, mirroring the src layout 1:1: `actions/`, `api/`, `presentation/`, `storage/`, `types/`, `utils/` each hold the tests for the same-named `src/` folder, plus `e2e/smoke.test.ts` (spawns the real CLI with piped stdin). `test/helpers/` holds shared fixtures and mocks (`setup.ts` is preloaded via `bunfig.toml`; it points `WEATHER_CLI_CONFIG_DIR` at a temp dir, so tests never touch `~/.config/weather-cli`, and sets `NO_COLOR=1` for plain assertions). `mocks.ts` spies `console.log`/`prompt`/`fetch` via `restoreAll()` in `afterEach`; `fixtures.ts` provides `MADRID`/`BARCELONA`, `makeCity`, `makeSettings`, and API payload builders. Assert exact Spanish UI strings.

## Domain

- OpenMeteo requires a two-step request (example URLs in README.md):
  1. Geocoding: `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json` → get lat/lon
  2. Forecast: `https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current=temperature_2m`
- Features: default city, multiple saved cities, °C/°F toggle, 7-day forecast, interactive numbered menu (mockup in README.md).
- End goal is a compiled executable binary (`bun build --compile`).

## Conventions

- ESM (`"type": "module"`, `verbatimModuleSyntax`, `noUncheckedIndexedAccess` on) — imports need `.ts` extensions when importing other files; type-only imports use `import type`.
- Config dir: `CONFIG_DIR` (in `src/utils/constants.ts`) honors the `WEATHER_CLI_CONFIG_DIR` env var; tests rely on this override for isolation.
- Adding a menu option: extend `MENU_OPTIONS` in `src/types/MenuOption.ts`, add the label in `src/presentation/menu.ts` and a `case` in `src/index.ts` (the switch is exhaustiveness-checked via `never`).
