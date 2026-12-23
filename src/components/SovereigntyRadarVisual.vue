<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const { t } = useI18n();

interface InternalNode {
  id: 'workstations' | 'llm' | 'sync';
  icon: string;
  labelKey: string;
  subKey: string;
  traceKey: string;
  posClass: string;
  accentClass: string;
}

const nodes: InternalNode[] = [
  {
    id: 'workstations',
    icon: 'ri-computer-line',
    labelKey: 'sovereignty.node.workstations.label',
    subKey: 'sovereignty.node.workstations.sub',
    traceKey: 'sovereignty.node.workstations.trace',
    posClass: 'left-1/2 top-5 -translate-x-1/2',
    accentClass: 'border-vaix-cyan/40 bg-vaix-cyan/15 text-vaix-cyan',
  },
  {
    id: 'llm',
    icon: 'ri-brain-line',
    labelKey: 'sovereignty.node.llm.label',
    subKey: 'sovereignty.node.llm.sub',
    traceKey: 'sovereignty.node.llm.trace',
    posClass: 'bottom-6 left-3 sm:left-5',
    accentClass: 'border-vaix-orange/40 bg-vaix-pink/15 text-vaix-orange',
  },
  {
    id: 'sync',
    icon: 'ri-server-line',
    labelKey: 'sovereignty.node.sync.label',
    subKey: 'sovereignty.node.sync.sub',
    traceKey: 'sovereignty.node.sync.trace',
    posClass: 'bottom-6 right-3 sm:right-5',
    accentClass: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
  },
];

const activeNodeId = ref<InternalNode['id']>('llm');
const pausedByUser = ref(false);
let cycleTimer: number | undefined;

const activeNode = computed(() => nodes.find((n) => n.id === activeNodeId.value) ?? nodes[1]);

function selectNode(id: InternalNode['id']): void {
  activeNodeId.value = id;
  pausedByUser.value = true;
}

onMounted(() => {
  cycleTimer = window.setInterval(() => {
    if (pausedByUser.value) return;
    const idx = nodes.findIndex((n) => n.id === activeNodeId.value);
    activeNodeId.value = nodes[(idx + 1) % nodes.length].id;
  }, 3800);
});

onUnmounted(() => {
  window.clearInterval(cycleTimer);
});
</script>

<template>
  <!-- Variante archivée : Périmètre Souverain Radar -->
  <div class="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/75 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
    <div class="relative z-20 flex flex-wrap items-center justify-between gap-3">
      <span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300">
        <span class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"></span>
        {{ t('sovereignty.zoneLabel') }}
      </span>
      <div class="flex items-center gap-2 rounded-full border border-vaix-red/40 bg-vaix-red/10 px-3 py-1 font-mono text-[11px] text-vaix-red">
        <Icon icon="ri-cloud-off-line" class="shrink-0" />
        <span>{{ t('sovereignty.cloudBlocked') }}</span>
        <span class="rounded bg-vaix-red/20 px-1.5 py-0.5 text-[9px] font-bold">{{ t('sovereignty.blockedTag') }}</span>
      </div>
    </div>

    <div class="relative mx-auto my-5 flex h-[330px] w-full max-w-[390px] items-center justify-center sm:h-[360px]">
      <div class="firewall-probe pointer-events-none absolute right-2 top-3 z-20 flex items-center gap-1 rounded-full border border-vaix-red/60 bg-ink-950/90 px-2 py-0.5 font-mono text-[9px] font-bold text-vaix-red" aria-hidden="true">
        <Icon icon="ri-forbid-2-line" />
        <span>WAN</span>
      </div>
      <div class="relative flex h-[290px] w-[290px] items-center justify-center rounded-full border border-dashed border-emerald-400/40 bg-ink-950/75 sm:h-[320px] sm:w-[320px]">
        <div class="radar-sweep pointer-events-none absolute inset-0 rounded-full" aria-hidden="true"></div>
        <div class="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-emerald-400/40 bg-ink-900/95 text-center">
          <Icon icon="ri-shield-star-line" class="text-2xl text-emerald-300" />
          <span class="mt-1 font-mono text-[10px] font-bold tracking-wider text-white">{{ t('sovereignty.centerLabel') }}</span>
        </div>
        <button
          v-for="node in nodes"
          :key="node.id"
          type="button"
          class="group absolute z-20 flex w-[132px] items-center gap-2 rounded-xl border px-2.5 py-2 text-left backdrop-blur-md transition-all duration-300 sm:w-[144px]"
          :class="[node.posClass, activeNodeId === node.id ? 'border-emerald-400/70 bg-ink-900/95' : 'border-white/15 bg-ink-950/90']"
          @mouseenter="selectNode(node.id)"
          @click="selectNode(node.id)"
        >
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm" :class="node.accentClass">
            <Icon :icon="node.icon" />
          </span>
          <span class="min-w-0">
            <span class="block truncate font-display text-[11px] font-bold text-white">{{ t(node.labelKey) }}</span>
            <span class="block truncate font-mono text-[9px] text-slate-400">{{ t(node.subKey) }}</span>
          </span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-ink-950/90 px-3.5 py-2.5 text-xs">
      <Icon :icon="activeNode.icon" class="shrink-0 text-emerald-300" />
      <code class="min-w-0 truncate font-mono text-[11px] text-vaix-cyan">{{ t(activeNode.traceKey) }}</code>
    </div>
  </div>
</template>

<style scoped>
@keyframes radar-sweep {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.radar-sweep {
  background: conic-gradient(from 0deg, rgba(52, 211, 153, 0.22) 0deg, rgba(110, 231, 255, 0.08) 42deg, transparent 85deg, transparent 360deg);
  animation: radar-sweep 8s linear infinite;
}
@keyframes firewall-bounce {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.9; }
  42% { transform: translate(-26px, 22px) scale(0.96); opacity: 1; }
  52% { transform: translate(-18px, 14px) scale(1.06); opacity: 1; }
  75% { transform: translate(4px, -4px) scale(0.92); opacity: 0.55; }
}
.firewall-probe {
  animation: firewall-bounce 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
</style>
