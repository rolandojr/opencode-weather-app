import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { CONFIG_DIR } from "../utils/constants.ts";
import type { City } from "../types/City.ts";

export const CITIES_PATH = join(CONFIG_DIR, "cities.json");

export async function loadCities(): Promise<City[]> {
  const file = Bun.file(CITIES_PATH);
  if (!(await file.exists())) return [];
  try {
    const data = (await file.json()) as unknown;
    if (!Array.isArray(data)) return [];
    return data as City[];
  } catch {
    return [];
  }
}

export async function saveCities(cities: City[]): Promise<void> {
  await mkdir(CONFIG_DIR, { recursive: true });
  await Bun.write(CITIES_PATH, JSON.stringify(cities, null, 2));
}
