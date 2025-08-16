<template>
  <div class="weather-day">
    <div class="day">
      {{ day }}
    </div>
    <WeatherIcon :type="weather" />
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
</style>
