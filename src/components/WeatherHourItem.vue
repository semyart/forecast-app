<template>
  <div class="weather-hour-item">
    <div class="time-block">
      <span class="time">{{ item.time }}</span>
      <span class="day-time">{{ getTimeOfDay(item.time) }}</span>
    </div>
    <span class="temperature">{{ item.temperature }}°</span>
    <div class="weather-block">
      <WeatherIcon
        :type="item.weatherType"
        class="weather-icon"
        :height="60"
        :width="60"
      />
      <span class="weather">{{ weatherDisplayNames[item.weatherType] }}</span>
    </div>

    <span class="wind">{{ item.windSpeed }} м/с</span>
    <span class="humidity">{{ item.humidity }}%</span>
  </div>
</template>

<script lang="ts" setup>
import WeatherIcon from "./WeatherIcon.vue";
import type { ForecastObject } from "@/types/forecast";
import { weatherDisplayNames } from "@/constants";
import { getTimeOfDay } from "@/utils";

defineProps<{
  item: ForecastObject;
}>();
</script>

<style scoped lang="scss">
.weather-hour-item {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: space-between;
  padding: 8px 16px;
  color: $white;
  border-bottom: 1px solid $white-10;
}

.time-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 55px;
}

.time-block,
.weather {
  font-size: 18px;
  font-weight: 400;
  line-height: 120%;
}

.temperature {
  font-weight: 600;
  font-size: 48px;
  line-height: 130%;
  min-width: 90px;
}

.weather-block {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 170px;
}

.wind,
.humidity {
  font-weight: 500;
  font-size: 18px;
  line-height: 120%;
  min-width: 50px;
}

@media (max-width: $screen-xl) {
  .temperature {
    font-size: 36px;
    min-width: auto;
  }

  .wind,
  .humidity {
    min-width: auto;
  }
}

@media (max-width: $screen-sm) {
  .weather-hour-item {
    padding: 8px 0;
  }

  .weather-block {
    min-width: auto;
  }

  .weather {
    display: none;
  }

  .weather-icon {
    width: 40px;
    height: 40px;
  }

  .temperature {
    font-size: 30px;
  }

  .time-block {
    font-size: 14px;
    line-height: 100%;
    min-width: 50px;
  }
}
</style>
