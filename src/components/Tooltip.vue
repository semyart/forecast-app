<template>
  <div class="tooltip-container" ref="container">
    <span @mouseenter="showTooltip" @mouseleave="hideTooltip">
      <slot name="trigger"></slot>
    </span>

    <div
      v-if="isVisible"
      class="tooltip"
      :style="{ bottom: `${position.bottom}px`, left: `${position.left}px` }"
    >
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, useTemplateRef } from "vue";

const container = useTemplateRef("container");

interface TooltipPosition {
  bottom: number;
  left: number;
}

const isVisible = ref(false);
const position = ref<TooltipPosition>({
  bottom: 0,
  left: 0,
});

const updatePosition = () => {
  if (!container.value) return;

  const containerRect = container.value.getBoundingClientRect();

  position.value = {
    bottom: containerRect.height + 15,
    left: containerRect.width / 2,
  };
};

const showTooltip = () => {
  isVisible.value = true;
  updatePosition();
};

const hideTooltip = () => {
  isVisible.value = false;
};
</script>

<style scoped lang="scss">
.tooltip-container {
  position: relative;
  display: inline-block;
}

.tooltip {
  position: absolute;
  z-index: 100;
  padding: 8px 12px;
  background: #2679b4;
  color: $white;
  border-radius: 4px;
  font-size: 20px;
  line-height: 120%;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  max-width: 500px;
  transform: translateX(-50%);
}

.tooltip::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border-width: 10px;
  border-style: solid;
  z-index: 2;
  border-color: #2679b4 transparent transparent transparent;
}
</style>
