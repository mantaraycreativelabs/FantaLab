export default defineCachedEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  
  try {
    // Interpelliamo l'endpoint live di API-Football (es. filtrando per la Serie A, ID: 135)
    // Nota: puoi rimuovere 'league=135' se vuoi i live di tutto il mondo
    const response = await $fetch('https://api-football-v1.p.rapidapi.com/v3/fixtures', {
      method: 'GET',
      query: {
        live: 'all',
        league: '135' 
      },
      headers: {
        'x-rapidapi-key': config.rapidApiKey,
        'x-rapidapi-host': 'api-football-v1.p.rapidapi.com'
      }
    })

    return response
  } catch (error) {
    console.error('Errore nel fetch del livescore:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Impossibile recuperare i dati in tempo reale.',
    })
  }
}, {
  // CONFIGURAZIONE DELLA CACHE DI NITRO
  name: 'livescore-cache',
  maxAge: 60, // La cache scade dopo 60 secondi (1 minuto). In questo minuto l'API esterna NON viene toccata.
  getKey: () => 'serie-a-live' // Chiave statica della cache
})