import { inject } from 'vue';

export function useAlert() {
    const addAlert = inject('addAlert');
    if (!addAlert) {
        console.warn('⚠️ useAlert: Il provider non è stato trovato. Assicurati che il layout abbia <BaseAlert />.');
    }
    return { addAlert };
}