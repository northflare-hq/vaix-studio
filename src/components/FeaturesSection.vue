<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();

const accentIcon: Record<string, string> = {
  ai: 'border-vaix-blue/40 bg-vaix-blue/10 text-vaix-cyan',
  x: 'border-vaix-pink/40 bg-vaix-pink/10 text-vaix-orange',
  neutral: 'border-white/15 bg-white/5 text-slate-300',
};
</script>

<template>
  <section id="fonctionnalites" class="relative py-16 sm:py-24">
    <div class="container-vaix">
      <div class="mx-auto max-w-2xl text-center">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">01</span> {{ t('features.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('features.titleA') }} <span class="text-gradient-ai">{{ t('features.titleB') }}</span>
        </h2>
        <p v-reveal="160" class="mt-5 text-base text-slate-400 sm:text-lg">
          {{ t('features.subtitle') }}
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6">
        <article
          v-for="(g, i) in site.featureGroups"
          :key="g.title"
          v-reveal="(i % 2) * 90"
          class="card group"
        >
          <div class="flex items-start gap-4">
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              :class="accentIcon[g.accent]"
            >
              <Icon :icon="g.icon" />
            </div>
            <h3 class="min-w-0 break-words pt-2 font-display text-lg font-bold text-white">{{ g.title }}</h3>
          </div>

          <ul class="mt-5 space-y-2.5">
            <li v-for="b in g.bullets" :key="b" class="flex items-start gap-2 text-sm leading-snug text-slate-300">
              <Icon icon="ri-check-line" class="mt-0.5 shrink-0 text-emerald-400" />
              <span class="min-w-0 break-words">{{ b }}</span>
            </li>
          </ul>

          <details class="group/details mt-5 border-t border-white/[0.06] pt-4">
            <summary class="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-vaix-cyan transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
              <Icon icon="ri-arrow-down-s-line" class="transition-transform duration-300 group-open/details:rotate-180" />
              {{ t('features.details') }}
              </summary>
              <p class="mt-3 text-sm leading-relaxed text-slate-400">{{ g.details }}</p>
            </details>
        </article>
      </div>
    </div>
  </section>
</template>
