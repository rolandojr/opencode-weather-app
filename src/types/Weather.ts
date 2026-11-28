export type Unit = "celsius" | "fahrenheit";

export interface DailyEntry {
  date: string;
  max: number;
  min: number;
}

export interface ForecastResponse {
  current?: {
    temperature_2m?: number;
  };
  daily?: {
    time?: string[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
  };
}
