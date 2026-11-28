import type { City, DailyEntry, ForecastResponse, GeocodingResponse, Unit } from "./types.ts";

async function fetchJson<T>(url: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error("no se pudo conectar con la API de OpenMeteo");
  }
  if (!res.ok) {
    throw new Error(`la API respondió HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function geocode(name: string): Promise<City | null> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=es&format=json`;
  const data = await fetchJson<GeocodingResponse>(url);
  const result = data.results?.[0];
  if (!result) return null;
  return {
    id: result.id,
    name: result.name,
    country: result.country ?? "",
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}

export async function getTemperature(
  latitude: number,
  longitude: number,
  unit: Unit,
): Promise<number> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m&temperature_unit=${unit}`;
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
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto&temperature_unit=${unit}`;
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
