import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { CONFIG_DIR } from "../utils/constants.ts";
import { CITIES_PATH } from "./citiesStorage.ts";
import { SETTINGS_PATH } from "./settingsStorage.ts";
import type { City } from "../types/City.ts";
import type { Settings } from "../types/Settings.ts";

const LEGACY_PATH = join(CONFIG_DIR, "config.json");

interface LegacyConfig {
  cities?: unknown;
  defaultCityId?: unknown;
  unit?: unknown;
}

export async function migrateLegacyConfig(): Promise<void> {
  const legacy = Bun.file(LEGACY_PATH);
  if (!(await legacy.exists())) return;
  try {
    const data = (await legacy.json()) as LegacyConfig;
    await mkdir(CONFIG_DIR, { recursive: true });
    if (!(await Bun.file(CITIES_PATH).exists())) {
      const cities: City[] = Array.isArray(data.cities) ? (data.cities as City[]) : [];
      await Bun.write(CITIES_PATH, JSON.stringify(cities, null, 2));
    }
    if (!(await Bun.file(SETTINGS_PATH).exists())) {
      const settings: Settings = {
        unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
        defaultCityId: typeof data.defaultCityId === "number" ? data.defaultCityId : null,
      };
      await Bun.write(SETTINGS_PATH, JSON.stringify(settings, null, 2));
    }
    await rm(LEGACY_PATH, { force: true });
  } catch {
    return;
  }
}
