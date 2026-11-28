import { EXIT_OPTION, isMenuOption } from "../types/MenuOption.ts";
import type { MenuOption } from "../types/MenuOption.ts";
import type { City } from "../types/City.ts";

export function askText(message: string): string | null {
  const input = prompt(message);
  if (input === null) return null;
  const text = input.trim();
  return text === "" ? null : text;
}

export function askCity(message: string, cities: City[]): City | null {
  const input = prompt(message);
  if (input === null) return null;
  const index = Number(input.trim());
  if (!Number.isInteger(index) || index < 1 || index > cities.length) return null;
  return cities[index - 1] ?? null;
}

export function askMenuOption(message: string): MenuOption | null {
  const input = prompt(message);
  if (input === null) return EXIT_OPTION;
  const option = input.trim();
  return isMenuOption(option) ? option : null;
}
