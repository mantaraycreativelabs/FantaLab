<template>
  <transition name="fade">
    <div v-if="show" class="custom-modal-container" >
      <div :class="customModalContentClasses" class="custom-modal-content">
        <div
          class="modal-header d-flex justify-between align-items-center mb-3"
        >
          <div class="modal-title text-uppercase text-orange fw-bold">
            <slot name="title">Modal Title</slot>
          </div>
          <button
            class="ms-auto bg-transparent border-0 fs-24 text-secondary"
            @click="closeModal"
          >
            ✕
          </button>
        </div>
        <slot name="body" />
      </div>
    </div>
  </transition>
</template>

<script setup>
const props = defineProps({
  customModalContentClasses: {
    type: String,
    default: "",
  },
});
const show = defineModel();
const emit = defineEmits(["update:modelValue"]);

function closeModal() {
  show.value = false;
}

useHead({
  bodyAttrs: {
    class: computed(() => {
      if (show.value) return "overflow-hidden";

      return "";
    }),
  },
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.custom-modal-container {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.custom-modal-content {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.persona-modal-content {
  background-color: var(--bs-floral-white);
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 1200px!important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.width-modal-relazioni{
  max-width: 650px!important;
}
</style>
