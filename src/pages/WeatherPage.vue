<template>
  <div class="weather-page">
    <WeatherHeader v-model="mode" class="weather-header" />
    <div class="title-block">
      <span class="title"> Погода в городе {{ citiesName[currentCity] }} </span>
      <span class="subtitle"> понедельник, 25 августа </span>
    </div>
    <div class="weather-block" v-if="currentForecast">
      <div v-show="showMain">
        <WeatherCurrentDay
          :current-humidity="currentForecast.current.humidity"
          :current-temperature="currentForecast.current.temperature"
          :current-weather="currentForecast.current.weatherType"
          :current-wind="currentForecast.current.windSpeed"
          :weather-items="currentForecast.daily['2025-08-18'].forecast"
        />
      </div>
      <WeatherWeek v-show="!showMain" :week-forecast="currentForecast.daily" />
    </div>
    <PopularCitiesWeather />
  </div>
</template>

<script lang="ts" setup>
import PopularCitiesWeather from "@/components/PopularCitiesWeather .vue";
import WeatherCurrentDay from "@/components/WeatherCurrentDay.vue";
import WeatherHeader from "@/components/WeatherHeader.vue";
import WeatherWeek from "@/components/WeatherWeek.vue";
import type { WeatherViewMode } from "@/types/forecast";
import { computed, ref } from "vue";
import { useForecastStore } from "@/stores/forecast";
import { storeToRefs } from "pinia";
import { citiesName } from "@/constants";

const forecastStore = useForecastStore();
forecastStore.getData();

const mode = ref<WeatherViewMode>("main");

const showMain = computed(() => mode.value === "main");
const { currentCity, mappedForecast } = storeToRefs(forecastStore);

const currentForecast = computed(
  () => mappedForecast.value?.[currentCity.value]
);
</script>

<style scoped lang="scss">
.weather-block,
.weather-header {
  margin-bottom: 56px;
}

.title-block {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 48px;
}

.title {
  font-weight: 600;
  font-size: 36px;
  line-height: 130%;
  color: $white;
}

.subtitle {
  font-weight: 500;
  font-size: 30px;
  line-height: 120%;
  color: $white-60;
}

@media (max-width: $screen-lg) {
  .weather-block,
  .weather-header {
    margin-bottom: 36px;
  }

  .title-block {
    margin-bottom: 24px;
    gap: 4px;
  }
}

@media (max-width: $screen-sm) {
  .weather-header {
    margin-bottom: 20px;
  }

  .title {
    font-size: 24px;
  }

  .subtitle {
    font-size: 20px;
  }
}
</style>
