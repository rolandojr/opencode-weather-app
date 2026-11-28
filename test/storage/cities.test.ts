import { beforeEach, describe, expect, test } from "bun:test";
import { loadCities, saveCities, CITIES_PATH } from "../../src/storage/citiesStorage.ts";
import { BARCELONA, MADRID } from "../helpers/fixtures.ts";
import { cleanConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});

describe("loadCities", () => {
  test("devuelve [] si no existe el archivo", async () => {
    expect(await loadCities()).toEqual([]);
  });

  test("devuelve [] con JSON corrupto", async () => {
    await Bun.write(CITIES_PATH, "{no es json");
    expect(await loadCities()).toEqual([]);
  });

  test("devuelve [] si el contenido no es un array", async () => {
    await Bun.write(CITIES_PATH, JSON.stringify({ cities: [MADRID] }));
    expect(await loadCities()).toEqual([]);
  });
});

describe("saveCities", () => {
  test("persiste las ciudades y se pueden recargar", async () => {
    await saveCities([MADRID, BARCELONA]);
    expect(await loadCities()).toEqual([MADRID, BARCELONA]);
  });

  test("escribe el archivo con formato indentado", async () => {
    await saveCities([MADRID]);
    expect(await Bun.file(CITIES_PATH).text()).toBe(JSON.stringify([MADRID], null, 2));
  });

  test("crea el directorio de configuración si no existe", async () => {
    await saveCities([]);
    expect(await Bun.file(CITIES_PATH).exists()).toBe(true);
  });
});
