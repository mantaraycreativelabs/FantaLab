<template>
  <div class="toast-container position-fixed bottom-0 end-0 p-3">
    <div
      v-for="(alert, index) in alerts"
      :key="index"
      class="toast show align-items-center text-white border-0"
      :class="`bg-${alert.type}`"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="d-flex p-2">
        <div class="toast-body">
          {{ alert.message }}
        </div>
        <button
          type="button"
          class="btn-close btn-close-white me-2 m-auto"
          @click="removeAlert(index)"
        ></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRuntimeConfig } from "#app";
import { ref } from "vue";

const alerts = ref([]);
const config = useRuntimeConfig();

const addAlert = (
  message,
  type = "success",
  duration = config.public.DEFAULT_BASE_ALERT_DURATION
) => {
  const index = alerts.value.length;
  alerts.value.push({ message, type });
  setTimeout(() => removeAlert(index), duration);
};

const removeAlert = (index) => {
  alerts.value.splice(0, 1);
};

// Esportiamo la funzione per poterla usare globalmente
defineExpose({ addAlert });
</script>

<style scoped>
.toast-container {
  z-index: 1050;
}
</style>
