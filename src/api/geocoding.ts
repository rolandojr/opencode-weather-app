import { fetchJson } from "./client.ts";
import { GEOCODING_API_URL } from "../utils/constants.ts";
import type { City } from "../types/City.ts";

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

export async function geocode(name: string): Promise<City | null> {
  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(name)}&count=1&language=es&format=json`;
  const data = await fetchJson<GeocodingResponse>(url);
  const result = data.results?.[0];
  if (!result) return null;
  return {
    id: result.id,
    name: result.name,
    country: result.country ?? "",
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}
