<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const { t } = useI18n();

const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix.svg`;

interface SourceNode {
  id: string;
  icon: string;
  labelKey: string;
  color: string;
  y: number;
  delay: string;
}

interface BrickNode {
  id: string;
  icon: string;
  labelKey: string;
  color: string;
  y: number;
  delay: string;
}

interface RoleChip {
  id: string;
  label: string;
  color: string;
}

const sourceNodes: SourceNode[] = [
  { id: 'prompt', icon: 'ri-chat-3-line', labelKey: 'hero.node.prompt', color: '#FB8C1A', y: 40, delay: '0s' },
  { id: 'codebase', icon: 'ri-folder-2-line', labelKey: 'hero.node.codebase', color: '#6EE7FF', y: 110, delay: '0.2s' },
  { id: 'git', icon: 'ri-github-fill', labelKey: 'hero.node.git', color: '#3B82F6', y: 180, delay: '0.4s' },
  { id: 'trackers', icon: 'simple-icons:linear', labelKey: 'hero.node.trackers', color: '#8B5CF6', y: 250, delay: '0.6s' },
  { id: 'mcp', icon: 'ri-plug-line', labelKey: 'hero.node.mcp', color: '#34D399', y: 320, delay: '0.8s' },
];

const brickNodes: BrickNode[] = [
  { id: 'cartographer', icon: 'ri-radar-line', labelKey: 'hero.node.cartographer', color: '#6EE7FF', y: 48, delay: '0s' },
  { id: 'llms', icon: 'ri-brain-line', labelKey: 'hero.node.llms', color: '#FB8C1A', y: 154, delay: '0.2s' },
  { id: 'diff', icon: 'ri-git-branch-line', labelKey: 'hero.node.diff', color: '#D81B60', y: 256, delay: '0.4s' },
  { id: 'hud', icon: 'ri-dashboard-3-line', labelKey: 'hero.node.hud', color: '#34D399', y: 316, delay: '0.6s' },
];

const roleChips: RoleChip[] = [
  { id: 'intent', label: 'Int', color: '#6EE7FF' },
  { id: 'carto', label: 'Carto', color: '#38BDF8' },
  { id: 'arch', label: 'Arch', color: '#3B82F6' },
  { id: 'uxui', label: 'UX/UI', color: '#7C3AED' },
  { id: 'code', label: 'Code', color: '#D81B60' },
  { id: 'refactor', label: 'Refact', color: '#F43F5E' },
  { id: 'review', label: 'Review', color: '#FB8C1A' },
];

const tick = ref(0);
const isPaused = ref(false);
const reducedMotion = ref(false);
let cycleTimer: number | undefined;

const phase = computed<0 | 1 | 2 | 3>(() => {
  if (tick.value <= 1) return 0;
  if (tick.value <= 3) return 1;
  if (tick.value <= 5) return 2;
  return 3;
});

const rolesMerged = computed(() => tick.value >= 5);
const uxStage = computed(() => Math.max(0, tick.value - 5));

function jumpToPhase(p: 0 | 1 | 2 | 3): void {
  const startTicks: Record<0 | 1 | 2 | 3, number> = { 0: 0, 1: 2, 2: 5, 3: 8 };
  tick.value = startTicks[p];
}

function sourceToCpuPath(y: number): string {
  return `M 205 ${y} C 242 ${y}, 248 180, 276 180`;
}

function cpuToBrickPath(y: number): string {
  return `M 444 180 C 474 180, 480 ${y}, 512 ${y}`;
}

function brickToUxPath(y: number): string {
  return `M 762 ${y} C 788 ${y}, 792 180, 818 180`;
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion.value) {
    tick.value = 9;
    return;
  }

  cycleTimer = window.setInterval(() => {
    if (isPaused.value) return;
    tick.value = tick.value >= 9 ? 0 : tick.value + 1;
  }, 1000);
});

onUnmounted(() => {
  window.clearInterval(cycleTimer);
});
</script>

<template>
  <div
    v-reveal="220"
    class="relative mx-auto mt-12 w-full max-w-6xl rounded-3xl border border-white/[0.08] bg-ink-900/70 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
  >
    <!-- En-tête fenêtre compact avec fil d'Ariane des 4 colonnes -->
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
      <div class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full bg-vaix-red"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-vaix-orange"></span>
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
        <span class="ml-2 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-inkText-400">
          {{ t('hero.mockWindow') }}
        </span>
      </div>

      <div class="hidden items-center gap-2 font-mono text-[11px] sm:flex">
        <button
          type="button"
          class="rounded px-1.5 py-0.5 transition-colors"
          :class="phase === 0 ? 'bg-vaix-cyan/15 text-vaix-cyan' : 'text-slate-400 hover:text-white'"
          :aria-current="phase === 0 ? 'step' : undefined"
          @click="jumpToPhase(0)"
        >
          {{ t('hero.circuitInputs') }}
        </button>
        <span class="text-slate-600" aria-hidden="true">→</span>
        <button
          type="button"
          class="rounded px-1.5 py-0.5 transition-colors"
          :class="phase === 1 ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'"
          :aria-current="phase === 1 ? 'step' : undefined"
          @click="jumpToPhase(1)"
        >
          {{ t('hero.circuitTitle') }}
        </button>
        <span class="text-slate-600" aria-hidden="true">→</span>
        <button
          type="button"
          class="rounded px-1.5 py-0.5 transition-colors"
          :class="phase === 2 ? 'bg-vaix-orange/15 text-vaix-orange' : 'text-slate-400 hover:text-white'"
          :aria-current="phase === 2 ? 'step' : undefined"
          @click="jumpToPhase(2)"
        >
          {{ t('hero.circuitOutputs') }}
        </button>
        <span class="text-slate-600" aria-hidden="true">→</span>
        <button
          type="button"
          class="rounded px-1.5 py-0.5 transition-colors"
          :class="phase === 3 ? 'bg-emerald-400/15 text-emerald-300' : 'text-slate-400 hover:text-white'"
          :aria-current="phase === 3 ? 'step' : undefined"
          @click="jumpToPhase(3)"
        >
          {{ t('hero.circuitUx') }}
        </button>
      </div>
    </div>

    <!-- Version Desktop (lg+) : Pipeline 4 colonnes en 3D fixe -->
    <div
      class="hero-3d-stage relative hidden h-[390px] w-full items-center justify-center lg:flex"
      @mouseenter="isPaused = true"
      @mouseleave="isPaused = false"
    >
      <div class="hero-3d-plane relative h-[360px] w-full">
        <!-- Couche 0 : Plateau de base en retrait + halo respirant -->
        <div
          class="hero-3d-floor pointer-events-none absolute inset-x-[14%] inset-y-7 rounded-3xl border border-white/[0.05] bg-ink-950/35"
          aria-hidden="true"
        >
          <div class="hero-3d-halo-pulse absolute left-[32%] top-1/2 h-52 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-vaix-cyan/20 via-vaix-violet/25 to-vaix-orange/20 blur-3xl"></div>
        </div>

        <!-- Couche 1 : Faisceaux SVG 4 colonnes (gauche -> droite) -->
        <svg
          viewBox="0 0 1120 360"
          preserveAspectRatio="none"
          class="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="beam-ai" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#6EE7FF" stop-opacity="0.15" />
              <stop offset="50%" stop-color="#6EE7FF" stop-opacity="1" />
              <stop offset="100%" stop-color="#7C3AED" stop-opacity="0.9" />
            </linearGradient>
            <linearGradient id="beam-x" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.9" />
              <stop offset="50%" stop-color="#D81B60" stop-opacity="1" />
              <stop offset="100%" stop-color="#FB8C1A" stop-opacity="0.95" />
            </linearGradient>
            <linearGradient id="beam-ux" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FB8C1A" stop-opacity="0.85" />
              <stop offset="100%" stop-color="#34D399" stop-opacity="1" />
            </linearGradient>
            <filter id="packet-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <!-- Col 1 -> Col 2 (Sources -> Processeur) -->
          <g v-for="node in sourceNodes" :key="'s-' + node.id">
            <path
              :d="sourceToCpuPath(node.y)"
              fill="none"
              :stroke="phase === 0 ? `${node.color}77` : `${node.color}26`"
              :stroke-width="phase === 0 ? 2.2 : 1.2"
              class="transition-all duration-300"
            />
            <path
              :d="sourceToCpuPath(node.y)"
              fill="none"
              :stroke="node.color"
              :stroke-opacity="phase === 0 ? 0.95 : 0.45"
              :stroke-width="phase === 0 ? 2.6 : 1.4"
              stroke-linecap="round"
              pathLength="240"
              class="animate-beam"
              :style="{ animationDelay: node.delay }"
            />
            <circle
              v-if="!reducedMotion"
              :r="phase === 0 ? 3.2 : 2.1"
              :fill="node.color"
              filter="url(#packet-glow)"
            >
              <animateMotion
                :path="sourceToCpuPath(node.y)"
                :dur="phase === 0 ? '1.1s' : '2.4s'"
                :begin="node.delay"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          <!-- Col 2 -> Col 3 (Processeur -> Briques) -->
          <g v-for="brick in brickNodes" :key="'b-' + brick.id">
            <path
              :d="cpuToBrickPath(brick.y)"
              fill="none"
              :stroke="phase >= 1 ? `${brick.color}77` : `${brick.color}24`"
              :stroke-width="phase === 1 ? 2.2 : 1.2"
              class="transition-all duration-300"
            />
            <path
              :d="cpuToBrickPath(brick.y)"
              fill="none"
              :stroke="brick.color"
              :stroke-opacity="phase === 1 || phase === 2 ? 0.95 : 0.45"
              :stroke-width="phase === 1 || phase === 2 ? 2.5 : 1.3"
              stroke-linecap="round"
              pathLength="240"
              class="animate-beam"
              :style="{ animationDelay: brick.delay }"
            />
            <circle
              v-if="!reducedMotion && phase >= 1"
              :r="phase === 1 ? 3.2 : 2.1"
              :fill="brick.color"
              filter="url(#packet-glow)"
            >
              <animateMotion
                :path="cpuToBrickPath(brick.y)"
                :dur="phase === 1 ? '1.0s' : '2.2s'"
                :begin="brick.delay"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          <!-- Col 3 -> Col 4 (Briques regroupées -> Réponse UX) -->
          <g v-for="brick in brickNodes" :key="'u-' + brick.id">
            <path
              :d="brickToUxPath(brick.y)"
              fill="none"
              :stroke="rolesMerged ? `${brick.color}80` : 'rgba(148, 163, 184, 0.12)'"
              :stroke-width="rolesMerged ? 2.2 : 1.1"
              class="transition-all duration-300"
            />
            <path
              v-if="rolesMerged"
              :d="brickToUxPath(brick.y)"
              fill="none"
              :stroke="brick.color"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="240"
              class="animate-beam"
              :style="{ animationDelay: brick.delay }"
            />
            <circle
              v-if="!reducedMotion && rolesMerged"
              r="3"
              :fill="brick.color"
              filter="url(#packet-glow)"
            >
              <animateMotion
                :path="brickToUxPath(brick.y)"
                dur="1.1s"
                :begin="brick.delay"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        </svg>

        <!-- COLONNE 1 : Sources (Prompt utilisateur, Codebase, GitHub/GitLab, Trackers, MCP) -->
        <div class="hero-3d-col absolute left-0 top-0 flex h-full w-[18.5%] flex-col justify-between py-3">
          <button
            v-for="node in sourceNodes"
            :key="node.id"
            type="button"
            class="hero-3d-node group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all duration-300"
            :class="
              phase === 0
                ? 'hero-3d-node-active-left bg-ink-950/95 text-white'
                : 'border-white/[0.08] bg-ink-950/85 text-slate-300 hover:text-white'
            "
            :style="
              phase === 0
                ? {
                    borderColor: `${node.color}99`,
                    backgroundColor: `${node.color}16`,
                    boxShadow: `0 6px 0 rgba(15, 23, 42, 0.92), 0 18px 28px ${node.color}2e`,
                  }
                : { borderColor: `${node.color}2e` }
            "
            @click="jumpToPhase(0)"
          >
            <span
              class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs transition-colors"
              :style="{
                borderColor: `${node.color}55`,
                backgroundColor: `${node.color}1c`,
                color: node.color,
              }"
            >
              <Icon :icon="node.icon" />
            </span>
            <span class="truncate text-[11px] font-semibold">{{ t(node.labelKey) }}</span>
          </button>
        </div>

        <!-- COLONNE 2 : Processeur 3D extrudé >AIx STUDIO -->
        <div
          role="button"
          tabindex="0"
          :aria-label="t('a11y.cpuPhase')"
          class="hero-3d-core absolute left-[32.2%] top-1/2 z-10 h-36 w-40 cursor-pointer"
          @click="jumpToPhase(1)"
          @keydown.enter.prevent="jumpToPhase(1)"
          @keydown.space.prevent="jumpToPhase(1)"
        >
          <div
            class="hero-3d-core-shadow pointer-events-none absolute -inset-4 rounded-3xl bg-black/75 blur-2xl"
            aria-hidden="true"
          ></div>
          <div
            class="hero-3d-cpu-pulse pointer-events-none absolute -inset-2 rounded-[28px] border border-vaix-cyan/45"
            aria-hidden="true"
          ></div>
          <div
            class="hero-3d-cpu-substrate pointer-events-none absolute -inset-2.5 rounded-[26px] border border-white/15 bg-ink-950/95"
            aria-hidden="true"
          >
            <span class="absolute left-2.5 top-2.5 h-2 w-2 rounded-full bg-vaix-orange/90 shadow-[0_0_8px_#FB8C1A]"></span>
          </div>

          <div class="hero-3d-cpu-pins pointer-events-none absolute inset-0" aria-hidden="true">
            <div class="absolute -left-3.5 bottom-4 top-4 flex flex-col justify-between">
              <span
                v-for="pin in 6"
                :key="'pl-' + pin"
                class="hero-3d-pin-pulse h-1.5 w-2.5 rounded-l-sm bg-gradient-to-r from-vaix-cyan/90 to-slate-400/70"
                :style="{ animationDelay: `${(pin - 1) * 0.16}s` }"
              ></span>
            </div>
            <div class="absolute -right-3.5 bottom-4 top-4 flex flex-col justify-between">
              <span
                v-for="pin in 6"
                :key="'pr-' + pin"
                class="hero-3d-pin-pulse h-1.5 w-2.5 rounded-r-sm bg-gradient-to-l from-vaix-orange/90 to-slate-400/70"
                :style="{ animationDelay: `${(pin - 1) * 0.16}s` }"
              ></span>
            </div>
            <div class="absolute -top-3 left-5 right-5 flex justify-between">
              <span
                v-for="pin in 6"
                :key="'pt-' + pin"
                class="hero-3d-pin-pulse h-2 w-1.5 rounded-t-sm bg-gradient-to-b from-slate-300/60 to-vaix-violet/65"
                :style="{ animationDelay: `${(pin - 1) * 0.16}s` }"
              ></span>
            </div>
            <div class="absolute -bottom-3 left-5 right-5 flex justify-between">
              <span
                v-for="pin in 6"
                :key="'pb-' + pin"
                class="hero-3d-pin-pulse h-2 w-1.5 rounded-b-sm bg-gradient-to-t from-slate-300/60 to-vaix-violet/65"
                :style="{ animationDelay: `${(pin - 1) * 0.16}s` }"
              ></span>
            </div>
          </div>

          <div
            class="hero-3d-core-mid pointer-events-none absolute inset-0 rounded-3xl border border-vaix-violet/50 bg-gradient-to-r from-vaix-cyan/35 via-vaix-violet/45 to-vaix-orange/35"
            aria-hidden="true"
          ></div>
          <div class="hero-3d-cpu-wall-front pointer-events-none absolute left-3 right-3 top-full h-[20px]" aria-hidden="true"></div>
          <div class="hero-3d-cpu-wall-left pointer-events-none absolute bottom-3 right-full top-3 w-[20px]" aria-hidden="true"></div>
          <div class="hero-3d-cpu-wall-right pointer-events-none absolute bottom-3 left-full top-3 w-[20px]" aria-hidden="true"></div>

          <div
            class="beta-frame hero-3d-cap animate-shimmer-border relative h-full w-full !rounded-3xl !p-[2px]"
            :class="phase === 1 ? 'shadow-[0_0_28px_rgba(110,231,255,0.3)]' : ''"
          >
            <div class="hero-3d-cpu-ihs relative flex h-full w-full flex-col items-center justify-center rounded-[22px] bg-ink-950/95 px-3 text-center backdrop-blur-xl">
              <span class="pointer-events-none absolute right-3 top-2 font-mono text-[7.5px] tracking-widest text-slate-500/80" aria-hidden="true">RUST · CORE</span>
              <div class="hero-3d-logo hero-3d-logo-float relative mb-2 flex h-12 w-12 items-center justify-center rounded-xl border border-vaix-cyan/45 bg-ink-900/95">
                <img :src="logoUrl" alt=">AIx STUDIO" class="h-8 w-8 object-contain" />
              </div>
              <div class="hero-3d-core-text">
                <p class="font-display text-xs font-bold text-white">{{ t('hero.circuitTitle') }}</p>
                <p class="mt-0.5 font-mono text-[9.5px] text-vaix-cyan">{{ t('hero.circuitSub') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- COLONNE 3 : Briques + LLM & 7 rôles qui se regroupent -->
        <div class="hero-3d-col absolute left-[45.8%] top-0 flex h-full w-[22.5%] flex-col justify-between py-3">
          <!-- 1. Cartographe 0-tok -->
          <button
            type="button"
            class="hero-3d-node flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-300"
            :class="
              phase >= 2
                ? 'hero-3d-node-active-right border-vaix-cyan/55 bg-vaix-cyan/12 text-white'
                : 'border-vaix-cyan/20 bg-ink-950/85 text-slate-300'
            "
            @click="jumpToPhase(2)"
          >
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-vaix-cyan/40 bg-vaix-cyan/15 text-xs text-vaix-cyan">
              <Icon icon="ri-radar-line" />
            </span>
            <span class="truncate text-[11px] font-semibold">{{ t('hero.node.cartographer') }}</span>
          </button>

          <!-- 2. LLM Local & Cloud + 7 rôles qui se regroupent en "Multi-Agents (7 rôles)" -->
          <button
            type="button"
            class="hero-3d-node flex flex-col gap-2 rounded-xl border p-2.5 text-left transition-all duration-300"
            :class="
              phase >= 2
                ? 'hero-3d-node-active-right border-vaix-orange/60 bg-vaix-orange/10 text-white'
                : 'border-vaix-orange/25 bg-ink-950/85 text-slate-300'
            "
            @click="jumpToPhase(2)"
          >
            <div class="flex w-full items-center justify-between gap-2">
              <span class="flex min-w-0 items-center gap-1.5">
                <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-vaix-orange/40 bg-vaix-orange/15 text-xs text-vaix-orange">
                  <Icon icon="ri-brain-line" />
                </span>
                <span class="truncate text-[11px] font-semibold">{{ t('hero.node.llms') }}</span>
              </span>
              <span class="rounded bg-vaix-orange/20 px-1.5 py-0.5 font-mono text-[9px] text-vaix-orange">7</span>
            </div>

            <!-- 7 rôles individuels -> regroupement en "Multi-Agents (7 rôles)" -->
            <div class="relative h-[54px] w-full overflow-hidden rounded-lg border border-white/[0.06] bg-ink-950/80 p-1.5">
              <div
                class="flex flex-wrap gap-1 transition-all duration-500"
                :class="rolesMerged ? 'scale-75 opacity-0' : 'scale-100 opacity-100'"
              >
                <span
                  v-for="r in roleChips"
                  :key="r.id"
                  class="rounded px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-white"
                  :style="{ backgroundColor: `${r.color}22`, border: `1px solid ${r.color}66`, color: r.color }"
                >
                  {{ r.label }}
                </span>
              </div>

              <div
                class="absolute inset-0 flex items-center justify-center gap-1.5 px-2 transition-all duration-500"
                :class="rolesMerged ? 'scale-100 opacity-100' : 'scale-110 opacity-0 pointer-events-none'"
              >
                <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-vaix-orange/50 bg-vaix-orange/20 text-xs text-vaix-orange">
                  <Icon icon="ri-team-line" />
                </span>
                <span class="truncate font-display text-[11px] font-bold text-white">
                  {{ t('hero.node.agents') }}
                </span>
              </div>
            </div>
          </button>

          <!-- 3. Fuzzy Diff & Undo -->
          <button
            type="button"
            class="hero-3d-node flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-300"
            :class="
              phase >= 2
                ? 'hero-3d-node-active-right border-vaix-pink/60 bg-vaix-pink/12 text-white'
                : 'border-vaix-pink/25 bg-ink-950/85 text-slate-300'
            "
            @click="jumpToPhase(2)"
          >
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-vaix-pink/40 bg-vaix-pink/15 text-xs text-vaix-pink">
              <Icon icon="ri-git-branch-line" />
            </span>
            <span class="truncate text-[11px] font-semibold">{{ t('hero.node.diff') }}</span>
          </button>

          <!-- 4. HUD Temps Réel -->
          <button
            type="button"
            class="hero-3d-node flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-all duration-300"
            :class="
              phase >= 2
                ? 'hero-3d-node-active-right border-emerald-400/55 bg-emerald-400/12 text-white'
                : 'border-emerald-400/20 bg-ink-950/85 text-slate-300'
            "
            @click="jumpToPhase(2)"
          >
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-400/15 text-xs text-emerald-400">
              <Icon icon="ri-dashboard-3-line" />
            </span>
            <span class="truncate text-[11px] font-semibold">{{ t('hero.node.hud') }}</span>
          </button>
        </div>

        <!-- COLONNE 4 : Exemple animé de réponse dans l'UX >AIx STUDIO -->
        <div
          role="button"
          tabindex="0"
          :aria-label="t('a11y.uxPhase')"
          class="hero-3d-ux absolute right-0 top-1/2 flex h-[338px] w-[27%] -translate-y-1/2 cursor-pointer flex-col justify-between rounded-2xl border bg-ink-950/95 p-3 text-left transition-all duration-300"
          :class="
            phase === 3
              ? 'hero-3d-ux-active border-emerald-400/50'
              : 'border-white/[0.09]'
          "
          @click="jumpToPhase(3)"
          @keydown.enter.prevent="jumpToPhase(3)"
          @keydown.space.prevent="jumpToPhase(3)"
        >
          <!-- Prompt utilisateur -->
          <div class="self-end rounded-lg border border-vaix-orange/40 bg-vaix-orange/10 px-2.5 py-1 text-[10px] font-medium text-slate-100">
            {{ t('hero.ux.prompt') }}
          </div>

          <!-- Bloc Réflexion de l'IA -->
          <div class="rounded-xl border border-white/[0.07] bg-white/[0.03] p-2">
            <div class="mb-1.5 flex items-center justify-between gap-1">
              <span class="flex items-center gap-1 font-display text-[10px] font-bold text-vaix-cyan">
                <Icon icon="ri-node-tree" class="text-xs" />
                {{ t('hero.ux.thinking') }}
              </span>
              <span
                class="rounded px-1.5 py-0.5 font-mono text-[8.5px] transition-colors"
                :class="uxStage >= 3 ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-slate-400'"
              >
                {{ uxStage >= 3 ? t('hero.ux.done') : '5 steps' }}
              </span>
            </div>

            <div class="flex flex-col gap-1">
              <div
                class="flex items-center justify-between rounded-md border px-2 py-1 text-[9.5px] transition-all duration-300"
                :class="uxStage >= 1 ? 'border-vaix-cyan/35 bg-vaix-cyan/10 text-white' : 'border-white/[0.05] text-slate-500'"
              >
                <span class="truncate">{{ t('hero.ux.step1') }}</span>
                <Icon icon="ri-check-line" :class="uxStage >= 1 ? 'text-emerald-400' : 'opacity-20'" />
              </div>
              <div
                class="flex items-center justify-between rounded-md border px-2 py-1 text-[9.5px] transition-all duration-300"
                :class="uxStage >= 1 ? 'border-vaix-blue/35 bg-vaix-blue/10 text-white' : 'border-white/[0.05] text-slate-500'"
              >
                <span class="truncate">{{ t('hero.ux.step2') }}</span>
                <span class="font-mono text-[8px] text-emerald-400">0 tok</span>
              </div>
              <div
                class="flex items-center justify-between rounded-md border px-2 py-1 text-[9.5px] transition-all duration-300"
                :class="uxStage >= 2 ? 'border-vaix-violet/40 bg-vaix-violet/10 text-white' : 'border-white/[0.05] text-slate-500'"
              >
                <span class="truncate">{{ t('hero.ux.step3') }}</span>
                <Icon icon="ri-check-line" :class="uxStage >= 2 ? 'text-emerald-400' : 'opacity-20'" />
              </div>
            </div>
          </div>

          <!-- Process Timeline -->
          <div
            class="flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[9.5px] transition-all duration-300"
            :class="uxStage >= 2 ? 'border-emerald-400/35 bg-emerald-400/10 text-white' : 'border-white/[0.06] bg-white/[0.02] text-slate-500'"
          >
            <span class="flex items-center gap-1.5 font-semibold">
              <Icon icon="ri-flashlight-line" class="text-emerald-400" />
              {{ t('hero.ux.timeline') }}
            </span>
            <span class="font-mono text-[9px] text-emerald-300">6.5s</span>
          </div>

          <!-- Plan d'action -->
          <div class="rounded-xl border border-white/[0.07] bg-white/[0.03] p-2">
            <div class="mb-1 flex items-center justify-between text-[9.5px]">
              <span class="font-semibold text-white">{{ t('hero.ux.plan') }}</span>
              <span class="font-mono text-[8.5px]" :class="uxStage >= 3 ? 'text-emerald-400' : 'text-slate-500'">
                {{ uxStage >= 3 ? '5/5' : '0/5' }}
              </span>
            </div>
            <div class="flex flex-col gap-1 text-[9px]">
              <div
                v-for="planKey in ['hero.ux.plan1', 'hero.ux.plan2', 'hero.ux.plan3']"
                :key="planKey"
                class="flex items-center gap-1.5 transition-colors duration-300"
                :class="uxStage >= 3 ? 'text-slate-200' : 'text-slate-500'"
              >
                <Icon icon="ri-checkbox-circle-line" :class="uxStage >= 3 ? 'text-emerald-400' : 'text-slate-600'" />
                <span class="truncate">{{ t(planKey) }}</span>
              </div>
            </div>
          </div>

          <!-- Barre mini statut UX -->
          <div class="flex items-center justify-between rounded-lg border border-white/[0.06] bg-ink-900/90 px-2 py-1 font-mono text-[8.5px] text-slate-400">
            <span class="text-vaix-cyan">&gt; Agent</span>
            <span class="text-emerald-400">● {{ t('hero.ux.autonomous') }}</span>
            <span>Local · 0 %</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Version Mobile / Tablette (< lg) : Flux vertical 4 étapes -->
    <div class="flex flex-col items-center gap-3 lg:hidden">
      <div class="flex flex-wrap justify-center gap-1.5">
        <span
          v-for="node in sourceNodes"
          :key="'m-' + node.id"
          class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium text-white"
          :style="{ borderColor: `${node.color}55`, backgroundColor: `${node.color}16` }"
        >
          <Icon :icon="node.icon" :style="{ color: node.color }" />
          <span>{{ t(node.labelKey) }}</span>
        </span>
      </div>

      <div class="h-4 w-px bg-gradient-to-b from-vaix-cyan to-vaix-violet"></div>

      <div class="beta-frame !rounded-2xl !p-[1.5px]">
        <div class="flex items-center gap-3 rounded-[14px] bg-ink-950 px-5 py-2.5">
          <img :src="logoUrl" alt=">AIx STUDIO" class="h-7 w-7 object-contain" />
          <div class="text-left">
            <p class="font-display text-sm font-bold text-white">{{ t('hero.circuitTitle') }}</p>
            <p class="font-mono text-[10px] text-vaix-cyan">{{ t('hero.circuitSub') }}</p>
          </div>
        </div>
      </div>

      <div class="h-4 w-px bg-gradient-to-b from-vaix-violet to-vaix-orange"></div>

      <div class="flex flex-wrap justify-center gap-1.5">
        <span
          v-for="brick in brickNodes"
          :key="'mb-' + brick.id"
          class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium text-white"
          :style="{ borderColor: `${brick.color}55`, backgroundColor: `${brick.color}16` }"
        >
          <Icon :icon="brick.icon" :style="{ color: brick.color }" />
          <span>{{ t(brick.labelKey) }}</span>
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-vaix-violet/45 bg-vaix-violet/15 px-2.5 py-1 text-[11px] font-semibold text-white">
          <Icon icon="ri-team-line" class="text-vaix-cyan" />
          <span>{{ t('hero.node.agents') }}</span>
        </span>
      </div>

      <div class="h-4 w-px bg-gradient-to-b from-vaix-orange to-emerald-400"></div>

      <div class="w-full max-w-sm rounded-xl border border-emerald-400/35 bg-ink-950/90 p-3 text-left text-xs">
        <div class="flex items-center justify-between font-mono text-[10px] text-emerald-300">
          <span>{{ t('hero.ux.thinking') }} · 5/5</span>
          <span>{{ t('hero.ux.done') }}</span>
        </div>
        <p class="mt-1 font-semibold text-white">{{ t('hero.ux.prompt') }}</p>
        <p class="mt-0.5 text-[11px] text-slate-400">{{ t('hero.ux.timeline') }}</p>
      </div>
    </div>

    <!-- Barre de télémétrie & phase active -->
    <div class="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-white/[0.06] bg-ink-950/80 px-4 py-2.5 sm:flex-row sm:items-center">
      <div class="flex min-w-0 items-center gap-2 text-xs">
        <span class="flex items-center gap-1">
          <button
            v-for="p in ([0, 1, 2, 3] as const)"
            :key="'dot-' + p"
            type="button"
            class="h-2 rounded-full transition-all"
            :class="phase === p ? 'w-5 bg-vaix-cyan' : 'w-2 bg-white/20 hover:bg-white/40'"
            :aria-current="phase === p ? 'step' : undefined"
            :aria-label="`Phase ${p + 1}`"
            @click="jumpToPhase(p)"
          ></button>
        </span>
        <span class="truncate text-inkText-400">{{ t(`hero.phase${phase}`) }}</span>
      </div>
      <span class="shrink-0 font-mono text-[11px] text-emerald-400">
        {{ t('hero.circuitFooter') }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.hero-3d-stage {
  perspective: 1400px;
}

.hero-3d-plane {
  transform: rotateX(8deg);
  transform-style: preserve-3d;
}

.hero-3d-floor {
  transform: translateZ(-20px);
  background-image: radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}

.hero-3d-col {
  transform-style: preserve-3d;
}

.hero-3d-node {
  transform: translateZ(18px);
  box-shadow:
    0 5px 0 rgba(15, 23, 42, 0.92),
    0 14px 24px rgba(0, 0, 0, 0.48);
}

.hero-3d-node-active-left {
  transform: translateZ(30px);
  box-shadow:
    0 6px 0 rgba(14, 116, 144, 0.65),
    0 18px 30px rgba(110, 231, 255, 0.22);
}

.hero-3d-node-active-right {
  transform: translateZ(30px);
  box-shadow:
    0 6px 0 rgba(194, 65, 12, 0.65),
    0 18px 30px rgba(251, 140, 26, 0.22);
}

.hero-3d-ux {
  transform: translateY(-50%) translateZ(20px);
  box-shadow:
    0 6px 0 rgba(15, 23, 42, 0.92),
    0 18px 32px rgba(0, 0, 0, 0.55);
}

.hero-3d-ux-active {
  transform: translateY(-50%) translateZ(32px);
  box-shadow:
    0 6px 0 rgba(16, 185, 129, 0.45),
    0 20px 36px rgba(52, 211, 153, 0.2);
}

.hero-3d-core {
  transform: translate(-50%, -50%) translateZ(44px);
  transform-style: preserve-3d;
}

.hero-3d-core-shadow {
  transform: translateZ(-42px);
}

.hero-3d-cpu-substrate {
  transform: translateZ(-20px);
  box-shadow:
    0 7px 0 rgba(15, 23, 42, 0.95),
    0 20px 34px rgba(0, 0, 0, 0.65);
}

.hero-3d-cpu-pins {
  transform: translateZ(-15px);
  transform-style: preserve-3d;
}

.hero-3d-core-mid {
  transform: translateZ(-10px);
}

.hero-3d-cpu-wall-front {
  transform-origin: top center;
  transform: rotateX(-90deg);
  background:
    repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.35) 0 4px, transparent 4px 10px),
    linear-gradient(90deg, rgba(110, 231, 255, 0.85) 0%, rgba(59, 130, 246, 0.8) 28%, rgba(124, 58, 237, 0.85) 55%, rgba(216, 27, 96, 0.8) 80%, rgba(251, 140, 26, 0.9) 100%);
  box-shadow: inset 0 -2px 6px rgba(0, 0, 0, 0.55);
}

.hero-3d-cpu-wall-left {
  transform-origin: right center;
  transform: rotateY(-90deg);
  background: linear-gradient(180deg, rgba(110, 231, 255, 0.75) 0%, rgba(59, 130, 246, 0.75) 50%, rgba(124, 58, 237, 0.75) 100%);
}

.hero-3d-cpu-wall-right {
  transform-origin: left center;
  transform: rotateY(90deg);
  background: linear-gradient(180deg, rgba(124, 58, 237, 0.75) 0%, rgba(216, 27, 96, 0.75) 50%, rgba(251, 140, 26, 0.8) 100%);
}

.hero-3d-cap {
  transform-style: preserve-3d;
}

.hero-3d-cpu-ihs {
  transform-style: preserve-3d;
  background-image:
    linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 45%, rgba(110, 231, 255, 0.04) 100%),
    radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px);
  background-size: 100% 100%, 10px 10px;
}

.hero-3d-logo {
  transform: translateZ(22px);
  box-shadow:
    0 5px 0 rgba(14, 116, 144, 0.7),
    0 14px 26px rgba(110, 231, 255, 0.35);
}

.hero-3d-core-text {
  transform: translateZ(10px);
}

.hero-3d-halo-pulse {
  animation: hero-halo-breathe 4.5s ease-in-out infinite;
}

.hero-3d-cpu-pulse {
  animation: hero-cpu-shockwave 3.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}

.hero-3d-pin-pulse {
  animation: hero-pin-shimmer 1.8s ease-in-out infinite;
}

.hero-3d-logo-float {
  animation: hero-logo-float 3.4s ease-in-out infinite;
}

@keyframes hero-halo-breathe {
  0%,
  100% {
    opacity: 0.55;
    transform: translate(-50%, -50%) scale(0.94);
  }
  50% {
    opacity: 0.95;
    transform: translate(-50%, -50%) scale(1.08);
  }
}

@keyframes hero-cpu-shockwave {
  0% {
    transform: translateZ(-12px) scale(0.96);
    opacity: 0.65;
  }
  100% {
    transform: translateZ(-12px) scale(1.24);
    opacity: 0;
  }
}

@keyframes hero-pin-shimmer {
  0%,
  100% {
    opacity: 0.45;
    filter: brightness(1);
  }
  50% {
    opacity: 1;
    filter: brightness(1.55);
  }
}

@keyframes hero-logo-float {
  0%,
  100% {
    transform: translateZ(20px);
  }
  50% {
    transform: translateZ(26px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-3d-halo-pulse,
  .hero-3d-cpu-pulse,
  .hero-3d-pin-pulse,
  .hero-3d-logo-float {
    animation: none !important;
  }
}
</style>
