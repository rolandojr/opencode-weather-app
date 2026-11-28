import { getDailyForecast } from "../api/weather.ts";
import { loadCities } from "../storage/citiesStorage.ts";
import { loadSettings } from "../storage/settingsStorage.ts";
import { askCity } from "../presentation/input.ts";
import { fail, printCities, printDailyForecast } from "../presentation/output.ts";

export async function showWeeklyForecast(): Promise<void> {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  if (cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 4.");
    return;
  }
  printCities(cities, settings.defaultCityId);
  const city = askCity("  Número de la ciudad: ", cities);
  if (!city) {
    fail("Número no válido.");
    return;
  }
  const entries = await getDailyForecast(city.latitude, city.longitude, settings.unit);
  if (entries.length === 0) {
    fail("La API no devolvió datos para el pronóstico.");
    return;
  }
  printDailyForecast(city, entries, settings.unit);
}
