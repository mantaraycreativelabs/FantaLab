import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
  state: () => ({
    id: 0,
    nome: "",
    cognome: "",
    email: "",
    accessToken: null,
    codiceICSC: null,
    incarichi: null,
    tipoUtenza: "",
    datadinascita: null,
    codiceFiscale: "",
    idFotoProfilo: "",
    urlFotoProfilo:"",
    tutoraggio: null,
    monitors: null,
    finestraAdesione: null,
    apiCallFilters:null,
  }),
  actions: {
    setToken(accessToken) {
      this.accessToken = accessToken;
    },
    getToken() {
      return this.accessToken;
    },
    getUrlFotoProfilo() {
      return this.urlFotoProfilo;
    },
    setUrlFotoProfilo(urlFotoProfilo) {
      this.urlFotoProfilo = urlFotoProfilo;
    },
    getIdImg() {
      return this.idFotoProfilo;
    },
    setIdImg(idFotoProfilo) {
      this.idFotoProfilo = idFotoProfilo;
    },
    clearTokens() {
      this.accessToken = null;
    },
    logout() {
      this.clearTokens();
    },
    getUser() {
      return {
        id: this.id,
        nome: this.nome,
        cognome: this.cognome,
        email: this.email,
        codiceICSC: this.codiceICSC,
        incarichi: this.incarichi,
        datadinascita: this.datadinascita,
        codiceFiscale: this.codiceFiscale,
        tipoUtenza: this.tipoUtenza,
        idFotoProfilo: this.idFotoProfilo,
        urlFotoProfilo: this.urlFotoProfilo,
        tutoraggio: this.tutoraggio,
        monitors: this.monitors,
        finestraAdesione: this.finestraAdesione,
        apiCallFilters: this.apiCallFilters,
      };
    },
    setUser(user) {
      this.id = user.id;
      this.nome = user.nome;
      this.cognome = user.cognome;
      this.email = user.email;
      this.accessToken = user.accessToken;
      this.datadinascita = user.dataNascita;
      this.tipoUtenza = user.tipoUtenza;
      this.codiceFiscale = user.codiceFiscale;
      this.codiceICSC = user.codiceICSC;
      this.incarichi = user.incarichi;
      this.idFotoProfilo = user.idFotoProfilo;
      this.urlFotoProfilo = user.urlFotoProfilo;
      this.tutoraggio = user.tutoraggio;
      this.monitors = user.monitors;
      this.finestraAdesione = user.finestraAdesione;
      this.apiCallFilters = user.apiCallFilters;
    },

    isAuthenticated() {
      if (this.accessToken !== null) {
        return true;
      }
      return false;
    },
    isAdministrator() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if ((this.incarichi[i].ruolo?.id == config.public.ID_ADMINISTRATOR_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_ADMINISTRATOR_SEGRETERIA_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_ADMINISTRATOR_INECOOP_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_COORDINATORE_NAZIONALE_ROLE)) return true;
      }
      return false;
    },
    isTutor() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if (this.incarichi[i].ruolo?.id == config.public.ID_TUTOR_ROLE) return true;
      }
      return false;
    },
    isReferenteFormatoreRegionale() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if (this.incarichi[i].ruolo?.id == config.public.ID_REF_FORM_REG_ROLE) return true;
      }
      return false;
    },

    isDiocesi() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if (this.incarichi[i].ruolo?.id == config.public.ID_DIOCESI_ROLE) return true;
      }
      return false;
    },

    isSenior() {
      const config = useRuntimeConfig();

      for (let i = 0; i < this.incarichi?.length; i++) {
        if (this.incarichi[i].ruolo?.id == config.public.ID_SENIOR_ROLE)
          return true;
      }
      return false;
    },

    isConsulting() {
      const config = useRuntimeConfig();
      
      for (let i = 0; i < this.incarichi?.length; i++) {
        if ((this.incarichi[i].ruolo?.id == config.public.ID_PSL_DIOCESANO_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_PG_DIOCESANO_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_CARITAS_DIOCESANO_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_RSPP_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_RLS_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_RESP_PRIVACY_ROLE) || 
            (this.incarichi[i].ruolo?.id == config.public.ID_FORMAZIONE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_FILIERE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_CONSULTAZIONE_ROLE)) return true;
      }
      return false;
    },

    isAnimatore() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if ((this.incarichi[i].ruolo?.id == config.public.ID_ANIMATORE_PRIMO_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_ANIMATORE_SECONDO_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_ANIMATORE_TERZO_ROLE) ) return true;
      }
      return false;
    },

    isRegionale() {
      const config = useRuntimeConfig();
      for (let i = 0; i < this.incarichi?.length; i++) {
        if ((this.incarichi[i].ruolo?.id == config.public.ID_REF_REGIONALE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_COORDINATORE_REGIONALE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_DIRETTORE_REGIONALE_ROLE) || 
            (this.incarichi[i].ruolo?.id == config.public.ID_PSL_REGIONALE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_PG_REGIONALE_ROLE) ||
            (this.incarichi[i].ruolo?.id == config.public.ID_CARITAS_REGIONALE_ROLE)) return true;
      }
      return false;
    },

    logout() {
      this.clearTokens();
      localStorage.removeItem('user');
      window.location.href = "/";
    },

  },
  persist: {
    storage: piniaPluginPersistedstate.localStorage(),
  }
});
