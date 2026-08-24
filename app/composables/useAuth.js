import { useNuxtApp } from "#app";
import { useUserStore } from "#imports";

export function useAuth() {
  const doLogin = async (form) => {
    const response = await useNuxtApp().$customFetch(
      "/auth/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      },
      false
    );

    const data = await response.json();

    return { response, data };
  };

  const doLogout = async (form) => {
    const router = useRouter();
    const userStore = useUserStore();
    const token = userStore.token;
    
    const response = await useNuxtApp().$customFetch("/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    delete_cookie("policoro-userStore");
    localStorage.removeItem("policoro-userStore");
    localStorage.removeItem("user");
    
    window.location.href = "/login";
    return { response, data };
  };

  const requestResetPassword = async (email) => {
    const response = await useNuxtApp().$customFetch(
      "/auth/richiesta-reset-password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
        }),
      }
    );

    const data = await response.json();
    return { response, data };
  };

  const resetPassword = async (token,pass) => {
    let objReset = {};
    objReset.token = token;
    objReset.password = pass;
    
    const response = await useNuxtApp().$customFetch(
      "/auth/reset-password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(objReset),
      }
    );

    const data = await response.json();
    return { response, data };
  };

  /*const verifyCaptcha = async (token) => {
    const response = "";
    const response = await useNuxtApp().$customFetch(
      "/api/private/auth/verifycaptcha",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token,
        }),
      }
    );

    const data = await response.json();
    return { response, data };
  };*/

  function delete_cookie(name) {
    document.cookie =
      name + "=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
  }

  return {
    doLogin,
    doLogout,
    requestResetPassword,
    resetPassword
  };
}
