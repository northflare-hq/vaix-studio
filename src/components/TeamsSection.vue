<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import { openBetaModal } from '../composables/useBetaModal';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();

/**
 * TeamsSection — section « Équipes (Beta) » : cadre spécifique à bordure dégradée
 * présentant les espaces collaboratifs et le CTA « S'inscrire à la bêta » qui ouvre la modale.
 */
</script>

<template>
  <section id="equipes" class="relative py-16 sm:py-24">
    <div class="pointer-events-none absolute right-[-8%] top-10 h-[320px] w-[320px] rounded-full bg-vaix-violet/20 blur-[130px]"></div>
    <div class="container-vaix relative">
      <!-- Cadre spécifique bêta : bordure dégradée conique -->
      <div v-reveal class="beta-frame">
        <div class="relative rounded-3xl bg-ink-900/90 p-6 backdrop-blur sm:p-10 lg:p-14">
          <div class="mb-5 flex flex-wrap items-center gap-3">
            <p class="badge"><span class="font-mono text-vaix-cyan">06</span> {{ t('teams.badge') }}</p>
            <span class="badge border-vaix-orange/40 bg-vaix-orange/10 !text-vaix-orange">
              <span class="relative flex h-2 w-2">
                <span class="animate-pulse-ring absolute h-full w-full rounded-full bg-vaix-orange"></span>
                <span class="relative h-2 w-2 rounded-full bg-vaix-orange"></span>
              </span>
              {{ t('teams.beta') }}
            </span>
          </div>

          <h2 class="section-title max-w-2xl">
            {{ t('teams.titleA') }} <span class="text-gradient-x">{{ t('teams.titleB') }}</span> {{ t('teams.titleC') }}
            <span class="text-gradient-ai">{{ t('teams.titleD') }}</span>
          </h2>
          <p class="mt-5 max-w-2xl text-base text-slate-400 sm:text-lg">
            {{ t('teams.subtitle') }}
          </p>

          <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            <article
              v-for="(tf, i) in site.teamFeatures"
              :key="tf.title"
              v-reveal="i * 90"
              class="card !bg-white/[0.04]"
            >
              <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-vaix-violet/40 bg-vaix-violet/10 text-2xl text-vaix-cyan">
                <Icon :icon="tf.icon" />
              </div>
              <h3 class="font-display text-base font-bold text-white">{{ tf.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ tf.description }}</p>
            </article>
          </div>

          <div class="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" class="btn-primary !px-6 !py-3 text-sm" @click="openBetaModal">
              <Icon icon="hugeicons:test-tube-01" />
              {{ t('teams.cta') }}
            </button>
            <a :href="site.betaCta.href" class="btn-secondary !px-6 !py-3 text-sm">
              <Icon icon="ri-mail-line" />
              {{ t('teams.mail') }}
            </a>
            <p class="text-sm text-slate-500">{{ site.betaCta.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
