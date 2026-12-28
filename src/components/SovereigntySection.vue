<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import { openBetaModal } from '../composables/useBetaModal';
import Icon from './Icon.vue';

const { t } = useI18n();

interface MplsNode {
  id: 'inference' | 'sync' | 'siteEu' | 'siteUs' | 'gov';
  icon: string;
  titleKey: string;
  subKey: string;
  traceKey: string;
  cx: number;
  cy: number;
  leader: string;
  cardPosClass: string;
  iconStyle: string;
  activeBorder: string;
  dotColor: string;
}

const mplsNodes: MplsNode[] = [
  {
    id: 'inference',
    icon: 'ri-brain-line',
    titleKey: 'sovereignty.mpls.inference.title',
    subKey: 'sovereignty.mpls.inference.sub',
    traceKey: 'sovereignty.mpls.inference.trace',
    cx: 224,
    cy: 212,
    leader: 'M 224 212 L 182 104 L 146 104',
    cardPosClass: 'left-1 top-14 sm:left-3 sm:top-16',
    iconStyle: 'border-vaix-orange/45 bg-vaix-pink/15 text-vaix-orange',
    activeBorder: 'border-vaix-orange/70 shadow-[0_0_22px_rgba(251,140,26,0.28)]',
    dotColor: '#FB8C1A',
  },
  {
    id: 'sync',
    icon: 'ri-server-line',
    titleKey: 'sovereignty.mpls.sync.title',
    subKey: 'sovereignty.mpls.sync.sub',
    traceKey: 'sovereignty.mpls.sync.trace',
    cx: 332,
    cy: 162,
    leader: 'M 332 162 L 378 88 L 414 88',
    cardPosClass: 'right-1 top-11 sm:right-3 sm:top-12',
    iconStyle: 'border-emerald-400/45 bg-emerald-400/15 text-emerald-300',
    activeBorder: 'border-emerald-400/70 shadow-[0_0_22px_rgba(52,211,153,0.28)]',
    dotColor: '#34D399',
  },
  {
    id: 'siteEu',
    icon: 'ri-computer-line',
    titleKey: 'sovereignty.mpls.siteEu.title',
    subKey: 'sovereignty.mpls.siteEu.sub',
    traceKey: 'sovereignty.mpls.siteEu.trace',
    cx: 158,
    cy: 266,
    leader: 'M 158 266 L 122 224 L 96 224',
    cardPosClass: 'left-1 bottom-20 sm:left-3 sm:bottom-24',
    iconStyle: 'border-vaix-cyan/45 bg-vaix-cyan/15 text-vaix-cyan',
    activeBorder: 'border-vaix-cyan/70 shadow-[0_0_22px_rgba(110,231,255,0.28)]',
    dotColor: '#6EE7FF',
  },
  {
    id: 'siteUs',
    icon: 'ri-team-line',
    titleKey: 'sovereignty.mpls.siteUs.title',
    subKey: 'sovereignty.mpls.siteUs.sub',
    traceKey: 'sovereignty.mpls.siteUs.trace',
    cx: 378,
    cy: 230,
    leader: 'M 378 230 L 412 184 L 442 184',
    cardPosClass: 'right-1 top-[148px] sm:right-3 sm:top-[152px]',
    iconStyle: 'border-vaix-blue/45 bg-vaix-blue/15 text-vaix-cyan',
    activeBorder: 'border-vaix-blue/70 shadow-[0_0_22px_rgba(83,139,246,0.28)]',
    dotColor: '#538BF6',
  },
  {
    id: 'gov',
    icon: 'ri-shield-star-line',
    titleKey: 'sovereignty.mpls.gov.title',
    subKey: 'sovereignty.mpls.gov.sub',
    traceKey: 'sovereignty.mpls.gov.trace',
    cx: 326,
    cy: 304,
    leader: 'M 326 304 L 386 286 L 424 286',
    cardPosClass: 'bottom-6 right-1 sm:bottom-8 sm:right-3',
    iconStyle: 'border-vaix-violet/45 bg-vaix-violet/20 text-vaix-violet',
    activeBorder: 'border-vaix-violet/70 shadow-[0_0_22px_rgba(124,58,237,0.3)]',
    dotColor: '#7C3AED',
  },
];

