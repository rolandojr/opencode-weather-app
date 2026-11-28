import { loadCities } from "../storage/citiesStorage.ts";
import { loadSettings } from "../storage/settingsStorage.ts";
import { fail, printCities } from "../presentation/output.ts";

export async function listCities(): Promise<void> {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  if (cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 4.");
    return;
  }
  printCities(cities, settings.defaultCityId);
}
