import { bold, cyan, dim, yellow } from "./colors.ts";
import type { City, Config, DailyEntry, Unit } from "./types.ts";

const BORDER = "═".repeat(40);

export function cityLabel(city: City): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}

export function unitSymbol(unit: Unit): string {
  return unit === "celsius" ? "°C" : "°F";
}

export function printMenu(config: Config): void {
  console.log(`
${cyan(BORDER)}
${bold(cyan("         WEATHER CLI"))}
${cyan(BORDER)}
  ${cyan("1.")} Clima de ciudad default
  ${cyan("2.")} Clima de todas las ciudades (${config.cities.length})
  ${cyan("3.")} Buscar y agregar ciudad
  ${cyan("4.")} Eliminar ciudad
  ${cyan("5.")} Establecer ciudad default
  ${cyan("6.")} Ajustes (${unitSymbol(config.unit)})
  ${cyan("7.")} Pronóstico 7 días
  ${cyan("8.")} Salir
${cyan(BORDER)}`);
}

export function printCities(config: Config): void {
  config.cities.forEach((city, index) => {
    const isDefault = city.id === config.defaultCityId ? ` ${dim("(default)")}` : "";
    console.log(`  ${index + 1}. ${cityLabel(city)}${isDefault}`);
  });
}

export function printWeather(city: City, temperature: number, unit: Unit): void {
  console.log(`  ${cityLabel(city)}: ${yellow(`${temperature} ${unitSymbol(unit)}`)}`);
}

function formatDayLabel(date: string): string {
  const day = new Date(`${date}T00:00:00`);
  if (Number.isNaN(day.getTime())) return date;
  return day.toLocaleDateString("es", { weekday: "short", day: "numeric", month: "short" });
}

export function printDailyForecast(city: City, entries: DailyEntry[], unit: Unit): void {
  console.log(`  ${bold(cityLabel(city))}`);
  for (const entry of entries) {
    const symbol = unitSymbol(unit);
    console.log(
      `  ${dim(formatDayLabel(entry.date))}: ${yellow(`${entry.max}${symbol}`)} / ${yellow(`${entry.min}${symbol}`)}`,
    );
  }
}
