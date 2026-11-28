import { afterEach, describe, expect, test } from "bun:test";
import {
  fail,
  ok,
  printCities,
  printDailyForecast,
  printUnavailable,
  printWeather,
} from "../../src/presentation/output.ts";
import { mockConsoleLog, restoreAll } from "../helpers/mocks.ts";
import { BARCELONA, MADRID } from "../helpers/fixtures.ts";

afterEach(restoreAll);

describe("ok / fail", () => {
  test("ok imprime el mensaje con sangría", () => {
    const consoleMock = mockConsoleLog();
    ok("Guardada");
    expect(consoleMock.lines).toEqual(["  Guardada"]);
  });

  test("fail imprime el mensaje con sangría", () => {
    const consoleMock = mockConsoleLog();
    fail("Ciudad no encontrada.");
    expect(consoleMock.lines).toEqual(["  Ciudad no encontrada."]);
  });
});

describe("printCities", () => {
  test("numera las ciudades y marca la default", () => {
    const consoleMock = mockConsoleLog();
    printCities([MADRID, BARCELONA], MADRID.id);
    expect(consoleMock.lines).toEqual([
      "  1. Madrid, Comunidad de Madrid, España (default)",
      "  2. Barcelona, Cataluña, España",
    ]);
  });

  test("sin default no añade marca", () => {
    const consoleMock = mockConsoleLog();
    printCities([MADRID], null);
    expect(consoleMock.lines).toEqual(["  1. Madrid, Comunidad de Madrid, España"]);
  });
});

describe("printWeather", () => {
  test("imprime ciudad, temperatura y unidad", () => {
    const consoleMock = mockConsoleLog();
    printWeather(MADRID, 20.5, "celsius");
    expect(consoleMock.lines).toEqual(["  Madrid, Comunidad de Madrid, España: 20.5 °C"]);
  });

  test("respeta la unidad fahrenheit", () => {
    const consoleMock = mockConsoleLog();
    printWeather(MADRID, 68, "fahrenheit");
    expect(consoleMock.lines).toEqual(["  Madrid, Comunidad de Madrid, España: 68 °F"]);
  });
});

describe("printUnavailable", () => {
  test("marca la ciudad como no disponible", () => {
    const consoleMock = mockConsoleLog();
    printUnavailable(BARCELONA);
    expect(consoleMock.lines).toEqual(["  Barcelona, Cataluña, España: no disponible"]);
  });
});

describe("printDailyForecast", () => {
  test("imprime cabecera y una línea por día", () => {
    const consoleMock = mockConsoleLog();
    printDailyForecast(
      MADRID,
      [
        { date: "2026-11-28", max: 20, min: 10 },
        { date: "2026-11-29", max: 21, min: 11 },
      ],
      "celsius",
    );
    expect(consoleMock.lines).toHaveLength(3);
    expect(consoleMock.lines[0]).toBe("  Madrid, Comunidad de Madrid, España");
    expect(consoleMock.lines[1]).toMatch(/: 20°C \/ 10°C$/);
    expect(consoleMock.lines[2]).toMatch(/: 21°C \/ 11°C$/);
  });
});
