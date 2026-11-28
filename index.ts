import { geocode, getDailyForecast, getTemperature } from "./src/api.ts";
import { green, red, yellow } from "./src/colors.ts";
import { loadConfig, saveConfig } from "./src/storage.ts";
import {
  cityLabel,
  printCities,
  printDailyForecast,
  printMenu,
  printWeather,
  unitSymbol,
} from "./src/ui.ts";
import type { City, Config, Unit } from "./src/types.ts";

const config = await loadConfig();

function ok(message: string): void {
  console.log(green(`  ${message}`));
}

function fail(message: string): void {
  console.log(red(`  ${message}`));
}

function chooseCity(message: string): City | null {
  const input = prompt(message);
  if (input === null) return null;
  const index = Number(input.trim());
  if (!Number.isInteger(index) || index < 1 || index > config.cities.length) return null;
  return config.cities[index - 1] ?? null;
}

async function showDefaultWeather(): Promise<void> {
  if (config.defaultCityId === null) {
    fail("No hay ciudad default. Establécela con la opción 5.");
    return;
  }
  const city = config.cities.find((c) => c.id === config.defaultCityId);
  if (!city) {
    fail("La ciudad default no está en tu lista. Establécela con la opción 5.");
    return;
  }
  const temperature = await getTemperature(city.latitude, city.longitude, config.unit);
  printWeather(city, temperature, config.unit);
}

async function showAllWeather(): Promise<void> {
  if (config.cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 3.");
    return;
  }
  const reports = await Promise.all(
    config.cities.map(async (city) => {
      try {
        const temperature = await getTemperature(city.latitude, city.longitude, config.unit);
        return `${cityLabel(city)}: ${yellow(`${temperature} ${unitSymbol(config.unit)}`)}`;
      } catch {
        return `${cityLabel(city)}: ${red("no disponible")}`;
      }
    }),
  );
  for (const report of reports) console.log(`  ${report}`);
}

async function addCity(): Promise<void> {
  const name = prompt("  Nombre de la ciudad: ");
  if (name === null || name.trim() === "") return;
  const city = await geocode(name.trim());
  if (!city) {
    fail("Ciudad no encontrada.");
    return;
  }
  if (config.cities.some((c) => c.id === city.id)) {
    fail(`${cityLabel(city)} ya está guardada.`);
    return;
  }
  config.cities.push(city);
  await saveConfig(config);
  ok(`Guardada: ${cityLabel(city)}`);
}

async function removeCity(): Promise<void> {
  if (config.cities.length === 0) {
    fail("No hay ciudades guardadas.");
    return;
  }
  printCities(config);
  const city = chooseCity("  Número de la ciudad a eliminar: ");
  if (!city) {
    fail("Número no válido.");
    return;
  }
  config.cities = config.cities.filter((c) => c.id !== city.id);
  if (config.defaultCityId === city.id) config.defaultCityId = null;
  await saveConfig(config);
  ok(`Eliminada: ${cityLabel(city)}`);
}

async function setDefaultCity(): Promise<void> {
  if (config.cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 3.");
    return;
  }
  printCities(config);
  const city = chooseCity("  Número de la ciudad default: ");
  if (!city) {
    fail("Número no válido.");
    return;
  }
  config.defaultCityId = city.id;
  await saveConfig(config);
  ok(`Ciudad default: ${cityLabel(city)}`);
}

async function showWeeklyForecast(): Promise<void> {
  if (config.cities.length === 0) {
    fail("No hay ciudades guardadas. Agrega una con la opción 3.");
    return;
  }
  printCities(config);
  const city = chooseCity("  Número de la ciudad: ");
  if (!city) {
    fail("Número no válido.");
    return;
  }
  const entries = await getDailyForecast(city.latitude, city.longitude, config.unit);
  if (entries.length === 0) {
    fail("La API no devolvió datos para el pronóstico.");
    return;
  }
  printDailyForecast(city, entries, config.unit);
}

async function toggleUnit(): Promise<void> {
  const next: Unit = config.unit === "celsius" ? "fahrenheit" : "celsius";
  config.unit = next;
  await saveConfig(config);
  ok(`Unidad de temperatura: ${unitSymbol(config.unit)}`);
}

main: while (true) {
  printMenu(config);
  const input = prompt("  Selecciona una opción: ");
  const option = (input ?? "8").trim();
  try {
    switch (option) {
      case "1":
        await showDefaultWeather();
        break;
      case "2":
        await showAllWeather();
        break;
      case "3":
        await addCity();
        break;
      case "4":
        await removeCity();
        break;
      case "5":
        await setDefaultCity();
        break;
      case "6":
        await toggleUnit();
        break;
      case "7":
        await showWeeklyForecast();
        break;
      case "8":
        ok("¡Hasta luego!");
        break main;
      default:
        fail("Opción no válida.");
    }
  } catch (error) {
    fail(`Error: ${error instanceof Error ? error.message : "algo salió mal"}`);
  }
}
