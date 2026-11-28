import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { toggleUnit } from "../../src/actions/settings.ts";
import { loadSettings } from "../../src/storage/settingsStorage.ts";
import { makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, mockConsoleLog, restoreAll, seedConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("toggleUnit", () => {
  test("cambia de celsius a fahrenheit y lo persiste", async () => {
    await seedConfig([], makeSettings({ unit: "celsius" }));
    const consoleMock = mockConsoleLog();
    await toggleUnit();
    expect(consoleMock.lines).toEqual(["  Unidad de temperatura: °F"]);
    expect((await loadSettings()).unit).toBe("fahrenheit");
  });

  test("cambia de fahrenheit de vuelta a celsius", async () => {
    await seedConfig([], makeSettings({ unit: "fahrenheit" }));
    const consoleMock = mockConsoleLog();
    await toggleUnit();
    expect(consoleMock.lines).toEqual(["  Unidad de temperatura: °C"]);
    expect((await loadSettings()).unit).toBe("celsius");
  });

  test("conserva la ciudad default al cambiar la unidad", async () => {
    await seedConfig([], makeSettings({ unit: "celsius", defaultCityId: 7 }));
    mockConsoleLog();
    await toggleUnit();
    expect(await loadSettings()).toEqual({ unit: "fahrenheit", defaultCityId: 7 });
  });
});
