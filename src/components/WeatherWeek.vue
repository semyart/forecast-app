<template>
  <div class="weather-week">
    <WeatherDay
      v-for="(day, date) in weekForecast"
      :key="date"
      :day="getDayOfWeek(date)"
      :temperature="Math.round(day.averageTemperature)"
      :weather="day.forecast[0].weatherType"
    />
  </div>
</template>

<script lang="ts" setup>
import type { DayForecast } from "@/types/forecast";
import WeatherDay from "./WeatherDay.vue";
import { getDayOfWeek } from "@/utils";

const { weekForecast } = defineProps<{
  weekForecast: DayForecast;
}>();
</script>

<style scoped lang="scss">
.weather-week {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

@media (max-width: $screen-sm) {
  .weather-week {
    gap: 10px;
  }
}
</style>
