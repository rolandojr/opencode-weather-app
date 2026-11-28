import { afterEach, describe, expect, test } from "bun:test";
import { getDailyForecast, getTemperature } from "../../src/api/weather.ts";
import { FORECAST_API_URL } from "../../src/utils/constants.ts";
import type { DailyEntry } from "../../src/types/Weather.ts";
import { currentPayload, dailyPayload } from "../helpers/fixtures.ts";
import { mockFetch, restoreAll } from "../helpers/mocks.ts";

afterEach(restoreAll);

describe("getTemperature", () => {
  test("devuelve la temperatura actual", async () => {
    const fetchMock = mockFetch(() => currentPayload(21.3));
    expect(await getTemperature(40.4165, -3.70256, "celsius")).toBe(21.3);
    expect(fetchMock.calls[0]).toBe(
      `${FORECAST_API_URL}?latitude=40.4165&longitude=-3.70256&current=temperature_2m&temperature_unit=celsius`,
    );
  });

  test("incluye la unidad en la URL", async () => {
    const fetchMock = mockFetch(() => currentPayload(70));
    await getTemperature(41.3828, 2.1769, "fahrenheit");
    expect(fetchMock.calls[0]).toContain("temperature_unit=fahrenheit");
  });

  test("lanza error en español si falta la temperatura", () => {
    mockFetch(() => ({}));
    expect(getTemperature(0, 0, "celsius")).rejects.toThrow("la API no devolvió la temperatura");
  });
});

describe("getDailyForecast", () => {
  const ENTRIES: DailyEntry[] = [
    { date: "2026-11-28", max: 20, min: 10 },
    { date: "2026-11-29", max: 21, min: 11 },
  ];

  test("mapea las entradas diarias", async () => {
    const fetchMock = mockFetch(() => dailyPayload(ENTRIES));
    expect(await getDailyForecast(40.4165, -3.70256, "celsius")).toEqual(ENTRIES);
    const url = fetchMock.calls[0] ?? "";
    expect(url).toContain("daily=temperature_2m_max,temperature_2m_min");
    expect(url).toContain("forecast_days=7");
    expect(url).toContain("timezone=auto");
    expect(url).toContain("temperature_unit=celsius");
  });

  test("lanza error en español si falta el pronóstico", () => {
    mockFetch(() => ({}));
    expect(getDailyForecast(0, 0, "celsius")).rejects.toThrow(
      "la API no devolvió el pronóstico diario",
    );
  });

  test("omite entradas con max o min incompletos", async () => {
    mockFetch(() => ({
      daily: {
        time: ["2026-11-28", "2026-11-29", "2026-11-30"],
        temperature_2m_max: [20, 21],
        temperature_2m_min: [10, 11, 12],
      },
    }));
    const entries = await getDailyForecast(0, 0, "celsius");
    expect(entries).toEqual([
      { date: "2026-11-28", max: 20, min: 10 },
      { date: "2026-11-29", max: 21, min: 11 },
    ]);
  });
});
