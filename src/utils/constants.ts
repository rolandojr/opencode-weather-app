import { homedir } from "node:os";
import { join } from "node:path";

export const MENU_WIDTH = 40;
export const MENU_TITLE = "         WEATHER CLI";
export const CONFIG_DIR =
  process.env.WEATHER_CLI_CONFIG_DIR ?? join(homedir(), ".config", "weather-cli");
export const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";
export const FORECAST_API_URL = "https://api.open-meteo.com/v1/forecast";
