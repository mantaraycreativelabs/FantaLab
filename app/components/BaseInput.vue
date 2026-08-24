<template>
  <div class="input-container">
    <!-- Label -->
    <h6 :for="id" v-if="label" class="input-label text-subtitle fw-700 lh-24">
      {{ label }}
      <span class="text-primary" v-if="required">*</span>
    </h6>

    <slot name="hint"></slot>

    <!-- Input Field -->
    <div :class="inputWrapperClasses">
      <input
        ref="inputRef"
        :id="id"
        :name="name"
        :type="type"
        :placeholder="placeholder"
        :readonly="readonly==true"
        v-model="model"
        class="input-field"
        :class="inputClasses"
        :inputmode="numericText ? 'numeric' : undefined"
        :pattern="numericText ? '[0-9]*' : undefined"
        @input="numericText ? (model = model.replace(/\D/g, '')) : null"
      />
      <!-- Slot per Icona -->
      <span v-if="$slots.icon" class="input-icon">
        <slot name="icon"></slot>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, defineExpose } from "vue";
const model = defineModel();

const inputRef = ref(null);
defineExpose({
  focus: () => {
    inputRef.value?.focus();
  },
});

defineProps({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  readonly: {
    type: String,
    required: false,
  },
  placeholder: {
    type: String,
    required: false,
    default: "",
  },
  type: {
    type: String,
    required: false,
    default: "text",
  },
  label: {
    type: String,
    required: false,
    default: "",
  },
  required: {
    type: Boolean,
    required: false,
    default: false,
  },
  inputClasses: {
    type: String,
    default: "bg-neutral-light h6",
  },
  inputWrapperClasses: {
    type: String,
    default: "input-wrapper mt-2",
  },

  numericText: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
.input-container {
  display: flex;
  flex-direction: column;
}

.input-field {
  padding: 16px;
  border: none;
  border-radius: 100px;
  width: 100%;
  max-height: 50px!important;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  right: 25px;
  display: flex;
  align-items: center;
}
</style>