// Tunnels MPLS privés reliant les sites & datacenters sur le globe
const mplsTunnels = [
  { id: 'm1', d: 'M 158 266 Q 190 220 224 212', grad: 'mpls-cyan', color: '#6EE7FF', delay: '0s', dur: '1.9s', reverse: false },
  { id: 'm2', d: 'M 224 212 Q 278 164 332 162', grad: 'mpls-orange', color: '#FB8C1A', delay: '0.4s', dur: '2.1s', reverse: false },
  { id: 'm3', d: 'M 332 162 Q 368 186 378 230', grad: 'mpls-emerald', color: '#34D399', delay: '0.8s', dur: '1.8s', reverse: false },
  { id: 'm4', d: 'M 378 230 Q 362 276 326 304', grad: 'mpls-violet', color: '#D81B60', delay: '1.2s', dur: '2.2s', reverse: true },
  { id: 'm5', d: 'M 158 266 Q 245 316 326 304', grad: 'mpls-cyan', color: '#6EE7FF', delay: '0.6s', dur: '2.5s', reverse: false },
  { id: 'm6', d: 'M 224 212 Q 290 250 326 304', grad: 'mpls-emerald', color: '#34D399', delay: '1.5s', dur: '2.0s', reverse: true },
];

const pillars = [
  {
    key: 'llm',
    icon: 'ri-brain-line',
    iconClass: 'border-vaix-orange/40 bg-vaix-pink/15 text-vaix-orange',
  },
  {
    key: 'sync',
    icon: 'ri-server-line',
    iconClass: 'border-vaix-cyan/40 bg-vaix-cyan/15 text-vaix-cyan',
  },
  {
    key: 'airgap',
    icon: 'ri-shield-star-line',
    iconClass: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
  },
];

const activeNodeId = ref<MplsNode['id']>('inference');
const pausedByUser = ref(false);
let cycleTimer: number | undefined;

const activeNode = computed(() => mplsNodes.find((n) => n.id === activeNodeId.value) ?? mplsNodes[0]);

function selectNode(id: MplsNode['id']): void {
  activeNodeId.value = id;
  pausedByUser.value = true;
}

onMounted(() => {
  cycleTimer = window.setInterval(() => {
    if (pausedByUser.value) return;
    const idx = mplsNodes.findIndex((n) => n.id === activeNodeId.value);
    activeNodeId.value = mplsNodes[(idx + 1) % mplsNodes.length].id;
  }, 3600);
});

onUnmounted(() => {
  window.clearInterval(cycleTimer);
});
</script>

