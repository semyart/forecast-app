<template>
  <div class="weather-day">
    <div class="day">
      {{ day }}
    </div>
    <WeatherIcon :type="weather" class="weather-icon" />
    <div class="temperature">{{ temperature }}°</div>
  </div>
</template>

<script lang="ts" setup>
import type { WeatherTypeValues } from "@/types/forecast";
import WeatherIcon from "./WeatherIcon.vue";

defineProps<{
  day: string;
  weather: WeatherTypeValues;
  temperature: number;
}>();
</script>

<style scoped lang="scss">
.weather-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 122px;
  color: $white;
}

.day {
  text-transform: capitalize;
}

.temperature,
.day {
  font-size: 18px;
  line-height: 120%;
}

.temperature {
  font-weight: 500;
}

@media (max-width: $screen-sm) {
  .weather-day {
    min-width: auto;
    width: calc((100% - 20px) / 3);
  }

  .weather-icon {
    width: 40px;
    height: 40px;
  }

  .temperature,
  .day {
    font-size: 16px;
  }
}
</style>
