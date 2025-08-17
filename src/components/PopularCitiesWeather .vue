<template>
  <section class="popular-cities-weather" v-if="mappedForecast">
    <div class="title-block">
      <h2 class="title">Погода в популярных городах</h2>
      <Tooltip>
        <template #trigger>
          <div class="tooltip-btn"><IconQuestion class="tooltip-icon" /></div>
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
  gap: 20px;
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

@media (max-width: $screen-lg) {
  .popular-cities-weather {
    gap: 20px;
  }

  .cities {
    flex-wrap: wrap;
  }

  .city {
    flex: 0 0 calc((100% - 40px) / 3);
  }
}

@media (max-width: $screen-sm) {
  .cities {
    gap: 16px;
  }

  .city {
    flex: 0 0 calc((100% - 16px) / 2);
  }

  .title {
    display: inline;
    margin-right: 8px;
    font-size: 24px;
  }

  .title-block {
    display: inline-block;
  }

  .tooltip-btn {
    width: 24px;
    height: 24px;
  }

  .tooltip-icon {
    width: 16px;
    height: 16px;
  }
}
</style>
