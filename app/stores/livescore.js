import { defineStore } from 'pinia'

export const useLivescoreStore = defineStore('livescore', {
  state: () => ({
    matches: [],
    loading: false,
    error: null,
    pollingInterval: null
  }),

  actions: {
    // Recupera i dati dalla NOSTRA rotta server interna
    async fetchLiveResults() {
      this.loading = true
      try {
        // Chiamata alla rotta server interna (sicura ed economica!)
        const data = await $fetch('/api/livescore')
        
        // API-Football restituisce i match dentro l'array 'response'
        if (data && data.response) {
          this.matches = data.response
        }
        this.error = null
      } catch (err) {
        this.error = 'Errore durante l\'aggiornamento dei risultati.'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    // Avvia il controllo automatico ogni 65 secondi quando l'utente è sulla pagina
    startLivePolling() {
      // Facciamo subito un primo fetch
      this.fetchLiveResults()
      
      // Impostiamo l'intervallo a 65 secondi (leggermente sopra il maxAge della cache)
      this.pollingInterval = setInterval(() => {
        this.fetchLiveResults()
      }, 65000)
    },

    // Ferma il polling quando l'utente cambia pagina per risparmiare risorse
    stopLivePolling() {
      if (this.pollingInterval) {
        clearInterval(this.pollingInterval)
        this.pollingInterval = null
      }
    }
  }
})