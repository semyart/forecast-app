<template>
  <div class="weather-header">
    <div class="segment-control">
      <button
        :class="['segment-button', { active: mode === 'main' }]"
        @click="setMode('main')"
      >
        Главная
      </button>
      <button
        :class="['segment-button', { active: mode === 'week' }]"
        @click="setMode('week')"
      >
        Погода за неделю
      </button>
    </div>
    <div class="select">
      <button
        :class="['select-btn', { open: showSelect }]"
        @click="showSelect = !showSelect"
      >
        {{ citiesName[currentCity] }}
        <Chevron class="chevron-icon" />
      </button>
      <ul :class="['select-list', { show: showSelect }]">
        <li
          v-for="item in cities"
          :key="item"
          v-show="item !== currentCity"
          @click="selectItem(item)"
        >
          <button class="select-item">
            {{ citiesName[item] }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { CitiesTypeValues, WeatherViewMode } from "@/types/forecast";
import { ref } from "vue";
import Chevron from "~icons/icon/chevron.svg";
import { useForecastStore } from "@/stores/forecast";
import { storeToRefs } from "pinia";
import { citiesName } from "@/constants";

const { cities, currentCity } = storeToRefs(useForecastStore());

const mode = defineModel<WeatherViewMode>();

const setMode = (curMode: WeatherViewMode) => {
  mode.value = curMode;
};

const showSelect = ref(false);

const selectItem = (item: CitiesTypeValues) => {
  currentCity.value = item;
  showSelect.value = false;
};
</script>

<style scoped lang="scss">
.weather-header {
  display: flex;
  justify-content: space-between;
}

.segment-control {
  border-radius: 8px;
  background-color: $white-10;
  width: fit-content;
}

.segment-button {
  padding: 10px 16px;
  color: $white-40;
  font-weight: 500;
  font-size: 22px;

  &.active {
    color: $white;
  }

  &:not(:last-child) {
    border-right: 1px solid $white-20;
  }
}

.select {
  position: relative;
}

.chevron-icon {
  transition: transform 0.3s ease;
}

.select-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: $white-10;

  &.open {
    .chevron-icon {
      transform: rotate(-90deg);
    }
  }
}

.select-list {
  background: #1a669c;
}

.select-list,
.select-btn {
  width: 246px;
  border-radius: 8px;
}

.select-btn,
.select-item {
  padding: 10px 16px;
  font-weight: 500;
  line-height: 120%;
  font-size: 22px;
  color: $white;
  text-align: start;
}

.select-list {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 12px);
  visibility: hidden;
  overflow: hidden;
  opacity: 0;
  transform: opacity 0.3s ease, visibility 0s ease 0.3s;

  &.show {
    visibility: visible;
    opacity: 1;
    transition: opacity 0.3s ease, visibility 0s ease 0s;
  }
}

.select-item {
  width: 100%;
  background-color: $white-10;
  &:hover {
    background-color: $white-20;
  }
}

@media (max-width: $screen-md) {
  .select-btn,
  .select-item,
  .segment-button {
    padding: 8px 12px;
    font-size: 16px;
  }

  .select {
    width: 30%;
  }

  .select-list,
  .select-btn {
    width: 100%;
  }
}

@media (max-width: $screen-sm) {
  .weather-header {
    flex-direction: column;
    gap: 12px;
  }

  .select {
    width: 100%;
  }
}
</style>
