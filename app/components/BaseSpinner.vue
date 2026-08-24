<template>
  <div
    v-if="!full"
    :class="classes"
    class="d-flex justify-content-center align-items-center text-primary-brand"
  >
    <div class="spinner-border" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
  <div
    v-if="full"
    class="d-flex justify-content-center align-items-center text-primary-brand full"
  >
    <div class="spinner-border" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  full: {
    type: Boolean,
    required: false,
    default: false,
  },
  classes: {
    type: String,
    required: false,
    default: "",
  },
});
</script>

<style scoped lang="scss">
.full {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  pointer-events: auto;
  background-color: rgba(0, 0, 0, 0.2);
  height: 100vh;
  z-index: 999;
  cursor: not-allowed;
}
</style>
