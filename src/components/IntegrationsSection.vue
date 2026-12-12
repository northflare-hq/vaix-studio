<script setup lang="ts">
import { computed } from 'vue';
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import type { Integration } from '../data/site';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();

/** Classes du badge de statut selon l'état de l'intégration. */
const statusStyles: Record<Integration['status'], string> = {
  active: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  soon: 'border-white/10 bg-white/5 text-slate-400',
};

/** Libellé traduit du statut (computed : réévalué au changement de langue). */
const statusLabel = computed(() => ({
  active: t('integrations.statusActive'),
  soon: t('integrations.statusSoon'),
}));
</script>

<template>
  <section id="integrations" class="relative overflow-hidden py-16 sm:py-24">
    <div class="animate-float-slow absolute right-[-8%] top-10 h-[280px] w-[280px] rounded-full bg-vaix-blue/15 blur-[110px] sm:h-[360px] sm:w-[360px] sm:blur-[130px]"></div>
    <div class="container-vaix relative">
      <div class="mx-auto max-w-2xl text-center">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">05</span> {{ t('integrations.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('integrations.titleA') }} <span class="text-gradient-ai">{{ t('integrations.titleB') }}</span><br class="hidden sm:block" /> {{ t('integrations.titleC') }}
        </h2>
        <p v-reveal="160" class="mt-5 text-base text-slate-400 sm:text-lg">
          {{ t('integrations.subtitle') }}
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-3 sm:gap-6">
        <article
          v-for="(item, i) in site.integrations"
          :key="item.name"
          v-reveal="i * 90"
          class="group relative overflow-hidden rounded-2xl border p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-vaix-blue/40 hover:shadow-glow"
          :class="item.status === 'soon' ? 'border-dashed border-white/10 bg-white/[0.015]' : 'border-white/10 bg-ink-850/60'"
        >
          <div
            class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br text-2xl text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            :class="[item.accent, item.status === 'soon' ? 'opacity-50 grayscale' : '']"
          >
            <Icon :icon="item.icon" />
          </div>
          <h3 class="flex flex-wrap items-center gap-2.5 font-display text-lg font-bold">
            <span :class="item.status === 'soon' ? 'text-slate-400' : 'text-white'">{{ item.name }}</span>
            <span
              class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              :class="statusStyles[item.status]"
            >
              <span
                v-if="item.status === 'active'"
                class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
              ></span>
              {{ statusLabel[item.status] }}
            </span>
          </h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-400">{{ item.description }}</p>
        </article>
      </div>

      <p v-reveal class="mt-8 text-center text-sm text-slate-500">
        <a href="https://github.com/vAIx-Studio/get-vAIx-Studio" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-vaix-cyan transition-colors hover:text-white">
          {{ t('integrations.seeAll') }} <Icon icon="ri-arrow-right-line" />
        </a>
      </p>
    </div>
  </section>
</template>
