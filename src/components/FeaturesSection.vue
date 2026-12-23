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

const spanClasses = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-12',
];
</script>

<template>
  <section id="fonctionnalites" class="relative py-16 sm:py-24">
    <div class="container-vaix">
      <div class="mx-auto max-w-2xl text-center">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">01</span> {{ t('features.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('features.titleA') }} <span class="text-gradient-ai">{{ t('features.titleB') }}</span>
        </h2>
        <p v-reveal="160" class="mt-5 text-base text-inkText-400 sm:text-lg">
          {{ t('features.subtitle') }}
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-12 sm:gap-6">
        <article
          v-for="(g, i) in site.featureGroups"
          :key="g.title"
          v-reveal="(i % 2) * 80"
          v-spotlight
          class="spotlight-card group flex flex-col justify-between"
          :class="spanClasses[i] ?? 'lg:col-span-6'"
        >
          <div>
            <div class="flex items-start gap-4">
              <div
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                :class="accentIcon[g.accent]"
              >
                <Icon :icon="g.icon" />
              </div>
              <h3 class="min-w-0 break-words pt-2 font-display text-lg font-bold text-white">{{ g.title }}</h3>
            </div>

            <!-- Bento 0 : Aperçu Fuzzy SEARCH/REPLACE -->
            <div
              v-if="i === 0"
              class="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-ink-950/90 p-3 font-mono text-[11px]"
            >
              <div class="mb-2 flex items-center justify-between text-[10px] text-slate-400">
                <span>{{ t('features.bentoPatchTitle') }}</span>
                <span class="rounded bg-emerald-400/15 px-1.5 py-0.5 text-emerald-300">Levenshtein OK</span>
              </div>
              <div class="space-y-1">
                <p class="truncate rounded bg-vaix-red/15 px-2 py-0.5 text-vaix-red">- fn verify_token(tok: &amp;str) -&gt; bool {</p>
                <p class="truncate rounded bg-emerald-400/15 px-2 py-0.5 text-emerald-300">+ async fn verify_token(tok: &amp;str) -&gt; Result&lt;Claims&gt; {</p>
              </div>
            </div>

            <!-- Bento 1 : Routage hybride -->
            <div
              v-else-if="i === 1"
              class="mt-5 rounded-xl border border-white/[0.08] bg-ink-950/90 p-3"
            >
              <p class="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {{ t('features.bentoRoutingTitle') }}
              </p>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="inline-flex items-center gap-1.5 rounded-lg border border-vaix-cyan/30 bg-vaix-cyan/10 px-2.5 py-1 font-mono text-vaix-cyan">
                  <Icon icon="ri-cpu-line" /> {{ t('features.bentoRoutingLocal') }}
                </span>
                <span class="text-slate-500">↔</span>
                <span class="inline-flex items-center gap-1.5 rounded-lg border border-vaix-violet/40 bg-vaix-violet/15 px-2.5 py-1 font-mono text-slate-200">
                  <Icon icon="ri-cloud-line" class="text-vaix-blue" /> {{ t('features.bentoRoutingCloud') }}
                </span>
              </div>
            </div>

            <!-- Bento 2 : Raccourcis ⌘K -->
            <div
              v-else-if="i === 2"
              class="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.08] bg-ink-950/90 p-3"
            >
              <kbd class="rounded-lg border border-vaix-orange/40 bg-vaix-orange/10 px-2.5 py-1 font-mono text-xs font-bold text-vaix-orange">⌘K</kbd>
              <kbd class="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">⌘⇧P</kbd>
              <kbd class="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300">⌘Z Rewind</kbd>
            </div>

            <!-- Bento 3 : Miniature 3 panneaux -->
            <div
              v-else-if="i === 3"
              class="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.08] bg-ink-950/90 p-2.5 text-[11px]"
            >
              <div class="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                <p class="font-mono text-[10px] text-slate-500">{{ t('features.bentoPanesProjects') }}</p>
                <p class="mt-1 truncate font-mono text-vaix-cyan">src/engine.rs</p>
              </div>
              <div class="rounded-lg border border-vaix-blue/30 bg-vaix-blue/10 p-2">
                <p class="font-mono text-[10px] text-vaix-cyan">{{ t('features.bentoPanesChat') }}</p>
                <p class="mt-1 truncate text-slate-200">@file auth.rs</p>
              </div>
              <div class="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] p-2">
                <p class="font-mono text-[10px] text-emerald-300">{{ t('features.bentoPanesReview') }}</p>
                <p class="mt-1 truncate font-mono text-slate-300">+42 / -11</p>
              </div>
            </div>

            <!-- Bento 4 (large) : HUD Temps Réel -->
            <div
              v-else-if="i === 4"
              class="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-white/[0.08] bg-ink-950/90 p-3.5 sm:grid-cols-3"
            >
              <div>
                <div class="mb-1 flex justify-between font-mono text-[11px] text-slate-300">
                  <span>{{ t('features.bentoHudGpu') }}</span>
                  <span class="text-vaix-cyan">84%</span>
                </div>
                <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div class="hud-bar h-full w-[84%] rounded-full bg-gradient-to-r from-vaix-cyan to-vaix-blue"></div>
                </div>
              </div>
              <div>
                <div class="mb-1 flex justify-between font-mono text-[11px] text-slate-300">
                  <span>{{ t('features.bentoHudCtx') }}</span>
                  <span class="text-vaix-orange">62%</span>
                </div>
                <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div class="hud-bar h-full w-[62%] rounded-full bg-gradient-to-r from-vaix-pink to-vaix-orange"></div>
                </div>
              </div>
              <div class="flex items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
                <span>{{ t('features.bentoHudCost') }}</span>
                <Icon icon="ri-shield-check-line" />
              </div>
            </div>

            <ul class="mt-5 space-y-2.5" :class="i === 4 ? 'sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0' : ''">
              <li v-for="b in g.bullets" :key="b" class="flex items-start gap-2 text-sm leading-snug text-slate-300">
                <Icon icon="ri-check-line" class="mt-0.5 shrink-0 text-emerald-400" />
                <span class="min-w-0 break-words">{{ b }}</span>
              </li>
            </ul>
          </div>

          <details class="group/details mt-5 border-t border-white/[0.06] pt-4">
            <summary
              class="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-vaix-cyan transition-colors hover:text-white [&::-webkit-details-marker]:hidden"
            >
              <Icon icon="ri-arrow-down-s-line" class="transition-transform duration-300 group-open/details:rotate-180" />
              {{ t('features.details') }}
            </summary>
            <p class="mt-3 text-sm leading-relaxed text-inkText-400">{{ g.details }}</p>
          </details>
        </article>
      </div>
    </div>
  </section>
</template>
