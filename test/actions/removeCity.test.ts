import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { removeCity } from "../../src/actions/removeCity.ts";
import { loadCities } from "../../src/storage/citiesStorage.ts";
import { loadSettings } from "../../src/storage/settingsStorage.ts";
import { BARCELONA, MADRID, makeSettings } from "../helpers/fixtures.ts";
import {
  cleanConfig,
  mockConsoleLog,
  mockPrompt,
  restoreAll,
  seedConfig,
} from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("removeCity", () => {
  test("sin ciudades guardadas avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await removeCity();
    expect(consoleMock.lines).toEqual(["  No hay ciudades guardadas."]);
  });

  test("un número no válido no elimina nada", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings());
    mockPrompt(["abc"]);
    const consoleMock = mockConsoleLog();
    await removeCity();
    expect(consoleMock.lines.at(-1)).toBe("  Número no válido.");
    expect(await loadCities()).toEqual([MADRID, BARCELONA]);
  });

  test("elimina la ciudad elegida y la persiste", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings({ defaultCityId: BARCELONA.id }));
    mockPrompt(["1"]);
    const consoleMock = mockConsoleLog();
    await removeCity();
    expect(consoleMock.lines.at(-1)).toBe("  Eliminada: Madrid, Comunidad de Madrid, España");
    expect(await loadCities()).toEqual([BARCELONA]);
    expect((await loadSettings()).defaultCityId).toBe(BARCELONA.id);
  });

  test("eliminar la ciudad default limpia defaultCityId", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings({ defaultCityId: MADRID.id }));
    mockPrompt(["1"]);
    mockConsoleLog();
    await removeCity();
    expect(await loadCities()).toEqual([BARCELONA]);
    expect((await loadSettings()).defaultCityId).toBeNull();
  });
});
