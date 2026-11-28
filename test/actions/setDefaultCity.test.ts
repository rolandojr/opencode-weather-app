import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { setDefaultCity } from "../../src/actions/setDefaultCity.ts";
import { loadSettings } from "../../src/storage/settingsStorage.ts";
import { BARCELONA, MADRID, makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, mockConsoleLog, mockPrompt, restoreAll, seedConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("setDefaultCity", () => {
  test("sin ciudades guardadas avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await setDefaultCity();
    expect(consoleMock.lines).toEqual(["  No hay ciudades guardadas. Agrega una con la opción 4."]);
  });

  test("un número no válido no cambia los ajustes", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings());
    mockPrompt(["0"]);
    const consoleMock = mockConsoleLog();
    await setDefaultCity();
    expect(consoleMock.lines.at(-1)).toBe("  Número no válido.");
    expect((await loadSettings()).defaultCityId).toBeNull();
  });

  test("establece y persiste la ciudad default", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings({ defaultCityId: MADRID.id }));
    mockPrompt(["2"]);
    const consoleMock = mockConsoleLog();
    await setDefaultCity();
    expect(consoleMock.lines.at(-1)).toBe("  Ciudad default: Barcelona, Cataluña, España");
    expect(await loadSettings()).toEqual({ unit: "celsius", defaultCityId: BARCELONA.id });
  });
});
