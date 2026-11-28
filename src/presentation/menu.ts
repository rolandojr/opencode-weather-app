import { bold, cyan } from "../utils/colors.ts";
import { MENU_TITLE, MENU_WIDTH } from "../utils/constants.ts";
import { unitSymbol } from "../utils/format.ts";
import type { City } from "../types/City.ts";
import type { Settings } from "../types/Settings.ts";

const border = cyan("═".repeat(MENU_WIDTH));

export function printMenu(cities: City[], settings: Settings): void {
  const labels = [
    "Clima de ciudad default",
    `Clima de todas las ciudades (${cities.length})`,
    "Listar ciudades guardadas",
    "Buscar y agregar ciudad",
    "Eliminar ciudad",
    "Establecer ciudad default",
    `Ajustes (${unitSymbol(settings.unit)})`,
    "Pronóstico 7 días",
    "Salir",
  ];
  const items = labels.map((label, index) => `  ${cyan(`${index + 1}.`)} ${label}`);
  console.log(`
${border}
${bold(cyan(MENU_TITLE))}
${border}
${items.join("\n")}
${border}`);
}
