<template>
  <div
    v-if="isLoading"
    class="d-flex flex-wrap gap-3 mt-4 placeholder-wave placeholder-glow"
  >
    <div
      v-for="(width, index) in fakeList"
      :key="index"
      class="placeholder rounded-pill bg-secondary"
      :style="`width: ${width}px; height: ${height}px;`"
    ></div>
  </div>
</template>

<script setup>
const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  fakeList: {
    type: Array,
    default: [],
  },
  height: {
    type: String,
    default: "38",
  },
});
</script>
