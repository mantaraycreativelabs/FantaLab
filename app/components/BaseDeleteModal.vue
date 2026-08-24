<template>
  <BaseModal v-model="show" customModalContentClasses="m-4">
    <template #title>
      <span class="text-trasform text-primary-brand fw-600">{{
        titleLabel
      }}</span>
    </template>
    <template #body>
      <div class="d-flex flex-column">
        <span>Sei sicuro di voler continuare?</span>
        <div
          class="mt-4 d-flex align-items-center justify-content-center gap-3 mt-4"
        >
          <BaseButton
            class="bg-transparent border-primary text-primary"
            @click="show = false"
            >Annulla</BaseButton
          >
          <BaseButton
            :isLoading="isLoading"
            class="bg-primary text-white border-0"
            @click="emit('onDelete')"
            >{{ continueLabel }}</BaseButton
          >
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  titleLabel: {
    type: String,
    default: "Elimina",
  },
  continueLabel: {
    type: String,
    default: "Elimina",
  },
});

const show = defineModel();
const emit = defineEmits(["update:modelValue", "onDelete"]);
</script>
