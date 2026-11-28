import { mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { City, Config } from "./types.ts";

const configDir = join(homedir(), ".config", "weather-cli");
const configPath = join(configDir, "config.json");

const defaultConfig: Config = {
  cities: [],
  defaultCityId: null,
  unit: "celsius",
};

export async function loadConfig(): Promise<Config> {
  const file = Bun.file(configPath);
  if (!(await file.exists())) return { ...defaultConfig };
  try {
    const data = (await file.json()) as Partial<Config>;
    return {
      cities: Array.isArray(data.cities) ? (data.cities as City[]) : [],
      defaultCityId: typeof data.defaultCityId === "number" ? data.defaultCityId : null,
      unit: data.unit === "fahrenheit" ? "fahrenheit" : "celsius",
    };
  } catch {
    return { ...defaultConfig };
  }
}

export async function saveConfig(config: Config): Promise<void> {
  await mkdir(configDir, { recursive: true });
  await Bun.write(configPath, JSON.stringify(config, null, 2));
}
