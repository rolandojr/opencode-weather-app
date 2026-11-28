import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { listCities } from "../../src/actions/listCities.ts";
import { BARCELONA, MADRID, makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, mockConsoleLog, restoreAll, seedConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("listCities", () => {
  test("sin ciudades guardadas avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await listCities();
    expect(consoleMock.lines).toEqual(["  No hay ciudades guardadas. Agrega una con la opción 4."]);
  });

  test("lista las ciudades numeradas y marca la default", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings({ defaultCityId: MADRID.id }));
    const consoleMock = mockConsoleLog();
    await listCities();
    expect(consoleMock.lines).toEqual([
      "  1. Madrid, Comunidad de Madrid, España (default)",
      "  2. Barcelona, Cataluña, España",
    ]);
  });
});
