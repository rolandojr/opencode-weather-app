import { bold, dim, green, red, yellow } from "../utils/colors.ts";
import { cityLabel, formatDayLabel, unitSymbol } from "../utils/format.ts";
import type { City } from "../types/City.ts";
import type { DailyEntry, Unit } from "../types/Weather.ts";

export function ok(message: string): void {
  console.log(green(`  ${message}`));
}

export function fail(message: string): void {
  console.log(red(`  ${message}`));
}

export function printCities(cities: City[], defaultCityId: number | null): void {
  cities.forEach((city, index) => {
    const isDefault = city.id === defaultCityId ? ` ${dim("(default)")}` : "";
    console.log(`  ${index + 1}. ${cityLabel(city)}${isDefault}`);
  });
}

export function printWeather(city: City, temperature: number, unit: Unit): void {
  console.log(`  ${cityLabel(city)}: ${yellow(`${temperature} ${unitSymbol(unit)}`)}`);
}

export function printUnavailable(city: City): void {
  console.log(`  ${cityLabel(city)}: ${red("no disponible")}`);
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
