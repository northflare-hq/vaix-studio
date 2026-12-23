<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';
import RolesPackagerVisual from './RolesPackagerVisual.vue';

const site = useSite();
const { t } = useI18n();

const activeIndex = ref(0);
const pausedByUser = ref(false);
let cycleTimer: number | undefined;

const activeAgent = computed(() => site.value.agents[activeIndex.value] ?? site.value.agents[0]);

function selectAgent(index: number): void {
  activeIndex.value = index;
  pausedByUser.value = true;
}

onMounted(() => {
  cycleTimer = window.setInterval(() => {
    if (!pausedByUser.value && site.value.agents.length > 0) {
      activeIndex.value = (activeIndex.value + 1) % site.value.agents.length;
    }
  }, 3600);
});

onUnmounted(() => {
  window.clearInterval(cycleTimer);
});
</script>

<template>
  <section id="agents" class="relative overflow-hidden py-16 sm:py-24">
    <div
      class="animate-float-slow pointer-events-none absolute left-[-10%] top-1/4 h-[260px] w-[260px] rounded-full bg-vaix-violet/15 blur-[110px] sm:h-[380px] sm:w-[380px] sm:blur-[130px]"
      aria-hidden="true"
    ></div>

    <div class="container-vaix relative">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div class="min-w-0">
          <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">02</span> {{ t('agents.badge') }}</p>
          <h2 v-reveal="80" class="section-title">
            <span class="text-gradient-x">{{ t('agents.titleA') }}</span> {{ t('agents.titleB') }}<br class="hidden sm:block" />
            {{ t('agents.titleC') }}<br class="hidden sm:block" />
            <span class="text-gradient-ai">{{ t('agents.titleD') }}</span>
          </h2>
          <p v-reveal="160" class="mt-5 text-base text-inkText-400 sm:text-lg">
            {{ t('agents.subtitle') }}
          </p>
          <div v-reveal="240" class="mt-8 flex flex-wrap gap-3">
            <span
              v-for="chipKey in ['agents.chip1', 'agents.chip2', 'agents.chip3', 'agents.chip4']"
              :key="chipKey"
              class="badge !normal-case !tracking-normal"
            >
              <Icon icon="ri-check-line" class="text-emerald-400" /> {{ t(chipKey) }}
            </span>
          </div>
        </div>

        <RolesPackagerVisual v-reveal="180" />
      </div>

      <!-- Flux SVG animé reliant les étapes (desktop xl+) -->
      <div class="relative mt-12">
        <svg
          viewBox="0 0 1200 44"
          preserveAspectRatio="none"
          class="pointer-events-none mb-2 hidden h-11 w-full xl:block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="agent-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#6EE7FF" />
              <stop offset="50%" stop-color="#7C3AED" />
              <stop offset="100%" stop-color="#FB8C1A" />
            </linearGradient>
          </defs>
          <!-- Ligne principale 00 -> 03 -->
          <line x1="150" y1="30" x2="1050" y2="30" stroke="rgba(148,163,184,0.18)" stroke-width="2" />
          <path
            d="M 150 30 L 1050 30"
            fill="none"
            stroke="url(#agent-flow-grad)"
            stroke-width="2.5"
            pathLength="240"
            class="animate-beam"
          />
          <!-- Boucle retour auto-réparation 03 -> 02 -->
          <path
            d="M 1050 28 C 980 4, 820 4, 750 28"
            fill="none"
            stroke="rgba(251,140,26,0.35)"
            stroke-width="1.5"
            stroke-dasharray="5 4"
          />
          <path
            d="M 1050 28 C 980 4, 820 4, 750 28"
            fill="none"
            stroke="#FB8C1A"
            stroke-width="2"
            pathLength="240"
            class="animate-beam-reverse"
          />
        </svg>

        <!-- Timeline 00 → 03 -->
        <ol class="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <li
            v-for="(a, i) in site.agents"
            :key="a.name"
            v-reveal="i * 70"
            v-spotlight
            tabindex="0"
            role="button"
            :aria-pressed="activeIndex === i"
            class="spotlight-card cursor-pointer !p-5"
            :class="[
              activeIndex === i
                ? '!border-vaix-cyan/50 !bg-vaix-cyan/[0.08] ring-2 ring-vaix-cyan/40'
                : i === 0
                  ? '!border-vaix-cyan/30 !bg-vaix-cyan/[0.04]'
                  : '',
            ]"
            @click="selectAgent(i)"
            @keydown.enter.prevent="selectAgent(i)"
            @keydown.space.prevent="selectAgent(i)"
          >
            <div class="flex h-full flex-col gap-3">
              <div class="flex items-center justify-between gap-2">
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
                  :class="i === 0 ? 'bg-gradient-to-br from-vaix-cyan to-vaix-blue text-ink-950' : 'bg-gradient-to-br from-vaix-blue to-vaix-violet'"
                >
                  {{ String(i).padStart(2, '0') }}
                </span>
                <span
                  class="whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold"
                  :class="i === 0 ? 'border border-vaix-cyan/30 bg-vaix-cyan/15 text-vaix-cyan' : 'bg-white/5 text-inkText-400'"
                >
                  {{ a.target }}
                </span>
              </div>
              <div class="min-w-0 flex-1">
                <p class="flex items-start gap-2 font-bold leading-tight text-white">
                  <Icon :icon="a.icon" class="mt-0.5 shrink-0 text-vaix-cyan" />
                  <span class="break-words">{{ a.name }}</span>
                </p>
                <p class="mt-1.5 text-[13px] leading-snug text-inkText-400">{{ a.mission }}</p>
              </div>
              <span
                v-if="i === 0"
                class="badge !normal-case !tracking-normal w-fit border-vaix-cyan/30 bg-vaix-cyan/10 !text-vaix-cyan"
              >
                <Icon icon="ri-cpu-line" /> {{ t('agents.embedded') }}
              </span>
            </div>
          </li>
        </ol>

        <!-- Barre de trace d'exécution en direct -->
        <div
          v-if="activeAgent"
          class="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.08] bg-ink-900/90 px-5 py-3.5 backdrop-blur sm:flex-row sm:items-center"
        >
          <div class="flex min-w-0 items-center gap-3">
            <span class="flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
            <span class="shrink-0 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {{ t('agents.traceLabel') }}:
            </span>
            <code class="truncate font-mono text-xs text-vaix-cyan">{{ activeAgent.trace }}</code>
          </div>
          <span class="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-vaix-orange/30 bg-vaix-orange/10 px-3 py-1 font-mono text-[11px] text-vaix-orange sm:self-auto">
            <Icon icon="ri-refresh-line" />
            {{ t('agents.selfRepairLoop') }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
