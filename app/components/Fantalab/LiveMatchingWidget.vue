<!-- components/LiveMatchesWidget.vue -->
<template>
  <div class="bg-card-dark p-4 rounded-4 border border-secondary-dark">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="font-display fw-700 text-cyan-electric m-0 text-sm tracking-wider uppercase">
        Punteggi in Diretta
      </h4>
      <span v-if="livescoreStore.loading" class="spinner-border spinner-border-sm text-cyan-electric"></span>
      <span v-else class="badge bg-danger animate-pulse font-sans text-xs">LIVE</span>
    </div>

    <!-- Lista Partite -->
    <div class="space-y-2" v-if="livescoreStore.matches.length > 0">
      <div 
        v-for="match in livescoreStore.matches" 
        :key="match.fixture.id"
        class="d-flex justify-content-between align-items-center bg-dark-ocean p-3 rounded-3 mb-2"
      >
        <!-- Squadre -->
        <div class="d-flex flex-column gap-1 text-start">
          <span class="fw-500 text-sm">{{ match.teams.home.name }}</span>
          <span class="fw-500 text-sm">{{ match.teams.away.name }}</span>
        </div>

        <!-- Risultato e Minuto -->
        <div class="text-end">
          <div class="font-display fw-700 text-white text-md">
            {{ match.goals.home }} - {{ match.goals.away }}
          </div>
          <div class="text-xs text-slate-muted fw-600">
            {{ match.fixture.status.elapsed }}'
          </div>
        </div>
      </div>
    </div>

    <!-- Nessun match in corso -->
    <div v-else class="text-center py-4 text-slate-muted text-sm fw-400">
      Nessuna partita in corso in questo momento.
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useLivescoreStore } from '~/stores/livescore'

const livescoreStore = useLivescoreStore()

// Avvia il polling quando il componente entra nella schermata
onMounted(() => {
  livescoreStore.startLivePolling()
})

// Pulisce l'intervallo quando l'utente esce dalla pagina
onBeforeUnmount(() => {
  livescoreStore.stopLivePolling()
})
</script>

<style scoped>
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
}
</style>