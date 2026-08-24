// Questo middleware è utile per ricavare le informazioni di base del sito
export default defineNuxtRouteMiddleware(async (event) => {

    const userStore = useUserStore()
    console.log("auth: ",userStore.isAuthenticated());
    if(event.path === "/") {
        return navigateTo('/login');
        /*if(!userStore.isAuthenticated()) {
            return navigateTo('/login');
        }
        else {
            return navigateTo('/login')
        }*/
    }
    
    /*if(userStore.isAuthenticated()) {
        
        const restrictedPagesIfLogged = ['/login', '/','requestResetPassword','resetPassword','nuovaDiocesi'];
        if (restrictedPagesIfLogged.includes(event.path)) {
            return navigateTo('/login');
        }
    }*/
    
    //Se non sei autenticato non puoi vedere nulla sotto private
   /* if(!userStore.isAuthenticated()) {
        if(event.path.includes('private')) {
            return navigateTo('/')
        }
    }*/
});



