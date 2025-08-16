<template>
  <section class="popular-cities-weather" v-if="mappedForecast">
    <div class="title-block">
      <h2 class="title">Погода в популярных городах</h2>
      <Tooltip>
        <template #trigger>
          <div class="tooltip-btn"><IconQuestion /></div>
        </template>
        <template #content><div>Контент Тултипа</div></template>
      </Tooltip>
    </div>
    <div class="cities">
      <button
        v-for="city in cities"
        v-show="currentCity !== city"
        :key="city"
        class="city"
        @click="currentCity = city"
      >
        <WeatherCard
          v-if="mappedForecast[city]"
          :weather="mappedForecast[city].current.weatherType"
          :city="citiesName[city]"
          :humidity="mappedForecast[city].current.humidity"
          :temperature="mappedForecast[city].current.temperature"
        />
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { storeToRefs } from "pinia";
import WeatherCard from "./WeatherCard.vue";
import { useForecastStore } from "@/stores/forecast";
import { citiesName } from "@/constants";
import Tooltip from "@/components/Tooltip.vue";
import IconQuestion from "~icons/icon/question.svg";

const { cities, currentCity, mappedForecast } = storeToRefs(useForecastStore());
</script>

<style scoped lang="scss">
.popular-cities-weather {
  display: flex;
  flex-direction: column;
  gap: 32px;
  color: $white;
}

.title-block {
  display: flex;
  gap: 16px;
  align-items: center;
}

.title {
  font-size: 36px;
  font-weight: 600;
  line-height: 130%;
}

.cities {
  display: flex;
  gap: 37px;
}

.city {
  flex: 1 1 20%;
}

.tooltip-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 100px;
  background-color: $white-10;
}
</style>
