<template>
  <div class="d-flex flex-column vw-100 bg-prussian-blue vh-100 p-3">
    <div class="d-flex flex-column align-items-center justify-content-center w-sm-50 mx-auto mt-5">
        <img
          src="/LogoMantaray.png"
          alt="Login Background"
          class="logo-img"
        />
    </div>
    <div class="d-flex flex-column w-sm-25 mx-auto mt-5">
          <div class="width-fit-content">
            <span class="fs-26 lh-38 fw-700 text-primary underlined"
              >Login</span
            >
          </div>

          <BaseInput
            class="mt-4"
            v-model="form.email"
            :required="true"
            label="Utente"
            name="utente"
            inputClasses="bg-neutral-light"
            id="login-username"
            placeholder="Inserisci email"
          >
          </BaseInput>

          <BaseInput
            class="mt-4"
            v-model="form.password"
            :required="true"
            label="Password"
            name="password"
            inputClasses="bg-neutral-light"
            id="login-password"
            :type="inputType"
            placeholder="Inserisci password"
          >
            <template #icon>
              <i
                @click="togglePasswordVisible()"
                :class="{
                  'text-primary': inputType === 'text',
                  'text-neutral-mid': inputType !== 'text',
                }"
                class="pointer fs-3 bi bi-eye-fill"
              ></i>
            </template>
          </BaseInput>

          <NuxtLink
            to="/requestResetPassword"
            class="ms-auto text-decoration-none text-primary pass-box pointer mt-2"
            >Password dimenticata?</NuxtLink
          >

          <div
            class="d-flex align-items-center justify-content-center box-login-btn mt-5"
          >
            <BaseButton
              class="pointer text-white border-0 py-2 px-4 w-50 fs-20 fw-700"
              id="login-button"
              :isLoading="isLoading"
              
              :class="{
                disabled: !form.email || !form.password ,
              }"
              >Entra</BaseButton
            >
          </div>
          <div class="d-flex align-items-center fs-16 fw-400 lh-24 nuova-diocesi-box mt-3">
            <label for="privacy" class="ms-2 w-100 text-center text-subtitle">
              Sei una nuovo utente,
              <nuxt-link
                :to="'/registrazione'"
                class="text-primary text-decoration-none fw-600"
              >
                clicca qui
              </nuxt-link>
              per registrarti
            </label>
          </div>
        </div>
  </div>
</template>
<script setup>
const authComposables = useAuth();
const { addAlert } = useAlert();
const userStore = useUserStore();
const router = useRouter();
const inputType = ref("password");
const isLoading = ref(false);
const form = reactive({
  email: "",
  password: "",
  privacy: false,
});

function togglePasswordVisible() {
  inputType.value = inputType.value === "password" ? "text" : "password";
}



</script>
<style scoped lang="scss">
  @import "bootstrap/scss/functions";
  @import "bootstrap/scss/variables";
  @import "bootstrap/scss/mixins";

    .logo-img{
      width: 35%;
    }

    .w-sm-50{
      width: 50%;
    }

    .w-sm-25{
      width: 25%;
    }

    @include media-breakpoint-down(lg) {

        .logo-img{
          width: 50%;
        }

        .w-sm-50{
          width: 100%;
        }

        .w-sm-25{
          width: 100%;
        }


    }
</style>