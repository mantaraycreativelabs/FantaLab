<template>
  <div class="input-container textarea-container">
    <!-- Label -->
    <h5 :for="id" v-if="label" class="input-label fs-16 fw-700">
      {{ label }}
      <span class="text-primary-brand" v-if="required">*</span>
    </h5>

    <slot name="hint"></slot>

    <!-- Textarea Field -->
    <div class="input-wrapper mt-2">
      <textarea
        :id="id"
        :name="name"
        :placeholder="placeholder"
        v-model="model"
        class="input-field"
        :class="inputClasses"
        :readonly="readonly==true"
        :inputmode="numericText ? 'numeric' : undefined"
        :pattern="numericText ? '[0-9]*' : undefined"
        @input="onInput"
      ></textarea>

      <!-- Slot per Icona (se serve) -->
      <span v-if="$slots.icon" class="input-icon">
        <slot name="icon"></slot>
      </span>
    </div>
  </div>
</template>

<script setup>
const model = defineModel();

const props = defineProps({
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
  numericText: {
    type: Boolean,
    default: false,
  },
});

function onInput(event) {
  if (props.numericText) {
    model.value = event.target.value.replace(/\D/g, "");
  }
}
</script>

<style lang="scss" scoped>
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";


.input-container {
  display: flex;
  flex-direction: column;
}

.input-field {
  padding: 24px;
  border: none;
  border-radius: 24px;
  width: 100%;
  resize: vertical;
  min-height: 35px;
  height: 90px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  right: 25px;
  top: 16px;
  display: flex;
  align-items: center;
}

@include media-breakpoint-down(sm){
    .input-field {
      height: 70px;
    }
}


</style>
