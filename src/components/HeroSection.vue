<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import { useLatestRelease } from '../composables/useLatestRelease';
import Icon from './Icon.vue';
import HeroCircuitDiagram from './HeroCircuitDiagram.vue';
import NorthflareBadge from './NorthflareBadge.vue';

const site = useSite();
const { t } = useI18n();
const { version, detectedOs, primaryDownloadUrl, isDirectDownload } = useLatestRelease();
</script>

<template>
  <!-- Le décalage sous le header fixe (72 px) est porté par <main> dans App.vue -->
  <section id="top" class="relative w-full max-w-full overflow-hidden pb-14 pt-12 sm:pb-20 sm:pt-16">
    <!-- Fond : grille architecturale + halos animés -->
    <div class="bg-grid-perspective pointer-events-none absolute inset-0" aria-hidden="true"></div>
    <div
      class="animate-float-slow pointer-events-none absolute -top-28 left-1/4 h-[260px] w-[260px] max-w-[70vw] rounded-full bg-vaix-blue/25 blur-[110px] sm:h-[460px] sm:w-[460px] sm:blur-[140px]"
      aria-hidden="true"
    ></div>
    <div
      class="animate-float-slower pointer-events-none absolute right-[8%] top-1/4 h-[220px] w-[220px] max-w-[60vw] rounded-full bg-vaix-violet/20 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[140px]"
      aria-hidden="true"
    ></div>

    <div class="container-vaix relative z-10 flex flex-col items-center text-center">
      <div v-reveal class="mb-6 flex flex-wrap items-center justify-center gap-2.5">
        <div class="badge max-w-full">
          <span class="relative flex h-2.5 w-2.5 shrink-0">
            <span class="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400"></span>
            <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
          </span>
          <span class="min-w-0 break-words text-left normal-case tracking-normal sm:text-center sm:uppercase sm:tracking-widest">
            {{ t('hero.badge') }}
          </span>
        </div>
        <NorthflareBadge size="sm" />
      </div>

      <h1
        v-reveal="80"
        class="max-w-4xl break-words font-display text-4xl font-black leading-[1.08] tracking-tight text-white [hyphens:auto] sm:text-6xl lg:text-[4.5rem]"
      >
        {{ t('hero.h1a') }}
        <span class="text-gradient-ai">{{ t('hero.h1b') }}</span><br />
        <span class="text-gradient-x">{{ t('hero.h1c') }}</span>
      </h1>

      <p v-reveal="140" class="mx-auto mt-6 max-w-2xl break-words text-base leading-relaxed text-inkText-400 sm:text-lg">
        <strong class="text-slate-100">{{ t('hero.subtitleBrand') }}</strong> {{ t('hero.subtitle') }}
      </p>

      <ul v-reveal="180" class="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-300">
        <li v-for="chipKey in ['hero.chip1', 'hero.chip2', 'hero.chip3']" :key="chipKey" class="flex items-center gap-1.5">
          <Icon icon="ri-check-line" class="shrink-0 text-emerald-400" />
          {{ t(chipKey) }}
        </li>
        <li class="flex items-center gap-1.5 font-mono text-xs text-vaix-cyan">
          <Icon icon="ri-check-line" class="shrink-0 text-emerald-400" />
          {{ version }}
        </li>
      </ul>

      <div
        v-reveal="220"
        class="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center"
      >
        <a
          :href="primaryDownloadUrl"
          :download="isDirectDownload ? '' : undefined"
          class="btn-primary justify-center"
        >
          <Icon
            :icon="detectedOs === 'mac' ? 'ri-apple-fill' : detectedOs === 'win' ? 'ri-windows-fill' : 'ri-download-2-line'"
            class="shrink-0 text-xl"
          />
          <span>
            {{ t('hero.ctaDownload') }}
            <template v-if="detectedOs === 'mac'"> (macOS)</template>
            <template v-else-if="detectedOs === 'win'"> (Windows)</template>
          </span>
        </a>
        <a href="#tarifs" class="btn-secondary justify-center">
          <Icon icon="ri-price-tag-3-line" class="shrink-0 text-xl text-vaix-cyan" />
          <span>{{ t('hero.ctaPricing') }}</span>
        </a>
        <a href="#fonctionnalites" class="btn-secondary justify-center">
          <Icon icon="ri-compass-3-line" class="shrink-0 text-xl" />
          <span>{{ t('hero.ctaDiscover') }}</span>
        </a>
      </div>

      <!-- Schéma interactif dynamique type vite.dev -->
      <HeroCircuitDiagram />

      <!-- Marquee fournisseurs -->
      <div
        v-reveal="300"
        class="mx-auto mt-10 w-full max-w-3xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <div class="animate-marquee flex w-max items-center gap-3">
          <span
            v-for="(p, i) in [...site.providers, ...site.providers]"
            :key="i"
            class="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-inkText-400"
          >
            {{ p }}
          </span>
        </div>
      </div>
    </div>
  </section>

  <!-- Bandeau de chiffres-clés -->
  <section aria-label="Chiffres-clés" class="relative border-y border-white/[0.06] bg-white/[0.02] backdrop-blur-sm">
    <div class="container-vaix grid grid-cols-2 gap-x-4 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-6">
      <div v-for="(m, i) in site.keyMetrics" :key="m.label" v-reveal="i * 50" class="text-center">
        <p class="text-gradient-ai font-display text-2xl font-bold sm:text-3xl">{{ i === 4 ? version : m.value }}</p>
        <p class="mt-1 text-[11px] uppercase tracking-widest text-slate-400">{{ m.label }}</p>
      </div>
    </div>
  </section>
</template>
