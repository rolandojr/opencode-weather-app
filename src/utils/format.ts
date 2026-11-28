import type { City } from "../types/City.ts";
import type { Unit } from "../types/Weather.ts";

export function cityLabel(city: City): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}

export function unitSymbol(unit: Unit): string {
  return unit === "celsius" ? "°C" : "°F";
}

export function formatDayLabel(date: string): string {
  const day = new Date(`${date}T00:00:00`);
  if (Number.isNaN(day.getTime())) return date;
  return day.toLocaleDateString("es", { weekday: "short", day: "numeric", month: "short" });
}