<template>
  <section id="souverainete" class="relative overflow-hidden py-16 sm:py-24">
    <!-- Halos Enterprise -->
    <div
      class="animate-float-slow pointer-events-none absolute right-[-10%] top-16 h-[300px] w-[300px] rounded-full bg-vaix-pink/12 blur-[130px] sm:h-[400px] sm:w-[400px]"
      aria-hidden="true"
    ></div>
    <div
      class="animate-float-slower pointer-events-none absolute left-[-8%] bottom-16 h-[260px] w-[260px] rounded-full bg-emerald-500/10 blur-[120px] sm:h-[360px] sm:w-[360px]"
      aria-hidden="true"
    ></div>

    <div class="container-vaix relative">
      <!-- En-tête -->
      <div class="mx-auto max-w-3xl text-center">
        <div v-reveal class="mb-5 flex flex-wrap items-center justify-center gap-3">
          <p class="badge border-vaix-orange/40 bg-vaix-orange/10 !text-vaix-orange">
            <Icon icon="ri-building-line" />
            {{ t('sovereignty.badge') }}
          </p>
          <span class="badge border-emerald-400/35 bg-emerald-400/10 !text-emerald-300">
            <Icon icon="ri-lock-2-line" />
            {{ t('sovereignty.pill') }}
          </span>
        </div>

        <h2 v-reveal="80" class="section-title">
          {{ t('sovereignty.titleA') }} <span class="text-gradient-x">{{ t('sovereignty.titleB') }}</span>
          {{ ' ' }}<span class="text-gradient-ai">{{ t('sovereignty.titleC') }}</span>
        </h2>

        <p v-reveal="140" class="mt-5 text-base text-inkText-400 sm:text-lg">
          {{ t('sovereignty.subtitle') }}
        </p>
      </div>

      <!-- Corps principal : Globe MPLS Souverain + 3 Piliers -->
      <div class="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <!-- Gauche : Globe filaire MPLS multi-sites animé -->
        <div
          v-reveal="180"
          class="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-950/90 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
        >
          <!-- En-tête réseau MPLS -->
          <div class="relative z-20 flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] font-bold text-emerald-300">
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
              {{ t('sovereignty.mpls.badge') }}
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full border border-vaix-red/40 bg-vaix-red/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-vaix-red">
              <Icon icon="ri-cloud-off-line" />
              {{ t('sovereignty.mpls.wanZero') }}
            </span>
          </div>

          <!-- Scène Globe + Cartes flottantes (Desktop sm+) -->
          <div class="relative mx-auto mt-2 hidden h-[380px] w-full max-w-[560px] sm:block">
            <svg
              viewBox="0 0 560 380"
              class="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <!-- Dégradé de fondu vertical sur le bas du globe -->
                <linearGradient id="globe-fade-mask" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
                  <stop offset="68%" stop-color="#ffffff" stop-opacity="0.9" />
                  <stop offset="96%" stop-color="#ffffff" stop-opacity="0" />
                </linearGradient>
                <mask id="globe-mask">
                  <rect x="0" y="0" width="560" height="380" fill="url(#globe-fade-mask)" />
                </mask>

                <radialGradient id="globe-glow" cx="50%" cy="35%" r="55%">
                  <stop offset="0%" stop-color="#538BF6" stop-opacity="0.24" />
                  <stop offset="60%" stop-color="#0f1524" stop-opacity="0.1" />
                  <stop offset="100%" stop-color="#070b14" stop-opacity="0" />
                </radialGradient>

                <filter id="packet-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient id="mpls-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#6EE7FF" />
                  <stop offset="100%" stop-color="#538BF6" />
                </linearGradient>
                <linearGradient id="mpls-orange" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#D81B60" />
                  <stop offset="100%" stop-color="#FB8C1A" />
                </linearGradient>
                <linearGradient id="mpls-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#34D399" />
                  <stop offset="100%" stop-color="#6EE7FF" />
                </linearGradient>
                <linearGradient id="mpls-violet" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#7C3AED" />
                  <stop offset="100%" stop-color="#D81B60" />
                </linearGradient>
              </defs>

              <!-- Globe filaire avec fondu en bas -->
              <g mask="url(#globe-mask)">
                <!-- Remplissage atmosphérique -->
                <circle cx="280" cy="255" r="158" fill="url(#globe-glow)" stroke="rgba(148,163,184,0.22)" stroke-width="1.2" />

                <!-- Parallèles (ellipses horizontales inclinées) -->
                <g fill="none" stroke="rgba(148,163,184,0.13)" stroke-width="1">
                  <ellipse cx="280" cy="126" rx="48" ry="15" />
                  <ellipse cx="280" cy="160" rx="108" ry="30" />
                  <ellipse cx="280" cy="204" rx="146" ry="40" />
                  <ellipse cx="280" cy="255" rx="158" ry="44" />
                  <ellipse cx="280" cy="306" rx="142" ry="38" />
                </g>

                <!-- Méridiens convergeant vers le pôle avec dérive cinétique -->
                <g fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1">
                  <line x1="280" y1="97" x2="280" y2="413" />
                  <ellipse cx="280" cy="255" rx="52" ry="158" class="meridian-pulse" />
                  <ellipse cx="280" cy="255" rx="104" ry="158" class="meridian-pulse meridian-delay" />
                  <ellipse cx="280" cy="255" rx="140" ry="158" />
                </g>

                <!-- Balayage atmosphérique autour du globe -->
                <circle
                  cx="280"
                  cy="255"
                  r="158"
                  fill="none"
                  stroke="url(#mpls-cyan)"
                  stroke-width="1.8"
                  stroke-dasharray="70 920"
                  stroke-linecap="round"
                  class="globe-rim-sweep"
                />

                <!-- Tunnels MPLS privés animés + paquets lumineux en orbite -->
                <g v-for="tItem in mplsTunnels" :key="tItem.id">
                  <path :d="tItem.d" fill="none" stroke="rgba(110,231,255,0.16)" stroke-width="1.5" />
                  <path
                    :d="tItem.d"
                    fill="none"
                    :stroke="`url(#${tItem.grad})`"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    pathLength="240"
                    :class="tItem.reverse ? 'animate-beam-reverse' : 'animate-beam'"
                    :style="{ animationDelay: tItem.delay }"
                  />
                  <!-- Paquet lumineux traçant le tunnel MPLS -->
                  <circle r="3.2" :fill="tItem.color" filter="url(#packet-glow)">
                    <animateMotion
                      :dur="tItem.dur"
                      :begin="tItem.delay"
                      repeatCount="indefinite"
                      :path="tItem.d"
                      :keyPoints="tItem.reverse ? '1;0' : '0;1'"
                      keyTimes="0;1"
                      calcMode="linear"
                    />
                  </circle>
                </g>
              </g>

              <!-- Lignes de rappel en pointillés animées vers les cartes flottantes -->
              <g v-for="n in mplsNodes" :key="'l-' + n.id">
                <path
                  :d="n.leader"
                  fill="none"
                  :stroke="activeNodeId === n.id ? n.dotColor : 'rgba(148,163,184,0.38)'"
                  :stroke-width="activeNodeId === n.id ? 1.8 : 1.1"
                  stroke-dasharray="4 4"
                  class="leader-flow transition-all duration-300"
                />
              </g>

              <!-- Points des sites physiques sur le globe (double onde) -->
              <g v-for="(n, idx) in mplsNodes" :key="'p-' + n.id">
                <circle
                  :cx="n.cx"
                  :cy="n.cy"
                  r="12"
                  fill="none"
                  :stroke="n.dotColor"
                  stroke-width="1.2"
                  class="mpls-ping"
                  :style="{ animationDelay: `${idx * 0.45}s` }"
                />
                <circle
                  :cx="n.cx"
                  :cy="n.cy"
                  r="12"
                  fill="none"
                  :stroke="n.dotColor"
                  stroke-width="1"
                  class="mpls-ping"
                  :style="{ animationDelay: `${idx * 0.45 + 1.3}s` }"
                />
                <circle
                  :cx="n.cx"
                  :cy="n.cy"
                  r="6"
                  fill="#070b14"
                  :stroke="n.dotColor"
                  stroke-width="2"
                />
                <circle :cx="n.cx" :cy="n.cy" r="2.8" :fill="n.dotColor" />
              </g>
            </svg>

            <!-- 5 Cartes flottantes de la stack répartie sur le MPLS -->
            <button
              v-for="(n, idx) in mplsNodes"
              :key="'card-' + n.id"
              type="button"
              :aria-pressed="activeNodeId === n.id"
              class="card-bob group absolute z-20 flex items-center gap-2 rounded-xl border bg-ink-900/95 px-2.5 py-2 text-left backdrop-blur-md transition-all duration-300"
              :class="[
                n.cardPosClass,
                activeNodeId === n.id ? n.activeBorder : 'border-white/15 hover:border-white/35',
              ]"
              :style="{ animationDelay: `${idx * 0.55}s` }"
              @mouseenter="selectNode(n.id)"
              @click="selectNode(n.id)"
            >
              <span
                class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm"
                :class="n.iconStyle"
              >
                <Icon :icon="n.icon" />
              </span>
              <span class="min-w-0">
                <span class="block truncate font-display text-[11px] font-bold text-white">{{ t(n.titleKey) }}</span>
                <span class="block truncate font-mono text-[9.5px] text-slate-400">{{ t(n.subKey) }}</span>
              </span>
            </button>
          </div>

          <!-- Version mobile compacte (< sm) -->
          <div class="mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
            <button
              v-for="n in mplsNodes"
              :key="'mob-' + n.id"
              type="button"
              :aria-pressed="activeNodeId === n.id"
              class="flex items-center justify-between gap-2 rounded-xl border bg-ink-900/90 p-3 text-left"
              :class="activeNodeId === n.id ? n.activeBorder : 'border-white/10'"
              @click="selectNode(n.id)"
            >
              <div class="flex items-center gap-2.5">
                <span class="flex h-8 w-8 items-center justify-center rounded-lg border text-base" :class="n.iconStyle">
                  <Icon :icon="n.icon" />
                </span>
                <div>
                  <p class="font-display text-xs font-bold text-white">{{ t(n.titleKey) }}</p>
                  <p class="font-mono text-[10px] text-slate-400">{{ t(n.subKey) }}</p>
                </div>
              </div>
              <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: n.dotColor }"></span>
            </button>
          </div>

          <!-- Barre de télémétrie MPLS en direct -->
          <div class="mt-3 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span class="rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                {{ t('sovereignty.statOutbound') }}
              </span>
              <span class="rounded-lg border border-vaix-cyan/25 bg-vaix-cyan/10 px-2.5 py-1 text-vaix-cyan">
                {{ t('sovereignty.statInference') }}
              </span>
              <span class="rounded-lg border border-vaix-orange/30 bg-vaix-orange/10 px-2.5 py-1 text-vaix-orange">
                {{ t('sovereignty.statLease') }}
              </span>
            </div>

            <div class="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-ink-900/90 px-3.5 py-2.5 text-xs">
              <Icon :icon="activeNode.icon" class="shrink-0 text-emerald-300" />
              <code class="min-w-0 truncate font-mono text-[11px] text-vaix-cyan">{{ t(activeNode.traceKey) }}</code>
            </div>
          </div>
        </div>

        <!-- Droite : 3 Piliers Souveraineté + CTA Enterprise -->
        <div class="flex flex-col gap-4">
          <article
            v-for="(p, i) in pillars"
            :key="p.key"
            v-reveal="i * 80"
            v-spotlight
            class="spotlight-card !p-5"
          >
            <div class="flex items-start gap-4">
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl"
                :class="p.iconClass"
              >
                <Icon :icon="p.icon" />
              </span>
              <div class="min-w-0">
                <h3 class="font-display text-base font-bold text-white">
                  {{ t(`sovereignty.pillar.${p.key}.title`) }}
                </h3>
                <p class="mt-1.5 text-sm leading-relaxed text-inkText-400">
                  {{ t(`sovereignty.pillar.${p.key}.desc`) }}
                </p>
              </div>
            </div>
          </article>

          <!-- Encart CTA Enterprise -->
          <div v-reveal="240" class="beta-frame !rounded-2xl !p-[1.5px]">
            <div class="flex flex-col gap-4 rounded-[14px] bg-ink-950/95 p-5 backdrop-blur">
              <p class="font-mono text-xs font-semibold text-vaix-orange">
                {{ t('sovereignty.priceNote') }}
              </p>
              <div class="flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:beta@vaix-studio.fr?subject=%5B%3EAIx%20STUDIO%5D%20Enterprise%20Souverainet%C3%A9"
                  class="btn-primary !w-full justify-center !py-3 !text-xs sm:!w-auto sm:!px-5"
                >
                  <Icon icon="ri-mail-line" />
                  <span>{{ t('sovereignty.ctaContact') }}</span>
                </a>
                <button
                  type="button"
                  class="btn-secondary !w-full justify-center !py-3 !text-xs sm:!w-auto sm:!px-5"
                  @click="() => openBetaModal()"
                >
                  <Icon icon="ri-shield-star-line" class="text-emerald-300" />
                  <span>{{ t('sovereignty.ctaBeta') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes mpls-ping {
  0% {
    transform: scale(0.7);
    opacity: 0.9;
  }
  100% {
    transform: scale(1.85);
    opacity: 0;
  }
}

.mpls-ping {
  transform-box: fill-box;
  transform-origin: center;
  animation: mpls-ping 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@keyframes globe-rim-sweep {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.globe-rim-sweep {
  transform-origin: 280px 255px;
  animation: globe-rim-sweep 9s linear infinite;
}

@keyframes meridian-pulse {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 0.95; }
}

.meridian-pulse {
  animation: meridian-pulse 4s ease-in-out infinite;
}
.meridian-delay {
  animation-delay: 2s;
}

@keyframes leader-flow {
  from { stroke-dashoffset: 16; }
  to { stroke-dashoffset: 0; }
}

.leader-flow {
  animation: leader-flow 1.4s linear infinite;
}

@keyframes card-bob {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}

.card-bob {
  animation: card-bob 4.2s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .mpls-ping,
  .globe-rim-sweep,
  .meridian-pulse,
  .leader-flow,
  .card-bob {
    animation: none;
  }
}
</style>
