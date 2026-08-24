<template>
  <div class="input-container">
    <!-- Label -->
    <h6 :for="id" v-if="label" :class="labelClasses" class="input-label fw-700">
      {{ label }}
      <span class="text-primary-brand" v-if="required">*</span>
    </h6>

    <slot name="hint"></slot>

    <!-- Input Field -->
    <div class="input-wrapper mt-2">
      <span
        :id="id"
        :name="name"
        class="input-field bg-gray-mid h6"
        :class="inputClasses"
      >
        {{ text }}
      </span>
      <!-- Slot per Icona -->
      <span v-if="$slots.icon" class="input-icon">
        <slot name="icon"></slot>
      </span>
    </div>
  </div>
</template>

<script setup>
const model = defineModel();

defineProps({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },

  text: {
    type: String,
    required: false,
    default: "",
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
    default: "",
  },
  labelClasses: {
    type: String,
    default: "",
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
  border-radius: 100px;
  min-height: 59px;
  width: 100%;
  max-height: 59px;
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
