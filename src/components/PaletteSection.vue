<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const { t } = useI18n();
const site = useSite();

/** Index de la commande active dans la maquette (navigation ↑↓ simulée). */
const activeIndex = ref(0);
/** Texte tapé dans le champ de recherche de la maquette. */
const query = ref('');
/** Cycle de frappe automatique pour rendre la maquette dynamique. */
let typeTimer: number | undefined;

/** Commandes filtrées par la saisie courante (insensible à la casse). */
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return site.value.paletteCommands;
  return site.value.paletteCommands.filter(
    (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q),
  );
});

/** Avance l'index actif quand la liste filtrée change. */

/** Avance l'index actif quand la liste filtrée change. */
function clampActive(): void {
  if (activeIndex.value >= filtered.value.length) activeIndex.value = Math.max(0, filtered.value.length - 1);
}

/** Frappe caractère par caractère d'une requête de démonstration dans le champ. */
function demoType(): void {
  const samples = ['preset', 'coût', 'cost', 'settings', ''];
  let s = 0;
  let i = 0;
  let deleting = false;
  typeTimer = window.setInterval(() => {
    const word = samples[s % samples.length];
    if (!deleting) {
      i += 1;
      query.value = word.slice(0, i);
      if (i >= word.length) {
        deleting = true;
        window.setTimeout(() => {}, 0);
      }
    } else {
      i -= 1;
      query.value = word.slice(0, i);
      if (i <= 0) {
        deleting = false;
        s += 1;
      }
    }
    clampActive();
  }, 140);
}

/** Navigation clavier simulée dans la maquette (flèches haut/bas). */
function onMockKeydown(e: KeyboardEvent): void {
  if (e.key === 'ArrowDown') {
    activeIndex.value = (activeIndex.value + 1) % Math.max(1, filtered.value.length);
    e.preventDefault();
  } else if (e.key === 'ArrowUp') {
    activeIndex.value = (activeIndex.value - 1 + Math.max(1, filtered.value.length)) % Math.max(1, filtered.value.length);
    e.preventDefault();
  }
}

onMounted(() => {
  demoType();
  window.addEventListener('keydown', onMockKeydown);
});
onUnmounted(() => {
  window.clearInterval(typeTimer);
  window.removeEventListener('keydown', onMockKeydown);
});
</script>

<template>
  <section id="palette" class="relative overflow-hidden py-16 sm:py-24">
    <div class="animate-float-slow pointer-events-none absolute left-[-8%] top-16 h-[300px] w-[300px] rounded-full bg-vaix-cyan/10 blur-[120px] sm:h-[400px] sm:w-[400px] sm:blur-[140px]" aria-hidden="true"></div>
    <div class="container-vaix relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <!-- Texte -->
      <div class="min-w-0">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">03</span> {{ t('palette.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('palette.titleA') }} <span class="text-gradient-x">{{ t('palette.titleB') }}</span>
        </h2>
        <p v-reveal="160" class="mt-5 max-w-xl text-base text-slate-400 sm:text-lg">
          {{ t('palette.subtitle') }}
        </p>
        <div v-reveal="240" class="mt-8 flex flex-wrap gap-3">
          <span class="badge !normal-case !tracking-normal"><Icon icon="ri-check-line" class="text-emerald-400" /> ⌘K / Ctrl+K</span>
          <span class="badge !normal-case !tracking-normal"><Icon icon="ri-check-line" class="text-emerald-400" /> {{ t('palette.hint') }}</span>
        </div>
      </div>

      <!-- Maquette dynamique de la palette -->
      <div v-reveal="200" class="min-w-0">
        <div class="card flex h-[520px] flex-col !overflow-hidden !p-0 shadow-glow-lg">
          <!-- Champ de recherche -->
          <div class="flex shrink-0 items-center gap-3 border-b border-white/[0.08] bg-white/[0.04] px-5 py-4">
            <Icon icon="ri-search-line" class="shrink-0 text-lg text-vaix-cyan" />
            <span class="min-w-0 flex-1 truncate font-mono text-sm text-slate-100">{{ query || ' ' }}<span class="animate-blink text-vaix-cyan">▌</span></span>
            <kbd class="hidden shrink-0 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:block">⌘K</kbd>
          </div>
          <!-- Résultats -->
          <ul
            class="min-h-0 flex-1 overflow-y-auto p-2"
            role="listbox"
            aria-label="Commandes"
          >
            <li v-if="filtered.length === 0" class="flex min-h-full items-center justify-center px-4 text-center text-sm text-slate-500">
              {{ t('palette.empty') }}
            </li>
            <template v-for="(c, i) in filtered" :key="c.label">
              <li
                v-if="i === 0 || filtered[i - 1].group !== c.group"
                class="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-widest text-slate-500"
              >
                {{ c.group }}
              </li>
              <li
                role="option"
                :aria-selected="i === activeIndex"
                class="flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150"
                :class="i === activeIndex ? 'bg-vaix-blue/20 text-white' : 'text-slate-300'"
              >
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-base"
                  :class="i === activeIndex ? 'border-vaix-cyan/40 bg-vaix-cyan/15 text-vaix-cyan' : 'border-white/10 bg-white/5 text-slate-400'"
                >
                  <Icon :icon="c.icon" />
                </span>
                <span class="min-w-0 flex-1 truncate text-sm font-medium">{{ c.label }}</span>
                <kbd v-if="c.hint" class="shrink-0 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">{{ c.hint }}</kbd>
                <Icon v-if="i === activeIndex" icon="ri-arrow-right-line" class="shrink-0 text-vaix-cyan" />
              </li>
            </template>
          </ul>
          <!-- Pied -->
          <div class="flex shrink-0 items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-5 py-2.5 text-[11px] text-slate-500">
            <span class="font-mono">{{ filtered.length }}/{{ site.paletteCommands.length }}</span>
            <span>{{ t('palette.hint') }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
