import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { showAllWeather, showDefaultWeather } from "../../src/actions/getWeather.ts";
import { BARCELONA, MADRID, currentPayload, makeSettings } from "../helpers/fixtures.ts";
import {
  cleanConfig,
  mockConsoleLog,
  mockFetch,
  restoreAll,
  seedConfig,
} from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("showDefaultWeather", () => {
  test("sin ciudad default avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await showDefaultWeather();
    expect(consoleMock.lines).toEqual(["  No hay ciudad default. Establécela con la opción 6."]);
  });

  test("avisa si la ciudad default no está en la lista", async () => {
    await seedConfig([MADRID], makeSettings({ defaultCityId: 999999 }));
    const consoleMock = mockConsoleLog();
    await showDefaultWeather();
    expect(consoleMock.lines).toEqual([
      "  La ciudad default no está en tu lista. Establécela con la opción 6.",
    ]);
  });

  test("muestra el clima de la ciudad default", async () => {
    await seedConfig([MADRID], makeSettings({ defaultCityId: MADRID.id }));
    const consoleMock = mockConsoleLog();
    const fetchMock = mockFetch((url) =>
      url.includes("latitude=40.4165") ? currentPayload(20.5) : currentPayload(0),
    );
    await showDefaultWeather();
    expect(consoleMock.lines).toEqual(["  Madrid, Comunidad de Madrid, España: 20.5 °C"]);
    expect(fetchMock.calls[0]).toContain("temperature_unit=celsius");
  });

  test("respeta la unidad fahrenheit", async () => {
    await seedConfig([MADRID], makeSettings({ unit: "fahrenheit", defaultCityId: MADRID.id }));
    const consoleMock = mockConsoleLog();
    const fetchMock = mockFetch(() => currentPayload(68));
    await showDefaultWeather();
    expect(consoleMock.lines).toEqual(["  Madrid, Comunidad de Madrid, España: 68 °F"]);
    expect(fetchMock.calls[0]).toContain("temperature_unit=fahrenheit");
  });
});

describe("showAllWeather", () => {
  test("sin ciudades guardadas avisa del error", async () => {
    const consoleMock = mockConsoleLog();
    await showAllWeather();
    expect(consoleMock.lines).toEqual(["  No hay ciudades guardadas. Agrega una con la opción 4."]);
  });

  test("muestra el clima de todas y marca las que fallan", async () => {
    await seedConfig([MADRID, BARCELONA], makeSettings());
    const consoleMock = mockConsoleLog();
    mockFetch((url) =>
      url.includes("latitude=40.4165")
        ? currentPayload(20.5)
        : new Response("boom", { status: 500 }),
    );
    await showAllWeather();
    expect(consoleMock.lines).toEqual([
      "  Madrid, Comunidad de Madrid, España: 20.5 °C",
      "  Barcelona, Cataluña, España: no disponible",
    ]);
  });
});
