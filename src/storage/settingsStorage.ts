import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { CONFIG_DIR } from "../utils/constants.ts";
import type { Settings } from "../types/Settings.ts";

export const SETTINGS_PATH = join(CONFIG_DIR, "settings.json");

const DEFAULT_SETTINGS: Settings = {
  unit: "celsius",
  defaultCityId: null,
};

export async function loadSettings(): Promise<Settings> {
  const file = Bun.file(SETTINGS_PATH);
  if (!(await file.exists())) return { ...DEFAULT_SETTINGS };
  try {
    const data = (await file.json()) as Partial<Settings>;
    return {
      unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
      defaultCityId: typeof data.defaultCityId === "number" ? data.defaultCityId : null,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: Settings): Promise<void> {
  await mkdir(CONFIG_DIR, { recursive: true });
  await Bun.write(SETTINGS_PATH, JSON.stringify(settings, null, 2));
}
