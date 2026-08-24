<template>
  <ClientOnly>
    <BaseAlert ref="alertRef" />
    <slot></slot>
  </ClientOnly>
</template>

<script setup>
const alertRef = ref(null);
const config = useRuntimeConfig();


provide(
  "addAlert",
  (
    message,
    type = "success",
    duration = config.public.DEFAULT_BASE_ALERT_DURATION
  ) => {
    alertRef.value?.addAlert(message, type, duration);
  }
);
</script>

<style scoped lang="scss">
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";

@include media-breakpoint-up(lg) {
  .content {
    margin-left: 300px;
    min-height: 100vh;
  }
}
</style>