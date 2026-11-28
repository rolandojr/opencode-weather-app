import { geocode } from "../api/geocoding.ts";
import { loadCities, saveCities } from "../storage/citiesStorage.ts";
import { askText } from "../presentation/input.ts";
import { fail, ok } from "../presentation/output.ts";
import { cityLabel } from "../utils/format.ts";

export async function addCity(): Promise<void> {
  const name = askText("  Nombre de la ciudad: ");
  if (name === null) return;
  const city = await geocode(name);
  if (!city) {
    fail("Ciudad no encontrada.");
    return;
  }
  const cities = await loadCities();
  if (cities.some((c) => c.id === city.id)) {
    fail(`${cityLabel(city)} ya está guardada.`);
    return;
  }
  cities.push(city);
  await saveCities(cities);
  ok(`Guardada: ${cityLabel(city)}`);
}
