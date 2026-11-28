import { getTemperature } from "../api/weather.ts";
import { loadCities } from "../storage/citiesStorage.ts";
import { loadSettings } from "../storage/settingsStorage.ts";
import { fail, printUnavailable, printWeather } from "../presentation/output.ts";

export async function showDefaultWeather(): Promise<void> {
  const settings = await loadSettings();
  if (settings.defaultCityId === null) {
    fail("No hay ciudad default. Establécela con la opción 6.");
    return;
  }
  const cities = await loadCities();
  const city = cities.find((c) => c.id === settings.defaultCityId);
  if (!city) {
    fail("La ciudad default no está en tu lista. Establécela con la opción 6.");
    return;
  }
  const temperature = await getTemperature(city.latitude, city.longitude, settings.unit);
  printWeather(city, temperature, settings.unit);
}

export async function showAllWeather(): Promise<void> {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  if (cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 4.");
    return;
  }
  const reports = await Promise.all(
    cities.map(async (city) => {
      try {
        const temperature = await getTemperature(city.latitude, city.longitude, settings.unit);
        return { city, temperature };
      } catch {
        return { city, temperature: null };
      }
    }),
  );
  for (const { city, temperature } of reports) {
    if (temperature === null) printUnavailable(city);
    else printWeather(city, temperature, settings.unit);
  }
}
