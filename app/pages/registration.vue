<template>
  <div class="d-flex flex-column vw-100 bg-prussian-blue p-3">
    <div class="d-flex flex-column align-items-center justify-content-center w-sm-50 mx-auto mt-5">
        <img
          src="/LogoMantaray.png"
          alt="Login Background"
          class="logo-img"
        />
    </div>
    <div class="d-flex flex-column w-sm-50 mx-auto mt-5">
          <div class="d-flex flex-row justify-content-start justify-content-lg-center w-100">
            <span class="fs-26 lh-38 fw-700 text-primary underlined-full"
              >Creazione account</span
            >
          </div>
          <div class="d-flex flex-row flex-wrap justify-content-lg-around justify-content-start mx-auto mt-5 gap-2">
            <BaseInput
                class="col-12 col-sm-5"
                v-model="form.nome"
                :required="true"
                label="Nome"
                name="utente"
                inputClasses="bg-neutral-light"
                id="login-username"
                placeholder="Inserisci nome"
            >
            </BaseInput>

            <BaseInput
                class="col-12 col-sm-5"
                v-model="form.cognome"
                :required="true"
                label="Cognome"
                name="utente"
                inputClasses="bg-neutral-light"
                id="login-username"
                placeholder="Inserisci cognome"
            >
            </BaseInput>

            <BaseInput
                class="mt-4 col-12 col-sm-5"
                v-model="form.username"
                :required="true"
                label="Nome Utente"
                name="utente"
                inputClasses="bg-neutral-light"
                id="login-username"
                placeholder="Inserisci nome utente"
            >
            </BaseInput>

            <BaseInput
                class="mt-4 col-12 col-sm-5"
                v-model="form.email"
                :required="true"
                label="Email"
                name="utente"
                inputClasses="bg-neutral-light"
                id="login-username"
                placeholder="Inserisci email"
            >
            </BaseInput>

            <BaseInput
                class="mt-4 col-12 col-sm-5"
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

            <BaseInput
                class="mt-4 col-12 col-sm-5"
                v-model="form.passwordRepeat"
                :required="true"
                label="Ripeti password"
                name="password"
                inputClasses="bg-neutral-light"
                id="login-password"
                :type="inputType"
                placeholder="Ripeti password"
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

          </div>

          <div
            class="d-flex align-items-center justify-content-center box-login-btn mt-5"
          >
            <BaseButton
              class="pointer text-white border-0 py-2 px-4 w-50 fs-20 fw-700"
              id="login-button"
              :isLoading="isLoading"
              
              :class="{
                disabled: !form.email || !form.password || !form.cognome ||
                 !form.nome || !form.username || !form.passwordRepeat || !form.privacy  ,
              }"
              >Registrati</BaseButton
            >
          </div>
          <div class="d-flex align-items-center fs-16 fw-400 lh-24 nuova-diocesi-box mt-3">
            <label for="privacy" class="ms-2 w-100 text-center text-subtitle">
              Hai già un account registrato?
              <nuxt-link
                :to="'/registrazione'"
                class="text-primary text-decoration-none fw-600"
              >
                Clicca qui
              </nuxt-link>
              per andare alla pagina di login.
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
const form = ref({
  nome:"",
  cognome:"",
  username:"",  
  email: "",
  password: "",
  passwordRepeat:"",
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
      width: 20%;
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