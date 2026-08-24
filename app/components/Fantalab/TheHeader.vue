<template>
  <header class="site-header">
    <div class="">
      <nav class="d-flex flex-row align-items-center justify-content-between py-2">
        <NuxtLink to="/" class="header-logo">
          <div class="d-flex flex-row">
              <img class="logo-img" src="/LogoMantaray_notext.png" alt="Mantaray Fantacalcio" />
              <div class="d-flex flex-column ms-3 justify-content-center align-items-center">
                <h1 class="text-subtitle font-display fw-700 m-0 title-logo-mob">MANTARAY</h1>
                <h3 class="text-primary font-display fw-700 m-0 subtitle-logo-mob">FANTACALCIO</h3>
              </div>
          </div>
          
        </NuxtLink>

        <div class="d-xl-flex d-none flex-row align-items-center">
          <NuxtLink to="/login" class="login-link fs-18 btn btn-active-transparent"> Login</NuxtLink>
          <NuxtLink to="/registration" class="btn btn-active-primary ms-5 me-3 fs-18">Registrati</NuxtLink>
        </div>
        <div class="d-flex d-xl-none flex-row align-items-center">
          <NuxtLink to="/login" class="login-link"><i class="bi bi-person-fill fs-28 text-primary"></i></NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";

.site-header {
  position: relative;
  z-index: 10;
  box-shadow: 0px 5px 5px 0px rgba(10,17,40,0.90);
  -webkit-box-shadow: 0px 5px 5px 0px rgba(10,17,40,0.90);
  -moz-box-shadow: 0px 5px 5px 0px rgba(10,17,40,0.90);
  padding: 0.5rem;
  
}

.header-logo{
  text-decoration: none!important;
}

.header-logo img {
  height: 70px;
  width: auto;
  display: block;
}



.btn-active-primary {
  background-color: var(--bs-primary);
  color: var(--bs-prussian-blue);
  border: none;
  border-radius: 999px;
  padding: 0.55rem 1.4rem;
  font-weight: 700;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: transform 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
  max-height: 45px;
  min-width: 120px;

  &:hover {
    color: var(--bs-subtitle);
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0, 245, 212, 0.35);
  }
}

.btn-active-transparent {
  background-color: transparent;
  color: var(--bs-primary);
  border: 2px solid var(--bs-primary);
  border-radius: 999px;
  padding: 0.55rem 1.4rem;
  font-weight: 700;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: transform 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
  max-height: 45px;
  min-width: 120px;

  &:hover {
    color: var(--bs-subtitle);
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0, 245, 212, 0.35);
  }
}

@include media-breakpoint-down(lg) {

        .header-logo img{
          height: 50px;
          width: auto;
          display: block;
        }

        .w-sm-50{
          width: 100%;
        }

        .w-sm-25{
          width: 100%;
        }

        .title-logo-mob{
          font-size: 18px;
        }

        .subtitle-logo-mob{
          font-size: 14px;
        }

}



</style>
