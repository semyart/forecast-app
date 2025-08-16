import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { fetchForecast } from "@/api/forecast";
import type {
  ApiData,
  CitiesTypeValues,
  ForecastMappedObject,
} from "@/types/forecast";
export const useForecastStore = defineStore("forecast", () => {
  const citiesData = ref<null | ApiData["cities"]>(null);
  const currentCity = ref<CitiesTypeValues>("Moscow");

  const getData = async () => {
    const forecastData = await fetchForecast();
    citiesData.value = forecastData.cities;
  };

  const mappedForecast = computed(() => {
    if (!citiesData.value) return null;

    const weatherMappedObject: Partial<ForecastMappedObject> = {};
    for (const city of citiesData.value) {
      // Хранит ссылку на конкретный объект
      let cityForecasts = weatherMappedObject[city.name];

      if (!cityForecasts) {
        cityForecasts = { current: city.current, daily: {} };
        weatherMappedObject[city.name] = cityForecasts;
      }

      for (const curForecast of city.forecast) {
        cityForecasts.daily[curForecast.date] = {
          averageTemperature: curForecast.averageTemperature,
          forecast: curForecast.hourly,
        };
      }
    }

    return weatherMappedObject;
  });

  const cities = computed(() => citiesData.value?.map((city) => city.name));

  return {
    currentCity,
    citiesData,
    mappedForecast,
    cities,
    getData,
  };
});
