<template>
  <div class="weather-current-day">
    <div class="weather-detailed">
      <WeatherIcon
        class="weather-icon"
        :width="180"
        :height="180"
        :type="currentWeather"
      />
      <span class="temperature">{{ currentTemperature }}°</span>
      <div class="info">
        <span>{{ weatherDisplayNames[currentWeather] }}</span>
        <span>Влажность: {{ currentHumidity }}%</span>
        <span>Ветер: {{ currentWind }} м/с</span>
      </div>
    </div>
    <div class="right-block">
      <WeatherHourItem
        v-for="(item, index) in weatherItems"
        :key="index"
        :item
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { WeatherTypeValues } from "@/types/forecast";
import WeatherIcon from "./WeatherIcon.vue";
import { weatherDisplayNames } from "@/constants";
import WeatherHourItem from "./WeatherHourItem.vue";
import type { ForecastObject } from "@/types/forecast";

defineProps<{
  currentWeather: WeatherTypeValues;
  currentTemperature: number;
  currentHumidity: number;
  currentWind: number;
  weatherItems: ForecastObject[];
}>();
</script>

<style scoped lang="scss">
.weather-current-day {
  display: flex;
  justify-content: space-between;
  align-items: start;
}

.weather-detailed {
  display: flex;
  gap: 44px;
  align-items: center;
  color: $white;
}

.temperature {
  font-weight: 700;
  font-size: 100px;
  line-height: 110%;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-weight: 500;
  font-size: 24px;
  line-height: 120%;
}

.right-block {
  width: calc(648 / 1360 * 100%);
}

@media (max-width: $screen-xl) {
  .temperature {
    font-size: 60px;
  }

  .info {
    font-size: 20px;
  }

  .weather-icon {
    width: 120px;
    height: 120px;
  }
}

@media (max-width: $screen-lg) {
  .weather-current-day {
    flex-direction: column;
    gap: 20px;
  }

  .right-block {
    width: 100%;
  }
}

@media (max-width: $screen-sm) {
  .weather-icon {
    width: 80px;
    height: 80px;
  }

  .weather-detailed {
    gap: 20px;
  }

  .temperature {
    font-size: 50px;
  }

  .info {
    font-size: 16px;
  }
}
</style>
