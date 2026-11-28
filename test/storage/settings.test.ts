import { beforeEach, describe, expect, test } from "bun:test";
import { loadSettings, saveSettings, SETTINGS_PATH } from "../../src/storage/settingsStorage.ts";
import { MADRID, makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, seedSettings } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});

describe("loadSettings", () => {
  test("devuelve los valores por defecto si no existe el archivo", async () => {
    expect(await loadSettings()).toEqual(makeSettings());
  });

  test("conserva unidad y ciudad default guardadas", async () => {
    await seedSettings(makeSettings({ unit: "fahrenheit", defaultCityId: MADRID.id }));
    expect(await loadSettings()).toEqual({ unit: "fahrenheit", defaultCityId: MADRID.id });
  });

  test("convierte una unidad desconocida a celsius", async () => {
    await Bun.write(SETTINGS_PATH, JSON.stringify({ unit: "kelvin", defaultCityId: null }));
    expect((await loadSettings()).unit).toBe("celsius");
  });

  test("ignora defaultCityId que no sea número", async () => {
    await Bun.write(
      SETTINGS_PATH,
      JSON.stringify({ unit: "celsius", defaultCityId: "5" }),
    );
    expect((await loadSettings()).defaultCityId).toBeNull();
  });

  test("devuelve los valores por defecto con JSON corrupto", async () => {
    await Bun.write(SETTINGS_PATH, "{no es json");
    expect(await loadSettings()).toEqual(makeSettings());
  });
});

describe("saveSettings", () => {
  test("persiste y recarga los ajustes", async () => {
    await saveSettings(makeSettings({ unit: "fahrenheit", defaultCityId: MADRID.id }));
    expect(await loadSettings()).toEqual({ unit: "fahrenheit", defaultCityId: MADRID.id });
  });
});
