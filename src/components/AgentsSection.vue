<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();

/**
 * Classes du connecteur de flux dessiné entre deux cartes de la timeline (pseudo-élément `after`) :
 * vertical en mobile (1 colonne), horizontal en xl (4 colonnes), masqué en sm (2 colonnes).
 * La dernière carte ne reçoit aucun connecteur.
 */
function connectorClass(index: number): string {
  if (index >= site.value.agents.length - 1) return '';
  return [
    'after:absolute after:-bottom-6 after:left-10 after:h-6 after:w-px',
    'after:bg-gradient-to-b after:from-vaix-cyan/70 after:to-transparent',
    'sm:after:hidden',
    'xl:after:bottom-auto xl:after:left-auto xl:after:-right-5 xl:after:top-12 xl:after:block xl:after:h-px xl:after:w-5',
    'xl:after:bg-gradient-to-r xl:after:from-vaix-cyan xl:after:to-vaix-violet',
  ].join(' ');
}
</script>

<template>
  <section id="agents" class="relative overflow-hidden py-16 sm:py-24">
    <div class="animate-float-slow pointer-events-none absolute left-[-10%] top-1/4 h-[260px] w-[260px] rounded-full bg-vaix-violet/15 blur-[110px] sm:h-[380px] sm:w-[380px] sm:blur-[130px]" aria-hidden="true"></div>
    <div class="container-vaix relative">
      <div class="max-w-3xl">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">02</span> {{ t('agents.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          <span class="text-gradient-x">{{ t('agents.titleA') }}</span> {{ t('agents.titleB') }}<br class="hidden sm:block" /> {{ t('agents.titleC') }}
        </h2>
        <p v-reveal="160" class="mt-5 text-base text-slate-400 sm:text-lg">
          {{ t('agents.subtitle') }}
        </p>
        <div v-reveal="240" class="mt-8 flex flex-wrap gap-3">
          <span v-for="chipKey in ['agents.chip1', 'agents.chip2', 'agents.chip3', 'agents.chip4']" :key="chipKey" class="badge !normal-case !tracking-normal"><Icon icon="ri-check-line" class="text-emerald-400" /> {{ t(chipKey) }}</span>
        </div>
      </div>

      <!-- Timeline 00 → 03 : pleine largeur, connecteurs de flux entre les cartes -->
      <ol class="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
        <li
          v-for="(a, i) in site.agents"
          :key="a.name"
          v-reveal="i * 70"
          class="relative flex h-full min-w-0 flex-col gap-3 rounded-3xl border p-4 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 sm:p-5"
          :class="[
            i === 0
              ? 'border-vaix-cyan/40 bg-vaix-cyan/[0.06] ring-2 ring-vaix-cyan/50'
              : 'border-white/[0.07] bg-ink-900/90 hover:border-white/[0.14] hover:bg-ink-800/90',
            connectorClass(i),
          ]"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
              :class="i === 0 ? 'bg-gradient-to-br from-vaix-cyan to-vaix-blue text-ink-950' : 'bg-gradient-to-br from-vaix-blue to-vaix-violet'"
            >
              {{ String(i).padStart(2, '0') }}
            </span>
            <span
              class="whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold"
              :class="i === 0 ? 'border border-vaix-cyan/30 bg-vaix-cyan/15 text-vaix-cyan' : 'bg-white/5 text-slate-400'"
            >
              {{ a.target }}
            </span>
          </div>
          <div class="min-w-0 flex-1">
            <p class="flex items-start gap-2 font-bold leading-tight text-white">
              <Icon :icon="a.icon" class="mt-0.5 shrink-0 text-vaix-cyan" />
              <span class="break-words">{{ a.name }}</span>
            </p>
            <p class="mt-1.5 text-[13px] leading-snug text-slate-400">{{ a.mission }}</p>
          </div>
          <span v-if="i === 0" class="badge !normal-case !tracking-normal w-fit border-vaix-cyan/30 bg-vaix-cyan/10 !text-vaix-cyan">
            <Icon icon="ri-cpu-line" /> {{ t('agents.embedded') }}
          </span>
        </li>
      </ol>
    </div>
  </section>
</template>
