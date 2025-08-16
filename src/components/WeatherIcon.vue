<template>
  <component :is="icons[type]" :width :height />
</template>

<script lang="ts" setup>
import IconCloud from "~icons/icon/cloud.svg";
import IconRain from "~icons/icon/rain.svg";
import IconSun from "~icons/icon/sun.svg";
import IconWind from "~icons/icon/wind.svg";
import type { WeatherTypeValues } from "@/types/forecast";

const {
  type,
  width = 60,
  height = 60,
} = defineProps<{
  type: WeatherTypeValues;
  width?: number;
  height?: number;
}>();

const icons = {
  cloud: IconCloud,
  rain: IconRain,
  sun: IconSun,
  wind: IconWind,
} as const;
</script>
