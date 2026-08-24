<template>
  <button
    :class="['btn baseButton', btnType, { disabled: isLoading }]"
    :disabled="isLoading || disabled"
    @click="handleClick"
  >
    <span v-if="!isLoading">
      <slot></slot>
    </span>
    <div v-else class="spinner-border spinner-border-sm" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </button>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  btnType: {
    type: String,
    default: "btn-primary",
  },
});

const emit = defineEmits(["click"]);

const handleClick = (event) => {
  if (!props.isLoading) {
    emit("click", event);
  }
};
</script>

<style scoped>
.baseButton {
  box-shadow: 0px 20px 32px 0px rgba(1, 22, 39, 0.15);
  border-radius: 100px;
  min-height: fit-content;

  span {
    padding: 10px;
  }
}
</style>
