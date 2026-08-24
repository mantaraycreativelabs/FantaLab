<template>
  <div class="d-flex flex-column flex-sm-row bg-floral-white min-vh-100">
    <ClientOnly >
      <div class="d-flex py-2 px-3 p-lg-5 content w-100">
        <slot></slot>
      </div>
      <BaseAlert ref="alertRef" />
    </ClientOnly>
  </div>
</template>

<script setup>

const config = useRuntimeConfig();
const alertRef = ref(null);
const userStore = useUserStore();
const nuxtApp = useNuxtApp()
const pwa = nuxtApp.$pwa;
const showPwaBanner = ref(false);
const installPrompt = ref(null);
const isMobileUA = ref();
const isSmallScreen = ref();
const showIosPrompt = ref(false);
const userAgent = ref();
const browserIos = ref();


onMounted(()=>{
  
})

provide(
  "addAlert",
  (
    message,
    type = "success",
    duration = config.public.DEFAULT_BASE_ALERT_DURATION
  ) => {
    alertRef.value?.addAlert(message, type, duration);
  }
);



</script>

<style scoped lang="scss">
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";

@include media-breakpoint-up(lg) {
  .content {
    margin-left: 300px;
    min-height: 100vh;
    background-color: var(--bs-floral-white);
    overflow-x: auto;
  }
}


@media screen and (max-width: 992px) {
  .content{
    padding-top: 3rem!important;
    padding-left: 0rem!important;
    padding-right: 0rem!important;
  }
}


</style>