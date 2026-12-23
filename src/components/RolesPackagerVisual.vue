<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const { t } = useI18n();
const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix.svg`;

interface RoleModule {
  id: string;
  key: string;
  icon: string;
  color: string;
  y: number;
}

const roles: RoleModule[] = [
  { id: 'intent', key: 'agents.pack.role1', icon: 'ri-compass-discover-line', color: '#6EE7FF', y: 18 },
  { id: 'cartographer', key: 'agents.pack.role2', icon: 'ri-radar-line', color: '#38BDF8', y: 54 },
  { id: 'architect', key: 'agents.pack.role3', icon: 'ri-mind-map', color: '#3B82F6', y: 90 },
  { id: 'uxui', key: 'agents.pack.role4', icon: 'ri-palette-line', color: '#7C3AED', y: 126 },
  { id: 'code', key: 'agents.pack.role5', icon: 'ri-code-s-slash-line', color: '#D81B60', y: 162 },
  { id: 'refactor', key: 'agents.pack.role6', icon: 'ri-tools-line', color: '#F43F5E', y: 198 },
  { id: 'reviewer', key: 'agents.pack.role7', icon: 'ri-shield-check-line', color: '#FB8C1A', y: 234 },
];

const step = ref(0);
const reducedMotion = ref(false);
let packTimer: number | undefined;

const activeRoleIndex = computed(() => (step.value < roles.length ? step.value : -1));
const packagedCount = computed(() => Math.min(roles.length, step.value + 1));
const isComplete = computed(() => step.value >= roles.length);

const activeRole = computed<RoleModule | null>(() => {
  return activeRoleIndex.value >= 0 ? roles[activeRoleIndex.value] ?? null : null;
});

function conduitPath(y: number): string {
  return `M 0 ${y} C 34 ${y}, 46 126, 80 126`;
}

function selectRole(index: number): void {
  step.value = index;
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion.value) {
    step.value = roles.length;
    return;
  }

  packTimer = window.setInterval(() => {
    step.value = step.value >= 9 ? 0 : step.value + 1;
  }, 750);
});

onUnmounted(() => {
  window.clearInterval(packTimer);
});
</script>

<template>
  <div class="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-4 backdrop-blur-xl sm:p-5">
    <!-- En-tête compact -->
    <div class="mb-4 flex items-center justify-between gap-2">
      <span class="badge !normal-case !tracking-normal border-vaix-cyan/30 bg-vaix-cyan/10 !text-vaix-cyan">
        <Icon icon="ri-box-3-line" />
        {{ t('agents.pack.badge') }}
      </span>
      <span class="font-mono text-xs font-semibold" :class="isComplete ? 'text-emerald-400' : 'text-slate-300'">
        {{ String(packagedCount).padStart(2, '0') }} / 07
      </span>
    </div>

    <!-- Flux 3D 3 colonnes : 7 rôles -> faisceau -> bloc >AIx STUDIO multicouche -->
    <div class="pack-3d-stage">
      <div class="pack-3d-plane grid grid-cols-1 items-center gap-3 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,0.28fr)_minmax(0,1.15fr)] sm:gap-2">
        <!-- Colonne gauche : 7 rôles flottants -->
        <div class="pack-3d-col flex min-w-0 flex-col gap-1.5">
          <button
            v-for="(role, idx) in roles"
            :key="role.id"
            type="button"
            class="pack-3d-role group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-all duration-300"
            :class="
              activeRoleIndex === idx
                ? 'pack-3d-role-active border-white/30 bg-white/[0.09] text-white'
                : idx < packagedCount
                  ? 'border-white/[0.06] bg-ink-950/60 text-slate-400'
                  : 'border-white/[0.06] bg-ink-950/90 text-slate-300 hover:border-white/20'
            "
            :style="
              activeRoleIndex === idx
                ? { borderColor: role.color, boxShadow: `0 5px 0 rgba(15, 23, 42, 0.9), 0 12px 22px ${role.color}33` }
                : undefined
            "
            @click="selectRole(idx)"
          >
            <span class="flex min-w-0 items-center gap-2">
              <span
                class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-xs"
                :style="{ color: role.color }"
              >
                <Icon :icon="role.icon" />
              </span>
              <span class="truncate">{{ t(role.key) }}</span>
            </span>
            <Icon
              icon="ri-check-line"
              class="shrink-0 text-xs text-emerald-400 transition-opacity duration-200"
              :class="idx < packagedCount ? 'opacity-100' : 'opacity-0'"
            />
          </button>
        </div>

        <!-- Colonne centrale : conduit SVG + capsule volante en arc 3D -->
        <div class="pack-3d-conduit relative hidden h-[252px] w-full sm:block" aria-hidden="true">
          <svg viewBox="0 0 80 252" preserveAspectRatio="none" class="h-full w-full overflow-visible">
            <g v-for="(role, idx) in roles" :key="'path-' + role.id">
              <path
                :d="conduitPath(role.y)"
                fill="none"
                :stroke="activeRoleIndex === idx ? role.color : idx < packagedCount ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.12)'"
                :stroke-width="activeRoleIndex === idx ? 2.2 : 1.2"
                class="transition-all duration-300"
              />
            </g>
          </svg>

          <!-- Capsule lumineuse du rôle en cours d'intégration -->
          <div
            v-if="activeRole && !reducedMotion"
            :key="'fly-' + step"
            class="role-fly-pill pointer-events-none absolute left-0 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border bg-ink-950 shadow-lg"
            :style="{
              top: `${(activeRole.y / 252) * 100}%`,
              '--start-offset': `${126 - activeRole.y}px`,
              borderColor: activeRole.color,
              color: activeRole.color,
              boxShadow: `0 0 14px ${activeRole.color}88`,
            }"
          >
            <Icon :icon="activeRole.icon" class="text-xs" />
          </div>
        </div>

        <!-- Colonne droite : Grand bloc 3D multicouche >AIx STUDIO -->
        <div class="pack-3d-chassis relative h-[244px] w-full min-w-0">
          <!-- 4 Couches de couleurs empilées en profondeur -->
          <div
            class="pack-slab-4 pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-br from-vaix-cyan via-vaix-violet to-vaix-orange opacity-80 shadow-[0_24px_48px_rgba(124,58,237,0.45)]"
            aria-hidden="true"
          ></div>
          <div
            class="pack-slab-3 pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-r from-vaix-cyan via-vaix-blue to-vaix-violet opacity-90"
            aria-hidden="true"
          ></div>
          <div
            class="pack-slab-2 pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-tr from-vaix-blue via-vaix-pink to-vaix-orange opacity-90"
            aria-hidden="true"
          ></div>
          <div
            class="pack-slab-1 pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-r from-vaix-violet via-vaix-pink to-vaix-orange opacity-95"
            aria-hidden="true"
          ></div>

          <!-- Face supérieure brillante -->
          <div class="pack-3d-chassis-inner relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[26px] border border-white/25 bg-ink-950/95 p-5 shadow-inner">
            <span
              class="pointer-events-none absolute inset-2.5 rounded-[18px] border transition-colors duration-300"
              :style="{ borderColor: isComplete ? 'rgba(52, 211, 153, 0.45)' : activeRole ? `${activeRole.color}66` : 'rgba(110, 231, 255, 0.35)' }"
              aria-hidden="true"
            ></span>

            <div class="relative mt-1 flex flex-col items-center text-center">
              <div class="pack-3d-logo flex h-16 w-16 items-center justify-center rounded-2xl border border-vaix-cyan/35 bg-vaix-blue/10">
                <img :src="logoUrl" alt=">AIx STUDIO" class="h-11 w-11 object-contain drop-shadow-[0_0_18px_rgba(110,231,255,0.6)]" />
              </div>
              <p class="mt-2.5 font-display text-sm font-bold tracking-wide text-white">&gt;AIx STUDIO</p>
              <p class="mt-0.5 h-4 font-mono text-[10px]" :class="isComplete ? 'text-emerald-400' : 'text-vaix-cyan'">
                {{ isComplete ? t('agents.pack.ready') : t('agents.pack.loading') }}
              </p>
            </div>

            <!-- Rack des 7 slots colorés + barre de progression -->
            <div class="w-full" style="transform-style: preserve-3d">
              <div class="mb-2.5 grid grid-cols-7 gap-1.5" style="transform-style: preserve-3d">
                <div
                  v-for="(role, idx) in roles"
                  :key="'slot-' + role.id"
                  class="flex h-9 flex-col items-center justify-center gap-1 rounded-lg border transition-all duration-300"
                  :class="
                    idx < packagedCount
                      ? 'pack-3d-slot-in scale-100 border-white/25 bg-white/[0.08] opacity-100'
                      : 'scale-95 border-white/[0.05] bg-white/[0.02] opacity-30'
                  "
                  :style="
                    idx < packagedCount
                      ? { borderColor: `${role.color}88`, boxShadow: `inset 0 0 12px ${role.color}28` }
                      : undefined
                  "
                  :title="t(role.key)"
                >
                  <Icon :icon="role.icon" class="text-xs" :style="{ color: role.color }" />
                  <span
                    class="h-1 w-3.5 rounded-full transition-all duration-300"
                    :style="{ backgroundColor: idx < packagedCount ? role.color : 'rgba(148,163,184,0.2)' }"
                  ></span>
                </div>
              </div>

              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-vaix-cyan via-vaix-violet to-vaix-orange transition-all duration-300"
                  :style="{ width: `${(packagedCount / roles.length) * 100}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pack-3d-stage {
  perspective: 1100px;
}

