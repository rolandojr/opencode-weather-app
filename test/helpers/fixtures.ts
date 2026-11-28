import type { City } from "../../src/types/City.ts";
import type { Settings } from "../../src/types/Settings.ts";
import type { DailyEntry, ForecastResponse } from "../../src/types/Weather.ts";

export const MADRID: City = {
  id: 3117735,
  name: "Madrid",
  country: "España",
  admin1: "Comunidad de Madrid",
  latitude: 40.4165,
  longitude: -3.70256,
};

export const BARCELONA: City = {
  id: 3128760,
  name: "Barcelona",
  country: "España",
  admin1: "Cataluña",
  latitude: 41.3828,
  longitude: 2.1769,
};

let nextId = 90001;

export function makeCity(overrides: Partial<City> = {}): City {
  return {
    id: nextId++,
    name: "Ciudad Test",
    country: "España",
    admin1: "Provincia Test",
    latitude: 0,
    longitude: 0,
    ...overrides,
  };
}

export function makeSettings(overrides: Partial<Settings> = {}): Settings {
  return { unit: "celsius", defaultCityId: null, ...overrides };
}

export function geocodingPayload(results: City[] | null): Record<string, unknown> {
  return results === null ? {} : { results };
}

export function currentPayload(temperature: number): ForecastResponse {
  return { current: { temperature_2m: temperature } };
}

export function dailyPayload(entries: DailyEntry[]): ForecastResponse {
  return {
    daily: {
      time: entries.map((entry) => entry.date),
      temperature_2m_max: entries.map((entry) => entry.max),
      temperature_2m_min: entries.map((entry) => entry.min),
    },
  };
}
