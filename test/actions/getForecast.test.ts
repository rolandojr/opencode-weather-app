import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { showWeeklyForecast } from "../../src/actions/getForecast.ts";
import { BARCELONA, dailyPayload, makeSettings } from "../helpers/fixtures.ts";
import {
  cleanConfig,
  mockConsoleLog,
  mockFetch,
  mockPrompt,
  restoreAll,
  seedConfig,
} from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("showWeeklyForecast", () => {
  test("sin ciudades guardadas avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await showWeeklyForecast();
    expect(consoleMock.lines).toEqual(["  No hay ciudades guardadas. Agrega una con la opción 4."]);
  });

  test("un número no válido no consulta la API", async () => {
    await seedConfig([BARCELONA], makeSettings());
    mockPrompt(["abc"]);
    const consoleMock = mockConsoleLog();
    const fetchMock = mockFetch(() => dailyPayload([]));
    await showWeeklyForecast();
    expect(consoleMock.lines.at(-1)).toBe("  Número no válido.");
    expect(fetchMock.calls).toEqual([]);
  });

  test("avisa si la API no devuelve datos", async () => {
    await seedConfig([BARCELONA], makeSettings());
    mockPrompt(["1"]);
    const consoleMock = mockConsoleLog();
    mockFetch(() => dailyPayload([]));
    await showWeeklyForecast();
    expect(consoleMock.lines.at(-1)).toBe("  La API no devolvió datos para el pronóstico.");
  });

  test("muestra el pronóstico de la ciudad elegida", async () => {
    await seedConfig([BARCELONA], makeSettings());
    mockPrompt(["1"]);
    const consoleMock = mockConsoleLog();
    mockFetch(() =>
      dailyPayload([
        { date: "2026-11-28", max: 20, min: 10 },
        { date: "2026-11-29", max: 21, min: 11 },
      ]),
    );
    await showWeeklyForecast();
    expect(consoleMock.lines).toHaveLength(4);
    expect(consoleMock.lines[0]).toBe("  1. Barcelona, Cataluña, España");
    expect(consoleMock.lines[1]).toBe("  Barcelona, Cataluña, España");
    expect(consoleMock.lines[2]).toMatch(/: 20°C \/ 10°C$/);
    expect(consoleMock.lines[3]).toMatch(/: 21°C \/ 11°C$/);
  });
});
