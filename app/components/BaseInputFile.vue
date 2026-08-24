<template>
  <div
    v-if="selectedFile?.name && modelValue !== null"
    class="d-flex flex-column gap-2 mt-4"
  >
    <div class="d-flex align-items-center gap-3 mb-2">
      <i class="bi bi-file-earmark-text fs-24 text-primary-brand"></i>
      <span class="fw-500">{{ selectedFile?.name }}</span>
      <i
        class="pointer bi bi-x fs-24 text-danger"
        @click="selectedFile = null"
      ></i>
    </div>
  </div>
  <div class="file-input-container" v-else>
    <h5 v-if="label" class="input-label fw-700 mb-2">
      {{ label }}
      <span class="text-primary-brand" v-if="required">*</span>
    </h5>

    <slot name="hint"></slot>
    <div class="file-input-wrapper">
      <label :for="id" class="custom-file-label">
        <span class="custom-file-btn"><slot></slot></span>
        <input
          :id="id"
          type="file"
          :disabled="disabled"
          :accept="accept"
          @change="handleFileChange"
          class="file-input"
        />
      </label>
      <span v-if="$slots.icon" class="input-icon">
        <slot name="icon"></slot>
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, default: "" },
  required: { type: Boolean, default: false },
  disabled: {type:Boolean,default:false},
  accept: { type: String, default: "*" },
  modelValue: { type: Object, default: null }, // opzionale
});

const emit = defineEmits(["update:modelValue", "change"]);

const selectedFile = ref(props.modelValue);

// Se modelValue viene usato esternamente, aggiorna lo stato interno
watch(
  () => props.modelValue,
  (newVal) => {
    selectedFile.value = newVal;
  }
);

const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const base64 = await toBase64(file);

  const fileInfo = {
    name: file.name,
    type: file.type,
    size: file.size,
    lastModified: file.lastModified,
    base64,
    file,
  };

  selectedFile.value = fileInfo;

  // Se è stato usato v-model
  emit("update:modelValue", fileInfo);
  // Sempre emettiamo anche un evento 'change'
  emit("change", fileInfo);
};

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });
</script>

<style scoped>
.file-input-container {
  display: flex;
  flex-direction: column;
}

.input-label {
  font-size: 16px;
  color: #222;
}

.custom-file-label:has(> input[type="file"]:disabled) {
    cursor: default;
    opacity: 0.5;
}

input[type="file"]:disabled{
   cursor: default;
   opacity: 0.5;
}

.file-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  font-size: 1rem!important;
}

.custom-file-label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.custom-file-btn {
  background-color: var(--bs-primary);
  color: white;
  border-radius: 24px;
  padding: 10px 15px;
  font-weight: 600;
  font-size: 15px;
  box-shadow: 0 4px 16px #e95c1a22;
  margin-right: 12px;
  transition: background 0.2s;
  border:none;
}

.file-input {
  display: none;
}

.input-icon {
  margin-left: 8px;
}
</style>
