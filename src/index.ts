import { addCity } from "./actions/addCity.ts";
import { showWeeklyForecast } from "./actions/getForecast.ts";
import { showAllWeather, showDefaultWeather } from "./actions/getWeather.ts";
import { listCities } from "./actions/listCities.ts";
import { removeCity } from "./actions/removeCity.ts";
import { setDefaultCity } from "./actions/setDefaultCity.ts";
import { toggleUnit } from "./actions/settings.ts";
import { askMenuOption } from "./presentation/input.ts";
import { printMenu } from "./presentation/menu.ts";
import { fail, ok } from "./presentation/output.ts";
import { migrateLegacyConfig } from "./storage/migrate.ts";
import { loadCities } from "./storage/citiesStorage.ts";
import { loadSettings } from "./storage/settingsStorage.ts";

await migrateLegacyConfig();

main: while (true) {
  const [cities, settings] = await Promise.all([loadCities(), loadSettings()]);
  printMenu(cities, settings);
  const option = askMenuOption("  Selecciona una opción: ");
  if (option === null) {
    fail("Opción no válida.");
    continue;
  }
  try {
    switch (option) {
      case "1":
        await showDefaultWeather();
        break;
      case "2":
        await showAllWeather();
        break;
      case "3":
        await listCities();
        break;
      case "4":
        await addCity();
        break;
      case "5":
        await removeCity();
        break;
      case "6":
        await setDefaultCity();
        break;
      case "7":
        await toggleUnit();
        break;
      case "8":
        await showWeeklyForecast();
        break;
      case "9":
        ok("¡Hasta luego!");
        break main;
      default: {
        const exhaustive: never = option;
        fail("Opción no válida.");
      }
    }
  } catch (error) {
    fail(`Error: ${error instanceof Error ? error.message : "algo salió mal"}`);
  }
}
