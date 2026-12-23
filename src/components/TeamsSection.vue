<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import { openBetaModal } from '../composables/useBetaModal';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();
const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix.svg`;

const icComponents = [
  {
    id: 'lead',
    code: 'IC-01',
    role: 'LEAD · macOS',
    info: 'Presets & Rôles',
    osIcon: 'ri-apple-fill',
    posClass: 'left-[26px] top-[28px]',
    rimClass: 'from-vaix-cyan via-vaix-blue to-vaix-violet',
    iconClass: 'text-vaix-cyan',
    ledClass: 'bg-vaix-cyan',
    trace: 'M 142 68 L 195 68 L 235 108 L 235 154',
    grad: 'mb-grad-cyan',
    color: '#6EE7FF',
    dur: '1.9s',
    delay: '0s',
  },
  {
    id: 'back',
    code: 'IC-02',
    role: 'DEV BACK · WIN',
    info: 'Agents & Tests',
    osIcon: 'ri-windows-fill',
    posClass: 'bottom-[28px] left-[26px]',
    rimClass: 'from-vaix-pink via-vaix-red to-vaix-orange',
    iconClass: 'text-vaix-orange',
    ledClass: 'bg-vaix-orange',
    trace: 'M 142 312 L 195 312 L 235 272 L 235 226',
    grad: 'mb-grad-orange',
    color: '#FB8C1A',
    dur: '2.1s',
    delay: '0.5s',
  },
  {
    id: 'front',
    code: 'IC-03',
    role: 'DEV FRONT · macOS',
    info: 'Diffs & HUD',
    osIcon: 'ri-apple-fill',
    posClass: 'right-[26px] top-[28px]',
    rimClass: 'from-vaix-violet via-vaix-pink to-vaix-blue',
    iconClass: 'text-vaix-violet',
    ledClass: 'bg-vaix-violet',
    trace: 'M 418 68 L 365 68 L 325 108 L 325 154',
    grad: 'mb-grad-violet',
    color: '#7C3AED',
    dur: '1.8s',
    delay: '0.3s',
  },
  {
    id: 'ops',
    code: 'IC-04',
    role: 'DEVOPS · WIN',
    info: 'Quotas & E2EE',
    osIcon: 'ri-windows-fill',
    posClass: 'bottom-[28px] right-[26px]',
    rimClass: 'from-emerald-400 via-vaix-cyan to-vaix-blue',
    iconClass: 'text-emerald-300',
    ledClass: 'bg-emerald-400',
    trace: 'M 418 312 L 365 312 L 325 272 L 325 226',
    grad: 'mb-grad-emerald',
    color: '#34D399',
    dur: '2.2s',
    delay: '0.8s',
  },
];
</script>

<template>
  <section id="equipes" class="relative py-16 sm:py-24">
    <div aria-hidden="true" class="pointer-events-none absolute right-[-8%] top-10 h-[320px] w-[320px] rounded-full bg-vaix-violet/20 blur-[130px]"></div>
    <div class="container-vaix relative">
      <!-- Badges centrés au-dessus du cadre -->
      <div v-reveal class="mb-6 flex flex-wrap items-center justify-center gap-3">
        <p class="badge"><span class="font-mono text-vaix-cyan">06</span> {{ t('teams.badge') }}</p>
        <span class="badge border-vaix-orange/40 bg-vaix-orange/10 !text-vaix-orange">
          <span class="relative flex h-2 w-2">
            <span class="animate-pulse-ring absolute h-full w-full rounded-full bg-vaix-orange"></span>
            <span class="relative h-2 w-2 rounded-full bg-vaix-orange"></span>
          </span>
          {{ t('teams.beta') }}
        </span>
      </div>

      <!-- Cadre spécifique bêta : bordure dégradée conique -->
      <div v-reveal="80" class="beta-frame">
        <div class="relative rounded-3xl bg-ink-900/90 p-6 backdrop-blur sm:p-10 lg:p-14">
          <div class="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 class="section-title max-w-2xl">
                {{ t('teams.titleA') }} <span class="text-gradient-x">{{ t('teams.titleB') }}</span> {{ t('teams.titleC') }}
                <span class="text-gradient-ai">{{ t('teams.titleD') }}</span>
              </h2>
              <p class="mt-4 max-w-xl text-base text-slate-400 sm:text-lg">
                {{ t('teams.subtitle') }}
              </p>
            </div>

            <!-- Scène 3D Isométrique flottante : Processeur central >AIx + 4 composants IC (sans fond) -->
            <div class="relative flex h-[270px] items-center justify-center overflow-visible sm:h-[310px]">
              <!-- Halo ambiant discret sous le processeur -->
              <div
                class="pointer-events-none absolute h-56 w-56 rounded-full bg-gradient-to-tr from-vaix-cyan/15 via-vaix-violet/20 to-vaix-orange/15 blur-[65px]"
                aria-hidden="true"
              ></div>

              <div class="mb-stage scale-[0.54] sm:scale-[0.76] xl:scale-[0.86]">
                <div class="mb-board relative h-[380px] w-[560px]">

                <!-- Pistes de cuivre PCB gravées sur la carte mère -->
                <svg
                  viewBox="0 0 560 380"
                  class="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="mb-grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#6EE7FF" />
                      <stop offset="100%" stop-color="#538BF6" />
                    </linearGradient>
                    <linearGradient id="mb-grad-orange" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stop-color="#FB8C1A" />
                      <stop offset="100%" stop-color="#D81B60" />
                    </linearGradient>
                    <linearGradient id="mb-grad-violet" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stop-color="#7C3AED" />
                      <stop offset="100%" stop-color="#6EE7FF" />
                    </linearGradient>
                    <linearGradient id="mb-grad-emerald" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stop-color="#34D399" />
                      <stop offset="100%" stop-color="#6EE7FF" />
                    </linearGradient>
                    <filter id="mb-glow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <!-- Pistes orthogonales 90°/45° + signaux bidirectionnels -->
                  <g v-for="ic in icComponents" :key="'trace-' + ic.id">
                    <path
                      :d="ic.trace"
                      fill="none"
                      stroke="rgba(148,163,184,0.18)"
                      stroke-width="2"
                      stroke-linejoin="round"
                    />
                    <path
                      :d="ic.trace"
                      fill="none"
                      :stroke="`url(#${ic.grad})`"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      pathLength="240"
                      class="animate-beam"
                      :style="{ animationDelay: ic.delay }"
                    />
                    <!-- Impulsion composant -> CPU >AIx -->
                    <circle r="3.4" :fill="ic.color" filter="url(#mb-glow)">
                      <animateMotion
                        :dur="ic.dur"
                        :begin="ic.delay"
                        repeatCount="indefinite"
                        :path="ic.trace"
                        keyPoints="0;1"
                        keyTimes="0;1"
                        calcMode="linear"
                      />
                    </circle>
                    <!-- Impulsion CPU >AIx -> composant -->
                    <circle r="2.6" fill="#FFFFFF" opacity="0.9" filter="url(#mb-glow)">
                      <animateMotion
                        :dur="ic.dur"
                        :begin="`${parseFloat(ic.delay) + 0.95}s`"
                        repeatCount="indefinite"
                        :path="ic.trace"
                        keyPoints="1;0"
                        keyTimes="0;1"
                        calcMode="linear"
                      />
                    </circle>
                  </g>
                </svg>

                <!-- Processeur central 3D extrudé : >AIx STUDIO -->
                <div class="mb-cpu absolute left-1/2 top-1/2 h-[132px] w-[132px] -translate-x-1/2 -translate-y-1/2">
                  <!-- Broches métalliques sur les 4 côtés du socket -->
                  <div class="pointer-events-none absolute -top-2 left-4 right-4 flex justify-between" aria-hidden="true">
                    <span v-for="n in 8" :key="'pt-' + n" class="h-2 w-1 rounded-t bg-slate-400/50"></span>
                  </div>
                  <div class="pointer-events-none absolute -bottom-2 left-4 right-4 flex justify-between" aria-hidden="true">
                    <span v-for="n in 8" :key="'pb-' + n" class="h-2 w-1 rounded-b bg-slate-400/50"></span>
                  </div>
                  <div class="pointer-events-none absolute -left-2 bottom-4 top-4 flex flex-col justify-between" aria-hidden="true">
                    <span v-for="n in 8" :key="'pl-' + n" class="h-1 w-2 rounded-l bg-slate-400/50"></span>
                  </div>
                  <div class="pointer-events-none absolute -right-2 bottom-4 top-4 flex flex-col justify-between" aria-hidden="true">
                    <span v-for="n in 8" :key="'pr-' + n" class="h-1 w-2 rounded-r bg-slate-400/50"></span>
                  </div>

                  <!-- Épaisseur 3D du processeur -->
                  <div class="mb-cpu-depth-2 absolute inset-0 rounded-2xl bg-gradient-to-br from-vaix-cyan via-vaix-violet to-vaix-orange opacity-90 shadow-[0_24px_45px_rgba(124,58,237,0.5)]"></div>
                  <div class="mb-cpu-depth-1 absolute inset-0 rounded-2xl bg-gradient-to-tr from-vaix-blue via-vaix-pink to-vaix-orange opacity-95"></div>

                  <!-- Surface supérieure silicium -->
                  <div class="mb-cpu-die relative flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/35 bg-ink-950/95 p-3 text-center shadow-inner">
                    <img :src="logoUrl" alt=">AIx STUDIO" class="h-11 w-11 object-contain drop-shadow-[0_0_16px_rgba(110,231,255,0.65)]" />
                    <span class="mt-1.5 font-mono text-[9.5px] font-bold tracking-widest text-vaix-cyan">&gt;AIx CPU</span>
                    <span class="mt-0.5 rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[8px] font-bold text-emerald-300">E2EE CORE</span>
                  </div>
                </div>

                <!-- 4 Composants électroniques 3D autour du processeur -->
                <div
                  v-for="ic in icComponents"
                  :key="ic.id"
                  class="mb-ic absolute h-[78px] w-[124px]"
                  :class="ic.posClass"
                >
                  <!-- Épaisseur 3D du composant -->
                  <div
                    class="mb-ic-depth absolute inset-0 rounded-xl bg-gradient-to-br opacity-90"
                    :class="ic.rimClass"
                  ></div>
                  <!-- Face supérieure du composant -->
                  <div class="relative flex h-full w-full flex-col justify-between rounded-xl border border-white/25 bg-ink-950/95 p-2.5 shadow-lg">
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-mono text-[8.5px] font-bold text-slate-500">{{ ic.code }}</span>
                      <div class="flex items-center gap-1">
                        <span class="mb-ic-led h-1.5 w-1.5 rounded-full" :class="ic.ledClass"></span>
                        <Icon :icon="ic.osIcon" class="text-xs" :class="ic.iconClass" />
                      </div>
                    </div>
                    <div>
                      <p class="truncate font-display text-[10px] font-bold text-white">{{ ic.role }}</p>
                      <p class="truncate font-mono text-[8.5px] text-slate-400">{{ ic.info }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            <article
              v-for="(tf, i) in site.teamFeatures"
              :key="tf.title"
              v-reveal="i * 90"
              v-spotlight
              class="spotlight-card !bg-white/[0.04]"
            >
              <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-vaix-violet/40 bg-vaix-violet/10 text-2xl text-vaix-cyan">
                <Icon :icon="tf.icon" />
              </div>
              <h3 class="font-display text-base font-bold text-white">{{ tf.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ tf.description }}</p>
            </article>
          </div>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button type="button" class="btn-primary !px-6 !py-3 text-sm" @click="() => openBetaModal()">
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

<style scoped>
.mb-stage {
  perspective: 1100px;
}

.mb-board {
  transform: rotateX(54deg) rotateZ(-30deg);
  transform-style: preserve-3d;
}

.mb-cpu {
  transform: translate(-50%, -50%) translateZ(16px);
  transform-style: preserve-3d;
  animation: cpu-levitate 4.5s ease-in-out infinite;
}

.mb-cpu-depth-1 {
  transform: translateZ(-8px);
}
.mb-cpu-depth-2 {
  transform: translateZ(-16px);
}

.mb-ic {
  transform: translateZ(10px);
  transform-style: preserve-3d;
}

.mb-ic-depth {
  transform: translateZ(-8px);
}

@keyframes cpu-levitate {
  0%, 100% {
    transform: translate(-50%, -50%) translateZ(16px);
  }
  50% {
    transform: translate(-50%, -50%) translateZ(22px);
  }
}

@keyframes ic-led-blink {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}

.mb-ic-led {
  animation: ic-led-blink 1.6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .mb-cpu,
  .mb-ic-led {
    animation: none;
  }
}
</style>
