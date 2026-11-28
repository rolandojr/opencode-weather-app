import { beforeEach, describe, expect, test } from "bun:test";
import { migrateLegacyConfig } from "../../src/storage/migrate.ts";
import { loadCities, CITIES_PATH } from "../../src/storage/citiesStorage.ts";
import { loadSettings, SETTINGS_PATH } from "../../src/storage/settingsStorage.ts";
import { BARCELONA, MADRID, makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, LEGACY_PATH, seedConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});

describe("migrateLegacyConfig", () => {
  test("divide el legacy config en cities.json y settings.json y lo borra", async () => {
    await Bun.write(
      LEGACY_PATH,
      JSON.stringify({ cities: [MADRID], unit: "fahrenheit", defaultCityId: MADRID.id }),
    );
    await migrateLegacyConfig();
    expect(await loadCities()).toEqual([MADRID]);
    expect(await loadSettings()).toEqual({ unit: "fahrenheit", defaultCityId: MADRID.id });
    expect(await Bun.file(LEGACY_PATH).exists()).toBe(false);
  });

  test("no sobrescribe cities.json ni settings.json ya existentes", async () => {
    await seedConfig([BARCELONA], makeSettings({ defaultCityId: BARCELONA.id }));
    await Bun.write(
      LEGACY_PATH,
      JSON.stringify({ cities: [MADRID], unit: "fahrenheit", defaultCityId: MADRID.id }),
    );
    await migrateLegacyConfig();
    expect(await loadCities()).toEqual([BARCELONA]);
    expect(await loadSettings()).toEqual({ unit: "celsius", defaultCityId: BARCELONA.id });
    expect(await Bun.file(LEGACY_PATH).exists()).toBe(false);
  });

  test("un legacy sin datos genera valores por defecto", async () => {
    await Bun.write(LEGACY_PATH, JSON.stringify({}));
    await migrateLegacyConfig();
    expect(await loadCities()).toEqual([]);
    expect(await loadSettings()).toEqual(makeSettings());
  });

  test("sin legacy config no crea archivos nuevos", async () => {
    await migrateLegacyConfig();
    expect(await Bun.file(CITIES_PATH).exists()).toBe(false);
    expect(await Bun.file(SETTINGS_PATH).exists()).toBe(false);
  });

  test("un legacy corrupto se deja intacto y no crea archivos", async () => {
    await Bun.write(LEGACY_PATH, "no es json");
    await migrateLegacyConfig();
    expect(await Bun.file(LEGACY_PATH).exists()).toBe(true);
    expect(await Bun.file(CITIES_PATH).exists()).toBe(false);
  });
});
