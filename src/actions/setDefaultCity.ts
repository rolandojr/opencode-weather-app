import { loadCities } from "../storage/citiesStorage.ts";
import { loadSettings, saveSettings } from "../storage/settingsStorage.ts";
import { askCity } from "../presentation/input.ts";
import { fail, ok, printCities } from "../presentation/output.ts";
import { cityLabel } from "../utils/format.ts";

export async function setDefaultCity(): Promise<void> {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  if (cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 4.");
    return;
  }
  printCities(cities, settings.defaultCityId);
  const city = askCity("  Número de la ciudad default: ", cities);
  if (!city) {
    fail("Número no válido.");
    return;
  }
  await saveSettings({ ...settings, defaultCityId: city.id });
  ok(`Ciudad default: ${cityLabel(city)}`);
}
