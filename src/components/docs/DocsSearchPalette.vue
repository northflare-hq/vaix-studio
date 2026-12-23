<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useI18n } from '../../composables/useLocale';
import { useDocsRouter } from '../../composables/useDocsRouter';
import { searchDocEntries, type DocSearchHit } from '../../data/docs';
import Icon from '../Icon.vue';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const { t, locale } = useI18n();
const { navigateToDoc } = useDocsRouter();

const query = ref('');
const activeIndex = ref(0);
const inputRef = ref<HTMLInputElement | null>(null);
const itemRefs = ref<HTMLElement[]>([]);

const results = computed<DocSearchHit[]>(() => searchDocEntries(query.value, locale.value));

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      activeIndex.value = 0;
      void nextTick(() => {
        inputRef.value?.focus();
      });
    } else {
      query.value = '';
    }
  },
);

watch(query, () => {
  activeIndex.value = 0;
});

function scrollActiveIntoView(): void {
  void nextTick(() => {
    const el = itemRefs.value[activeIndex.value];
    el?.scrollIntoView({ block: 'nearest' });
  });
}

function selectHit(hit: DocSearchHit): void {
  navigateToDoc(hit.slug, hit.anchor);
  emit('close');
}

function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape') {
    e.preventDefault();
    emit('close');
    return;
  }
  if (results.value.length === 0) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeIndex.value = (activeIndex.value + 1) % results.value.length;
    scrollActiveIntoView();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeIndex.value = (activeIndex.value - 1 + results.value.length) % results.value.length;
    scrollActiveIntoView();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const hit = results.value[activeIndex.value];
    if (hit) selectHit(hit);
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-label="t('docs.searchPlaceholder')"
      @click.self="emit('close')"
      @keydown="onKeydown"
    >
      <div class="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-ink-900/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        <!-- Barre de saisie -->
        <div class="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Icon icon="ri-search-line" class="shrink-0 text-base text-vaix-cyan" />
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            :placeholder="t('docs.searchPlaceholder')"
            class="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            v-if="query"
            type="button"
            class="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            :aria-label="t('docs.paletteClear')"
            @click="query = ''; inputRef?.focus()"
          >
            <Icon icon="ri-close-circle-line" class="text-base" />
          </button>
          <button
            type="button"
            class="hidden shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-400 transition-colors hover:text-white sm:inline-flex"
            @click="emit('close')"
          >
            Esc
          </button>
        </div>

        <!-- Liste des résultats -->
        <ul
          v-if="results.length > 0"
          class="docs-scrollbar max-h-[52vh] overflow-y-auto p-2"
          role="listbox"
        >
          <li
            v-for="(hit, idx) in results"
            :key="`${hit.slug}-${hit.anchor ?? 'page'}-${idx}`"
            :ref="(el) => { if (el) itemRefs[idx] = el as HTMLElement; }"
          >
            <button
              type="button"
              class="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
              :class="
                idx === activeIndex
                  ? 'bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 text-white ring-1 ring-vaix-cyan/35'
                  : 'text-slate-300 hover:bg-white/[0.04]'
              "
              @mouseenter="activeIndex = idx"
              @click="selectHit(hit)"
            >
              <Icon
                :icon="hit.icon"
                class="mt-0.5 shrink-0 text-base"
                :class="idx === activeIndex ? 'text-vaix-cyan' : 'text-slate-500'"
              />
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="truncate text-sm font-semibold">{{ hit.title }}</span>
                  <span class="shrink-0 rounded-md bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {{ hit.sectionTitle }}
                  </span>
                </div>
                <p class="mt-0.5 truncate text-xs text-slate-400">
                  {{ hit.subtitle }}
                </p>
              </div>
            </button>
          </li>
        </ul>

        <div v-else class="px-4 py-10 text-center text-sm text-slate-500">
          {{ t('docs.noResults') }}
        </div>

        <!-- Légende clavier -->
        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-ink-950/60 px-4 py-2 text-[11px] text-slate-400">
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1">
              <kbd class="rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200">↑</kbd>
              <kbd class="rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200">↓</kbd>
              <span>{{ t('docs.paletteHintNav') }}</span>
            </span>
            <span class="inline-flex items-center gap-1">
              <kbd class="rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200">↵</kbd>
              <span>{{ t('docs.paletteHintOpen') }}</span>
            </span>
          </div>
          <span class="inline-flex items-center gap-1">
            <kbd class="rounded border border-white/15 bg-ink-800 px-1 font-mono text-[10px] text-slate-200">Esc</kbd>
            <span>{{ t('docs.paletteHintClose') }}</span>
          </span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
