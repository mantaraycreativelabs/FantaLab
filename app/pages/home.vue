<template>
  <TheHeader></TheHeader>
  <section class="hero">

    <div class="position-relative bg-pitch-image d-flex flex-column">
      <div class="text-center justify-content-center">
        <img
          src="/LogoMantaray_notext.png"
          alt="Login Background"
          class="logo-img mt-3 mb-3"
        />
      </div>
      <div class="text-center hero-content justify-content-center">
        <div class="d-flex align-items-center justify-content-center rounded-5 title-div">
          <h1 class="hero-title font-display fw-700">Crea la tua lega</h1>
        </div>
        <p class="hero-subtitle">
          Sfida i tuoi amici, gestisci la tua squadra e vivi il fantacalcio come non hai mai fatto prima.
        </p>
      </div>
    </div>
    <div class="row features-row gy-4 gy-md-0 justify-content-end" >
        <div
          v-for="feature in features"
          :key="feature.title"
          class="col-12 col-md-4 feature-col"
        >
          <div class="feature-card">
            <div class="feature-content">
              <h3 class="feature-title">{{ feature.title }}</h3>
              <p class="feature-text">{{ feature.text }}</p>
            </div>
          </div>
        </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TheHeader from '~/components/Fantalab/TheHeader.vue';

const features = [
  {
    title: 'Regolamento su misura',
    text: "Scegli tra i regolamenti più diffusi o personalizza punteggi, formazioni e regole speciali della tua lega."
  },
  {
    title: 'Asta live o a chiamata',
    text: "Organizza l'asta con i tuoi amici in tempo reale, ovunque voi siate, con un sistema semplice e veloce."
  },
  {
    title: 'Classifiche in tempo reale',
    text: 'Segui punteggi, statistiche e classifiche aggiornate giornata dopo giornata, senza calcoli manuali.'
  }
]
</script>

<style scoped lang="scss">
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins";

.hero {
  position: relative;
  overflow: hidden;
}

.logo-img{
      width: 15%;
    }

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  .pitch {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 420px;
    max-width: 45vw;
    opacity: 0.07;
  }

  .pitch-left {
    left: -140px;
  }

  .pitch-right {
    right: -140px;
  }
}

.bg-pitch-image{
  background-image: linear-gradient(to bottom, transparent 50%, #0A1128 100%),url('../../public/pitch_img.png');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  height: 500px;
}



.hero-content {
  position: relative;
  z-index: 1;
  max-width: 640px;
  margin: 0 auto;
}

.title-div{
  border: solid var(--bs-primary) 5px;
  background-color: var(--bs-deep-blue);
}

.hero-title {
  font-size: clamp(2rem, 5vw, 3rem);
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--bs-subtitle);
  margin: 0.5rem;
  padding: 0.5rem;
}

.hero-subtitle {
  color: var(--bs-subtitle);
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 0;
  margin-top: 1rem;
}

.features-row {
  position: relative;
  z-index: 1;
  margin-top: 1rem;
}

.feature-card {
  position: relative;
  height: 100%;
  border-radius: 1rem;
  overflow: hidden;
  padding: 2rem 1.5rem;
  text-align: center;
  background-color: rgba(var(--bs-deep-blue), 0.35);
  border: 1px solid rgba(var(--bs-primary), 0.12);
}

.feature-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.08;
  }
}

.feature-content {
  position: relative;
  z-index: 1;
}

.feature-title {
  font-family: $headings-font-family;
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--bs-title);
  margin-bottom: 0.75rem;
}

.feature-text {
  color: var(--bs-subtitle);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 0;
}

@include media-breakpoint-down(lg) {

        .logo-img{
          width: 40%;
        }


        .w-sm-50{
          width: 100%;
        }

        .w-sm-25{
          width: 100%;
        }

        .hero-title {
          font-size: 20px;
        }

        .hero-subtitle {
          font-size: 14px;
        }

        .hero-content {
            max-width: 320px;
        }
}


</style>
