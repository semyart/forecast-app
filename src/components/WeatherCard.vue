<template>
  <div class="weather-card">
    <div class="title-block">
      <span class="city">{{ city }}</span>
      <span class="weather">{{ weatherDisplayNames[weather] }}</span>
    </div>
    <WeatherIcon :type="weather" />
    <span class="temperature">{{ temperature }}°</span>
    <span class="humidity">Влажность: {{ humidity }}%</span>
  </div>
</template>

<script lang="ts" setup>
import type { WeatherTypeValues } from "@/types/forecast";
import WeatherIcon from "./WeatherIcon.vue";
import { weatherDisplayNames } from "@/constants";

defineProps<{
  city: string;
  weather: WeatherTypeValues;
  temperature: number;
  humidity: number;
}>();
</script>

<style scoped lang="scss">
.weather-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 25px 8px;
  flex-direction: column;
  gap: 16px;
  border-radius: 8px;
  border-image-slice: 1;
  background: radial-gradient(
    134.39% 134.39% at -17.89% -22.86%,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(238, 237, 237, 0.1) 100%
  );
  color: $white;
  font-weight: 500;
}

.weather-card::before {
  content: "";
  position: absolute;
  inset: -2px;
  background: linear-gradient(
    144.45deg,
    rgba(255, 255, 255, 0.4) -14.51%,
    rgba(255, 255, 255, 0) 117.67%
  );
  mask: linear-gradient(#fff, #fff) content-box, linear-gradient(#fff, #fff);
  mask-composite: exclude;
  -webkit-mask-composite: xor;
  padding: 2px;
  border-radius: 10px;
}

.title-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.city {
  font-size: 26px;
  line-height: 130%;
}

.temperature {
  font-weight: 600;
  font-size: 48px;
}

.weather,
.humidity {
  font-size: 18px;
}

.temperature,
.weather,
.humidity {
  line-height: 120%;
}

@media (max-width: $screen-md) {
  .weather-card {
    padding: 20px 8px;
  }

  .city {
    font-size: 20px;
  }

  .humidity {
    font-size: 14px;
  }

  .temperature {
    font-size: 36px;
  }
}

@media (max-width: $screen-sm) {
  .city,
  .weather {
    font-size: 16px;
  }

  .humidity {
    font-size: 12px;
  }
}
</style>
