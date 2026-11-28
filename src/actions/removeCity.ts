import { loadCities, saveCities } from "../storage/citiesStorage.ts";
import { loadSettings, saveSettings } from "../storage/settingsStorage.ts";
import { askCity } from "../presentation/input.ts";
import { fail, ok, printCities } from "../presentation/output.ts";
import { cityLabel } from "../utils/format.ts";

export async function removeCity(): Promise<void> {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  if (cities.length === 0) {
    fail("No hay ciudades guardadas.");
    return;
  }
  printCities(cities, settings.defaultCityId);
  const city = askCity("  Número de la ciudad a eliminar: ", cities);
  if (!city) {
    fail("Número no válido.");
    return;
  }
  await saveCities(cities.filter((c) => c.id !== city.id));
  if (settings.defaultCityId === city.id) {
    await saveSettings({ ...settings, defaultCityId: null });
  }
  ok(`Eliminada: ${cityLabel(city)}`);
}