.pack-3d-plane {
  transform: rotateX(12deg) rotateY(-8deg);
  transform-style: preserve-3d;
}

.pack-3d-col,
.pack-3d-conduit {
  transform-style: preserve-3d;
}

.pack-3d-role {
  transform: translateZ(12px);
  box-shadow:
    0 3px 0 rgba(15, 23, 42, 0.9),
    0 8px 16px rgba(0, 0, 0, 0.4);
}

.pack-3d-role-active {
  transform: translateX(4px) translateZ(26px);
}

.pack-3d-chassis {
  transform: translateZ(24px);
  transform-style: preserve-3d;
}

.pack-slab-4 {
  transform: translate3d(0, 12px, -24px);
}

.pack-slab-3 {
  transform: translate3d(0, 8px, -17px);
}

.pack-slab-2 {
  transform: translate3d(0, 5px, -11px);
}

.pack-slab-1 {
  transform: translate3d(0, 2px, -5px);
}

.pack-3d-logo {
  transform: translateZ(16px);
  box-shadow: 0 6px 18px rgba(110, 231, 255, 0.25);
}

.pack-3d-slot-in {
  transform: translateZ(10px);
}

.role-fly-pill {
  animation: role-fly 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.pack-3d-chassis-inner {
  transform-style: preserve-3d;
}

@keyframes role-fly {
  0% {
    transform: translate3d(0, -50%, 28px) scale(0.95);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  50% {
    transform: translate3d(34px, calc(-50% + var(--start-offset, 0px) * 0.5), 44px) scale(1.06);
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  100% {
    transform: translate3d(68px, calc(-50% + var(--start-offset, 0px)), 24px) scale(0.65);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .role-fly-pill {
    animation: none !important;
  }
}
</style>
