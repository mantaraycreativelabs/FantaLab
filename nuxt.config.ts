// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css:[
    '~/assets/scss/main.scss'
  ],
  modules: ['usebootstrap','@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt'],
  plugins: ['./app/plugins/fetch.js'],
  runtimeConfig: {
    // Le chiavi qui dentro sono accessibili solo lato server (sicure)
    rapidApiKey: process.env.RAPIDAPI_KEY || 'IL_TUO_TOKEN_DI_RAPIDAPI_QUI',
    public: {}
  }
})