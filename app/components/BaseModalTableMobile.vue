<template>
  <transition name="fade">
    <div v-if="show" class="custom-modal-container" @click.self="closeModal">
      <div :class="customModalContentClasses" class="custom-modal-content d-flex flex-column">
        
        <div
          class="modal-header d-flex justify-content-end align-items-start mb-1 w-100"
        >
          <button
            class="ms-auto bg-transparent border-0 fs-20 text-secondary"
            @click="closeModal"
          >
            ✕
          </button>
        </div>
        <div class="w-100">
            <slot name="body" />
        </div>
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
  padding: 10px;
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

@media screen and (max-width: 992px) {
    .width-modal-relazioni{
      max-width: 350px!important;
    }
}



</style>
