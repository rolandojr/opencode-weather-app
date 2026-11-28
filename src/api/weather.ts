import { fetchJson } from "./client.ts";
import { FORECAST_API_URL } from "../utils/constants.ts";
import type { DailyEntry, ForecastResponse, Unit } from "../types/Weather.ts";

export async function getTemperature(
  latitude: number,
  longitude: number,
  unit: Unit,
): Promise<number> {
  const url = `${FORECAST_API_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&temperature_unit=${unit}`;
  const data = await fetchJson<ForecastResponse>(url);
  const temperature = data.current?.temperature_2m;
  if (temperature === undefined) {
    throw new Error("la API no devolvió la temperatura");
  }
  return temperature;
}

export async function getDailyForecast(
  latitude: number,
  longitude: number,
  unit: Unit,
): Promise<DailyEntry[]> {
  const url = `${FORECAST_API_URL}?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto&temperature_unit=${unit}`;
  const data = await fetchJson<ForecastResponse>(url);
  const times = data.daily?.time;
  const maxes = data.daily?.temperature_2m_max;
  const mins = data.daily?.temperature_2m_min;
  if (!times || !maxes || !mins) {
    throw new Error("la API no devolvió el pronóstico diario");
  }
  const entries: DailyEntry[] = [];
  for (const [index, date] of times.entries()) {
    const max = maxes[index];
    const min = mins[index];
    if (max === undefined || min === undefined) continue;
    entries.push({ date, max, min });
  }
  return entries;
}
