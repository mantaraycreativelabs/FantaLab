<template>
  <BaseModal v-model="show" customModalContentClasses="m-4">
    <template #title>
      <span class="text-trasform text-primary-brand fw-600">Policoro APP</span>
    </template>
    <template #body>
      <div class="d-flex flex-column" v-if="!props.iosPrompt">
        <div class="d-flex flex-row align-items-center">
          <div class="bg-transparent border-primary text-primary w-25">
            <img class="width80" src="/policoro_favicon.png" alt="Policoro APP" />
          </div>
          <span>Vuoi installare questa app sul tuo dispositivo?</span>
        </div>
        
        <div
          class="mt-4 d-flex align-items-center justify-content-center gap-3 mt-4"
        >
          <BaseButton
            class="bg-transparent border-primary text-primary"
            @click="dismissBanner()"
            >Annulla</BaseButton
          >
          <BaseButton
            :isLoading="isLoading"
            class="bg-primary text-white border-0"
            @click="triggerInstall()"
            >Installa</BaseButton
          >
        </div>
      </div>
      <div class="d-flex flex-column" v-else>
        <div class="d-flex flex-row align-items-center">
          <div class="bg-transparent border-primary text-primary w-25">
            <img class="width80" src="/policoro_favicon.png" alt="Policoro APP" />
          </div>
          <div class="text-title w-75 d-flex flex-column gap-1 fs-16">
              <span>Per installare l'app su dispositivi mobile Apple: </span>
              <div class="d-flex flex-column" v-if="props.browserIos=='Safari'">
                <span>Premi <i class="bi bi-three-dots ms-2 me-2"></i> in basso a destra e dopo clicca su<i class="bi bi-box-arrow-up ms-2 me-2"></i> <strong>"Condividi"</strong></span>
                <span>Clicca su "Visualizza altro" e poi su <i class="bi bi-plus-square ms-2 me-2"></i><strong>"Aggiungi alla schermata Home"</strong>.</span>
              </div>
              <div class="d-flex flex-column" v-else>
                <span>Premi il tasto <i class="bi bi-box-arrow-up ms-2 me-2"></i><strong>"Condividi"</strong> in alto a destra accanto la barra di ricerca del browser.</span>
                <span>Clicca su "Visualizza altro" e poi su <i class="bi bi-plus-square ms-2 me-2"></i><strong>"Aggiungi alla schermata Home"</strong>.</span>
              </div>
          </div>
        </div>
        <div
          class="mt-4 d-flex align-items-center justify-content-center gap-3 mt-4"
        >
        <BaseButton
            :isLoading="isLoading"
            class="bg-primary text-white border-0"
            @click="dismissIosBanner()"
            >Ho capito</BaseButton
          >
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
const installPrompt = ref(null);
const show = defineModel();
const emit = defineEmits(["update:modelValue", "onDelete","installPWA"]);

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
  install:{
    type: Object,
    required: true
  },
  iosPrompt:{
    type: Boolean,
    default: false,
  },
  browserIos:{
    type: Object,
    default: "Safari",
  },
});

installPrompt.value = props.install;

// 2. Funzione attivata dal click sul tuo pulsante
const triggerInstall = async () => {
  if (!installPrompt.value) return

  // Mostra finalmente il banner nativo del browser
  installPrompt.value.prompt()

  // Attendi la risposta dell'utente (se ha accettato o rifiutato)
  const { outcome } = await installPrompt.value.userChoice
  

  // Svuota la variabile, l'evento non può essere riutilizzato
  installPrompt.value = null;
  emit("installPWA",installPrompt)
  show.value = false;
}

const dismissBanner = () => {
  installPrompt.value = null;
  emit("installPWA",installPrompt);
  show.value = false;
}

const dismissIosBanner = () => {
  installPrompt.value = null;
  // Salviamo nel browser che l'utente ha chiuso il banner per non mostrarlo sempre
  localStorage.setItem('pwa_ios_dismissed', 'true');
  emit("installPWA",installPrompt);
  show.value = false;
}



</script>
<style lang="scss" scoped>

.width80{
  width: 80%;
}

.ios-icon {
  font-size: 1.2rem;
  font-weight: bold;
  color: #007aff; /* Il classico blu Apple */
}

</style>