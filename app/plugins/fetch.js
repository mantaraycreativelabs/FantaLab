import { useUserStore } from "../stores/user";
import { showError } from "#app";

// const helperComposables = useHelpers();

export default defineNuxtPlugin((nuxtApp) => {
  const userStore = useUserStore();

  const customFetch = async (url, options = {}, handleError = true) => {
    try {
      const token = userStore.accessToken;
      if (!options.headers) {
        options.headers = {};
      }

      options.headers["custom-fetch"] = `1`;
      options["credentials"] = "include";

      if (token) {
        options.headers["Authorization"] = `Bearer ${token}`;
      }

      const config = useRuntimeConfig();
      const base_url =
        process.env.NUXT_PUBLIC_API_BASE_URL === undefined
          ? config.public.API_BASE_URL
          : process.env.NUXT_PUBLIC_API_BASE_URL;
      const response = await fetch(base_url + url, options);

      if (response.status === 401) {
        const refreshed = await requestTokenRefresh();
        if (!refreshed === false) {
          return customFetch(url, options);
        }
      }

      if (!response.ok && handleError) {
        const responseClone = response.clone();
        const res = await responseClone.json();

        showError({
          statusCode: response.status,
          message: res.message,
        });
      }

      return response;
    } catch (error) {
      console.error("Error in customFetch:", error);
      showError({ statusCode: 500, statusMessage: "Errore di rete o server" });
      throw error;
    }
  };

  const requestTokenRefresh = async () => {
    try {
      const config = useRuntimeConfig();

      const base_url =
        process.env.NUXT_PUBLIC_API_BASE_URL === undefined
          ? config.public.API_BASE_URL
          : process.env.NUXT_PUBLIC_API_BASE_URL;

      const refreshResponse = await fetch(base_url + "/auth/refresh-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (!refreshResponse.ok) {
        userStore.logout();
        return false;
      }
      const result = await refreshResponse.json();
      if (result && result.data && result.data.accessToken) {
        userStore.accessToken = result.data.accessToken;
        return true;
      }
      userStore.logout();
      return false;
    } catch (error) {
      userStore.logout();
      return false;
    }
  };

  return {
    provide: {
      customFetch,
    },
  };
});
