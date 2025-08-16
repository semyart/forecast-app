import type { GetObjectValues, ISODateString } from "@/types/utils";

export const WeatherType = {
  cloud: "cloud",
  rain: "rain",
  sun: "sun",
  wind: "wind",
} as const;

export type WeatherTypeValues = GetObjectValues<typeof WeatherType>;

export type WeatherViewMode = "main" | "week";

const cities = {
  Moscow: "Moscow",
  Novosibirsk: "Novosibirsk",
  Krasnodar: "Krasnodar",
  Krasnoyarsk: "Krasnoyarsk",
  Tula: "Tula",
  Kazan: "Kazan",
} as const;

export type CitiesTypeValues = GetObjectValues<typeof cities>;

export interface ForecastObject {
  time: `${string}:${string}`;
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherType: WeatherTypeValues;
}

type currentForecastObject = Omit<ForecastObject, "time">;

interface ForecastData {
  date: ISODateString;
  averageTemperature: number;
  hourly: ForecastObject[];
}

export interface cityData {
  name: CitiesTypeValues;
  current: currentForecastObject;
  forecast: ForecastData[];
}

export interface ApiData {
  cities: cityData[];
}

export type DayForecast = Record<
  ISODateString,
  {
    averageTemperature: number;
    forecast: ForecastObject[];
  }
>;

export type ForecastMappedObject = {
  [city in CitiesTypeValues]: {
    current: currentForecastObject;
    daily: DayForecast;
  };
};
