<script setup lang="ts">
import WeatherPage from "@/pages/WeatherPage.vue";
</script>

<template>
  <main class="main">
    <div class="container">
      <WeatherPage />
    </div>
  </main>
</template>

<style scoped lang="scss">
.main {
  padding: 40px 0;
  flex: 1;
  background: linear-gradient(116.21deg, #052652 -3.25%, #2d9cdb 107.37%);
}

@media (max-width: $screen-sm) {
  .main {
    padding: 20px 0;
  }
}
</style>
