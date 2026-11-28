import { loadSettings, saveSettings } from "../storage/settingsStorage.ts";
import { ok } from "../presentation/output.ts";
import { unitSymbol } from "../utils/format.ts";
import type { Unit } from "../types/Weather.ts";

export async function toggleUnit(): Promise<void> {
  const settings = await loadSettings();
  const next: Unit = settings.unit === "celsius" ? "fahrenheit" : "celsius";
  await saveSettings({ ...settings, unit: next });
  ok(`Unidad de temperatura: ${unitSymbol(next)}`);
}
