<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const { t } = useI18n();
const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix.svg`;

interface SyncStream {
  id: 'messages' | 'keys' | 'docs' | 'info';
  code: string;
  icon: string;
  titleKey: string;
  subKey: string;
  pillKey: string;
  traceKey: string;
  iconStyle: string;
  pillStyle: string;
  activeBorder: string;
  layerStyle: string;
  layerLabelColor: string;
  layerClass: string;
}

interface SyncUser {
  id: string;
  label: string;
  icon: string;
  chipPosClass: string;
  chipRimClass: string;
  railClass: string;
  pulseClass: string;
  streamId: SyncStream['id'];
}

const streams: SyncStream[] = [
  {
    id: 'messages',
    code: '.MSG',
    icon: 'ri-chat-3-line',
    titleKey: 'sync.stream.messages.title',
    subKey: 'sync.stream.messages.sub',
    pillKey: 'sync.stream.messages.pill',
    traceKey: 'sync.stream.messages.trace',
    iconStyle: 'border-vaix-cyan/40 bg-vaix-cyan/15 text-vaix-cyan',
    pillStyle: 'border-vaix-cyan/30 bg-vaix-cyan/10 text-vaix-cyan',
    activeBorder: '!border-vaix-cyan/60 shadow-[0_0_24px_rgba(110,231,255,0.2)]',
    layerStyle: 'border-vaix-cyan/60 bg-gradient-to-br from-vaix-cyan/20 via-vaix-blue/12 to-vaix-violet/20',
    layerLabelColor: 'text-vaix-cyan',
    layerClass: 'iso-layer-1',
  },
  {
    id: 'keys',
    code: '.KEYS',
    icon: 'ri-key-2-line',
    titleKey: 'sync.stream.keys.title',
    subKey: 'sync.stream.keys.sub',
    pillKey: 'sync.stream.keys.pill',
    traceKey: 'sync.stream.keys.trace',
    iconStyle: 'border-vaix-pink/40 bg-vaix-pink/15 text-vaix-orange',
    pillStyle: 'border-vaix-orange/35 bg-vaix-orange/15 text-vaix-orange',
    activeBorder: '!border-vaix-orange/60 shadow-[0_0_24px_rgba(251,140,26,0.2)]',
    layerStyle: 'border-vaix-orange/60 bg-gradient-to-br from-vaix-pink/20 via-vaix-red/12 to-vaix-orange/20',
    layerLabelColor: 'text-vaix-orange',
    layerClass: 'iso-layer-2',
  },
  {
    id: 'docs',
    code: '.DOCS',
    icon: 'ri-file-text-line',
    titleKey: 'sync.stream.docs.title',
    subKey: 'sync.stream.docs.sub',
    pillKey: 'sync.stream.docs.pill',
    traceKey: 'sync.stream.docs.trace',
    iconStyle: 'border-vaix-violet/40 bg-vaix-violet/15 text-vaix-violet',
    pillStyle: 'border-vaix-violet/35 bg-vaix-violet/15 text-slate-200',
    activeBorder: '!border-vaix-violet/60 shadow-[0_0_24px_rgba(124,58,237,0.24)]',
    layerStyle: 'border-vaix-violet/60 bg-gradient-to-br from-vaix-violet/22 via-vaix-pink/12 to-vaix-blue/20',
    layerLabelColor: 'text-slate-100',
    layerClass: 'iso-layer-3',
  },
  {
    id: 'info',
    code: '.INFO',
    icon: 'ri-shield-check-line',
    titleKey: 'sync.stream.info.title',
    subKey: 'sync.stream.info.sub',
    pillKey: 'sync.stream.info.pill',
    traceKey: 'sync.stream.info.trace',
    iconStyle: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
    pillStyle: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    activeBorder: '!border-emerald-400/60 shadow-[0_0_24px_rgba(52,211,153,0.2)]',
    layerStyle: 'border-emerald-400/60 bg-gradient-to-br from-emerald-400/18 via-vaix-cyan/12 to-vaix-blue/15',
    layerLabelColor: 'text-emerald-300',
    layerClass: 'iso-layer-4',
  },
];

const users: SyncUser[] = [
  {
    id: 'lead',
    label: 'LEAD',
    icon: 'ri-shield-user-line',
    chipPosClass: 'left-[169px] top-[10px]',
    chipRimClass: 'from-vaix-cyan via-vaix-blue to-vaix-violet',
    railClass: 'left-[199px] top-[72px] h-[44px] w-[2px]',
    pulseClass: 'iso-pulse-down from-vaix-cyan to-vaix-blue',
    streamId: 'info',
  },
  {
    id: 'dev1',
    label: 'DEV 1',
    icon: 'ri-user-line',
    chipPosClass: 'left-[10px] top-[169px]',
    chipRimClass: 'from-vaix-pink via-vaix-red to-vaix-orange',
    railClass: 'left-[72px] top-[199px] h-[2px] w-[44px]',
    pulseClass: 'iso-pulse-right from-vaix-pink to-vaix-orange',
    streamId: 'keys',
  },
  {
    id: 'dev2',
    label: 'DEV 2',
    icon: 'ri-user-line',
    chipPosClass: 'left-[169px] top-[328px]',
    chipRimClass: 'from-vaix-violet via-vaix-pink to-vaix-blue',
    railClass: 'left-[199px] top-[284px] h-[44px] w-[2px]',
    pulseClass: 'iso-pulse-up from-vaix-violet to-vaix-pink',
    streamId: 'docs',
  },
  {
    id: 'dev3',
    label: 'DEV 3',
    icon: 'ri-user-line',
    chipPosClass: 'left-[328px] top-[169px]',
    chipRimClass: 'from-emerald-400 via-vaix-cyan to-vaix-blue',
    railClass: 'left-[284px] top-[199px] h-[2px] w-[44px]',
    pulseClass: 'iso-pulse-left from-emerald-400 to-vaix-cyan',
    streamId: 'messages',
  },
];

const activeId = ref<SyncStream['id']>('keys');
const pausedByUser = ref(false);
let cycleTimer: number | undefined;

const activeStream = computed(() => streams.find((s) => s.id === activeId.value) ?? streams[1]);

function selectStream(id: SyncStream['id']): void {
  activeId.value = id;
  pausedByUser.value = true;
}

onMounted(() => {
  cycleTimer = window.setInterval(() => {
    if (pausedByUser.value) return;
    const idx = streams.findIndex((s) => s.id === activeId.value);
    activeId.value = streams[(idx + 1) % streams.length].id;
  }, 3600);
});

onUnmounted(() => {
  window.clearInterval(cycleTimer);
});
</script>

<template>
  <section id="sync" class="relative overflow-hidden py-16 sm:py-24">
    <!-- Halos DA -->
    <div
      class="animate-float-slow pointer-events-none absolute left-[-10%] top-12 h-[280px] w-[280px] rounded-full bg-vaix-cyan/12 blur-[120px] sm:h-[380px] sm:w-[380px]"
      aria-hidden="true"
    ></div>
    <div
      class="animate-float-slower pointer-events-none absolute right-[-8%] bottom-12 h-[280px] w-[280px] rounded-full bg-vaix-pink/12 blur-[120px] sm:h-[380px] sm:w-[380px]"
      aria-hidden="true"
    ></div>

    <div class="container-vaix relative">
      <!-- En-tête -->
      <div class="mx-auto max-w-3xl text-center">
        <div v-reveal class="mb-5 flex flex-wrap items-center justify-center gap-3">
          <p class="badge"><span class="font-mono text-vaix-cyan">07</span> {{ t('sync.badge') }}</p>
          <span class="badge border-emerald-400/35 bg-emerald-400/10 !text-emerald-300">
            <Icon icon="ri-lock-line" />
            {{ t('sync.e2eeBadge') }}
          </span>
        </div>
        <h2 v-reveal="80" class="section-title">
          {{ t('sync.titleA') }} <span class="text-gradient-ai">{{ t('sync.titleB') }}</span>{{ ' ' }}<span class="text-gradient-x">{{ t('sync.titleC') }}</span>
        </h2>
        <p v-reveal="140" class="mt-5 text-base text-inkText-400 sm:text-lg">
          {{ t('sync.subtitle') }}
        </p>
      </div>

      <!-- Scène 3D Isométrique + Contrôleur des 4 flux -->
      <div
        v-reveal="200"
        class="mt-12 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/[0.08] bg-ink-900/65 p-5 shadow-2xl backdrop-blur-xl sm:p-8 lg:grid-cols-[1.08fr_0.92fr]"
      >
        <!-- Gauche : 4 Utilisateurs connectés -> Processeur >AIx-Sync absorbant les 4 couches -->
        <div class="relative flex h-[340px] items-center justify-center overflow-hidden sm:h-[420px]">
          <div
            class="pointer-events-none absolute h-56 w-56 rounded-full bg-gradient-to-tr from-vaix-cyan/25 via-vaix-violet/30 to-vaix-pink/25 blur-[64px]"
            aria-hidden="true"
          ></div>

          <div class="iso-stage scale-[0.68] sm:scale-[0.88] xl:scale-100">
            <div class="iso-plane relative h-[400px] w-[400px]">
              <!-- 4 Rails reliant les utilisateurs au processeur central -->
              <div
                v-for="u in users"
                :key="'rail-' + u.id"
                class="absolute overflow-hidden rounded-full bg-white/15"
                :class="u.railClass"
              >
                <span
                  class="iso-pulse absolute block rounded-full bg-gradient-to-r opacity-85"
                  :class="u.pulseClass"
                ></span>
              </div>

              <!-- 4 Satellites Utilisateurs 3D -->
              <div
                v-for="u in users"
                :key="'user-' + u.id"
                class="iso-chip absolute h-[62px] w-[62px]"
                :class="u.chipPosClass"
                :aria-label="u.label"
              >
                <!-- Épaisseur 3D colorée -->
                <span
                  class="absolute inset-0 translate-z-[-6px] rounded-xl bg-gradient-to-br opacity-90"
                  :class="u.chipRimClass"
                ></span>
                <!-- Face supérieure utilisateur -->
                <span
                  class="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-white/25 bg-ink-950/95 p-1.5 shadow-lg"
                >
                  <span class="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]"></span>
                  <Icon :icon="u.icon" class="text-base text-white" />
                  <span class="mt-0.5 font-mono text-[8.5px] font-bold tracking-wider text-slate-300">
                    {{ u.label }}
                  </span>
                </span>
              </div>

              <!-- Brique centrale extrudée >AIx-Sync -->
              <div class="iso-core absolute left-[114px] top-[114px] h-[172px] w-[172px]">
                <div class="absolute inset-0 translate-z-[-14px] rounded-[26px] bg-gradient-to-br from-vaix-cyan via-vaix-violet to-vaix-orange opacity-85 shadow-[0_24px_45px_rgba(124,58,237,0.45)]"></div>
                <div class="absolute inset-0 translate-z-[-7px] rounded-[26px] bg-gradient-to-tr from-vaix-blue via-vaix-pink to-vaix-orange opacity-90"></div>
                <div class="iso-core-face relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[26px] border border-white/30 bg-ink-950/95 p-4 shadow-inner">
                  <span class="iso-absorb-ring pointer-events-none absolute inset-2 rounded-[20px] border border-vaix-cyan/60"></span>
                  <img :src="logoUrl" alt=">AIx-Sync" class="h-12 w-12 object-contain drop-shadow-[0_0_16px_rgba(110,231,255,0.55)]" />
                  <span class="mt-2 font-mono text-[10px] font-bold tracking-widest text-vaix-cyan">&gt;AIx-Sync</span>
                </div>
              </div>

              <!-- 4 Couches de données qui descendent et s'intègrent dans >AIx-Sync -->
              <div
                v-for="s in streams"
                :key="'layer-' + s.id"
                class="iso-layer pointer-events-none absolute left-[114px] top-[114px] h-[172px] w-[172px] rounded-[26px] border backdrop-blur-[2px]"
                :class="[s.layerClass, s.layerStyle]"
              >
                <div class="absolute bottom-3 right-3.5 flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest" :class="s.layerLabelColor">
                  <Icon :icon="s.icon" class="text-xs" />
                  <span>{{ s.code }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Droite : Liste interactive des 4 flux + télémétrie E2EE -->
        <div class="flex min-w-0 flex-col gap-3">
          <div class="mb-1 flex flex-wrap items-center justify-between gap-2">
            <span class="font-display text-sm font-bold text-white">{{ t('sync.hubTitle') }} · {{ t('sync.hubSub') }}</span>
            <div class="flex flex-wrap gap-1.5">
              <span class="rounded-md border border-vaix-cyan/25 bg-vaix-cyan/10 px-2 py-0.5 font-mono text-[10px] text-vaix-cyan">
                {{ t('sync.modeOfficial') }}
              </span>
              <span class="rounded-md border border-vaix-violet/30 bg-vaix-violet/15 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                {{ t('sync.modeDocker') }}
              </span>
            </div>
          </div>

          <button
            v-for="s in streams"
            :key="s.id"
            type="button"
            :aria-pressed="activeId === s.id"
            class="group flex w-full flex-col gap-2 rounded-2xl border border-white/[0.08] bg-ink-950/85 p-3.5 text-left transition-all duration-300 hover:border-white/20"
            :class="activeId === s.id ? s.activeBorder : ''"
            @mouseenter="selectStream(s.id)"
            @click="selectStream(s.id)"
          >
            <div class="flex items-center justify-between gap-3">
              <div class="flex min-w-0 items-center gap-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-lg" :class="s.iconStyle">
                  <Icon :icon="s.icon" />
                </span>
                <div class="min-w-0">
                  <p class="truncate font-display text-sm font-bold text-white">{{ t(s.titleKey) }}</p>
                  <p class="truncate text-xs text-inkText-400">{{ t(s.subKey) }}</p>
                </div>
              </div>
              <span class="inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold" :class="s.pillStyle">
                <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
                {{ t(s.pillKey) }}
              </span>
            </div>
            <div v-if="s.id === 'keys'" class="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div class="hud-bar h-full w-[64%] rounded-full bg-gradient-to-r from-vaix-pink via-vaix-red to-vaix-orange"></div>
            </div>
          </button>

          <!-- Barre de télémétrie chiffrée -->
          <div class="mt-1 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] px-3.5 py-2.5 text-xs">
            <Icon icon="ri-lock-line" class="shrink-0 text-emerald-400" />
            <code class="min-w-0 truncate font-mono text-[11px] text-vaix-cyan">{{ t(activeStream.traceKey) }}</code>
          </div>
        </div>
      </div>

      <!-- 3 cartes de bénéfices sous le schéma -->
      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <article
          v-for="(card, i) in [
            { icon: 'ri-lock-line', key: 'e2ee', color: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300' },
            { icon: 'ri-key-2-line', key: 'quotas', color: 'border-vaix-orange/35 bg-vaix-orange/10 text-vaix-orange' },
            { icon: 'ri-server-line', key: 'deploy', color: 'border-vaix-cyan/35 bg-vaix-cyan/10 text-vaix-cyan' },
          ]"
          :key="card.key"
          v-reveal="i * 80"
          v-spotlight
          class="spotlight-card"
        >
          <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border text-xl" :class="card.color">
            <Icon :icon="card.icon" />
          </div>
          <h3 class="font-display text-base font-bold text-white">{{ t(`sync.card.${card.key}.title`) }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-inkText-400">{{ t(`sync.card.${card.key}.desc`) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.iso-stage {
  perspective: 1100px;
}

.iso-plane {
  transform: rotateX(56deg) rotateZ(-45deg);
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.iso-core,
.iso-chip,
.iso-layer {
  transform-style: preserve-3d;
}

.translate-z-\[-6px\] {
  transform: translateZ(-6px);
}
.translate-z-\[-7px\] {
  transform: translateZ(-7px);
}
.translate-z-\[-14px\] {
  transform: translateZ(-14px);
}

/* Descente et intégration des 4 couches (.MSG, .KEYS, .DOCS, .INFO) dans >AIx-Sync */
@keyframes iso-descend {
  0% {
    transform: translateZ(195px) scale(1.05);
    opacity: 0;
  }
  14% {
    transform: translateZ(165px) scale(1.02);
    opacity: 1;
  }
  68% {
    transform: translateZ(10px) scale(1);
    opacity: 0.95;
  }
  82%, 100% {
    transform: translateZ(0px) scale(0.95);
    opacity: 0;
  }
}

/* Réaction du processeur à chaque absorption de couche (toutes les 2 s) */
@keyframes core-absorb {
  0%, 100% {
    transform: translateZ(0px);
  }
  14% {
    transform: translateZ(-4px);
  }
  34% {
    transform: translateZ(0px);
  }
}

@keyframes core-flash {
  0%, 100% {
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: inset 0 0 18px rgba(110, 231, 255, 0.08);
  }
  16% {
    border-color: rgba(110, 231, 255, 0.85);
    box-shadow: inset 0 0 36px rgba(110, 231, 255, 0.35), 0 0 28px rgba(124, 58, 237, 0.55);
  }
}

@keyframes absorb-ring {
  0% {
    transform: scale(0.75);
    opacity: 0;
  }
  16% {
    transform: scale(0.96);
    opacity: 0.9;
  }
  60%, 100% {
    transform: scale(1.16);
    opacity: 0;
  }
}

.iso-core {
  animation: core-absorb 2s ease-out 1.6s infinite;
}

.iso-core-face {
  animation: core-flash 2s ease-out 1.6s infinite;
}

.iso-absorb-ring {
  animation: absorb-ring 2s ease-out 1.6s infinite;
}

.iso-layer-1 {
  animation: iso-descend 8s cubic-bezier(0.4, 0, 0.2, 1) 0s infinite both;
}
.iso-layer-2 {
  animation: iso-descend 8s cubic-bezier(0.4, 0, 0.2, 1) 2s infinite both;
}
.iso-layer-3 {
  animation: iso-descend 8s cubic-bezier(0.4, 0, 0.2, 1) 4s infinite both;
}
.iso-layer-4 {
  animation: iso-descend 8s cubic-bezier(0.4, 0, 0.2, 1) 6s infinite both;
}

/* Impulsions lumineuses des utilisateurs vers le processeur central */
@keyframes pulse-down {
  0% { top: -16px; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
}
@keyframes pulse-up {
  0% { bottom: -16px; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { bottom: 100%; opacity: 0; }
}
@keyframes pulse-right {
  0% { left: -16px; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}
@keyframes pulse-left {
  0% { right: -16px; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { right: 100%; opacity: 0; }
}

.iso-pulse-down {
  width: 2px;
  height: 16px;
  left: 0;
  animation: pulse-down 2.2s linear infinite;
}
.iso-pulse-up {
  width: 2px;
  height: 16px;
  left: 0;
  animation: pulse-up 2.2s linear 0.55s infinite;
}
.iso-pulse-right {
  height: 2px;
  width: 16px;
  top: 0;
  animation: pulse-right 2.2s linear 1.1s infinite;
}
.iso-pulse-left {
  height: 2px;
  width: 16px;
  top: 0;
  animation: pulse-left 2.2s linear 1.65s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .iso-core,
  .iso-core-face,
  .iso-absorb-ring,
  .iso-layer-1,
  .iso-layer-2,
  .iso-layer-3,
  .iso-layer-4,
  .iso-pulse-down,
  .iso-pulse-up,
  .iso-pulse-right,
  .iso-pulse-left {
    animation: none;
  }
  .iso-layer-1 { transform: translateZ(40px); opacity: 1; }
  .iso-layer-2 { transform: translateZ(80px); opacity: 1; }
  .iso-layer-3 { transform: translateZ(120px); opacity: 1; }
  .iso-layer-4 { transform: translateZ(160px); opacity: 1; }
}
</style>
