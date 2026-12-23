<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useI18n } from '../../composables/useLocale';
import { useDocsRouter } from '../../composables/useDocsRouter';
import {
  DOCS_VERSION_LABEL,
  docSections,
  getAdjacentDocs,
  getDocBySlug,
  getSectionForPage,
} from '../../data/docs';
import Icon from '../Icon.vue';
import DocContent from './DocContent.vue';
import DocsSearchPalette from './DocsSearchPalette.vue';

const { t, locale } = useI18n();
const { currentDocSlug, navigateToDoc, navigateToHome } = useDocsRouter();

const paletteOpen = ref(false);
const mobileSidebarOpen = ref(false);
const mobileTocOpen = ref(false);
const activeHeadingId = ref<string>('');

const isMac =
  typeof navigator !== 'undefined' && /mac/i.test(navigator.platform || navigator.userAgent);
const shortcutLabel = isMac ? '⌘K' : 'Ctrl K';

const currentPage = computed(() => getDocBySlug(currentDocSlug.value));
const currentSection = computed(() => getSectionForPage(currentPage.value));
const currentParsed = computed(() => currentPage.value.parsed[locale.value]);
const adjacent = computed(() => getAdjacentDocs(currentPage.value.slug));
const headings = computed(() => currentParsed.value.headings);

let headingObserver: IntersectionObserver | null = null;

function setupHeadingObserver(): void {
  if (headingObserver) {
    headingObserver.disconnect();
    headingObserver = null;
  }
  if (typeof window === 'undefined' || headings.value.length === 0) {
    activeHeadingId.value = '';
    return;
  }

  activeHeadingId.value = headings.value[0]?.id ?? '';

  headingObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeHeadingId.value = entry.target.id;
          break;
        }
      }
    },
    { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
  );

  for (const h of headings.value) {
    const el = document.getElementById(h.id);
    if (el) headingObserver.observe(el);
  }
}

function selectPage(slug: string): void {
  mobileSidebarOpen.value = false;
  mobileTocOpen.value = false;
  navigateToDoc(slug);
}

function selectHeading(id: string): void {
  mobileTocOpen.value = false;
  activeHeadingId.value = id;
  navigateToDoc(currentPage.value.slug, id);
}

watch(
  [() => currentPage.value.slug, locale],
  () => {
    void nextTick(() => {
      setupHeadingObserver();
    });
  },
);

function onGlobalKeydown(e: KeyboardEvent): void {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    mobileSidebarOpen.value = false;
    paletteOpen.value = !paletteOpen.value;
  }
}

function openPalette(): void {
  mobileSidebarOpen.value = false;
  paletteOpen.value = true;
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown);
  void nextTick(() => {
    setupHeadingObserver();
  });
});

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown);
  if (headingObserver) {
    headingObserver.disconnect();
    headingObserver = null;
  }
});
</script>

<template>
  <div class="relative z-10 min-h-[calc(100vh-72px)]">
    <!-- Barre mobile secondaire (sous le header fixe) -->
    <div class="sticky top-[72px] z-30 border-b border-white/[0.07] bg-ink-950/90 backdrop-blur-xl lg:hidden">
      <div class="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-vaix-cyan/40 hover:text-white"
            @click="mobileSidebarOpen = !mobileSidebarOpen"
          >
            <Icon :icon="mobileSidebarOpen ? 'ri-close-line' : 'ri-menu-2-line'" class="text-sm text-vaix-cyan" />
            <span>{{ t('docs.menu') }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white"
            :aria-label="t('docs.searchPlaceholder')"
            @click="openPalette"
          >
            <Icon icon="ri-search-line" class="text-sm text-vaix-cyan" />
          </button>
        </div>

        <button
          v-if="headings.length > 0"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          @click="mobileTocOpen = !mobileTocOpen"
        >
          <span>{{ t('docs.onThisPage') }}</span>
          <Icon :icon="mobileTocOpen ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'" class="text-sm" />
        </button>
      </div>

      <!-- Accordéon TOC mobile -->
      <div
        v-if="mobileTocOpen && headings.length > 0"
        class="border-t border-white/[0.06] bg-ink-900/95 px-4 py-3 sm:px-6"
      >
        <ul class="space-y-1.5">
          <li v-for="h in headings" :key="h.id">
            <a
              :href="`#/docs/${currentPage.slug}#${h.id}`"
              class="block rounded-lg py-1 text-xs transition-colors"
              :class="[
                h.level === 3 ? 'pl-4' : 'pl-1',
                activeHeadingId === h.id ? 'font-semibold text-vaix-cyan' : 'text-slate-400 hover:text-white',
              ]"
              @click.prevent="selectHeading(h.id)"
            >
              {{ h.text }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Tiroir sidebar mobile -->
    <div
      v-if="mobileSidebarOpen"
      class="fixed inset-0 top-[72px] z-40 bg-black/70 backdrop-blur-sm lg:hidden"
      @click.self="mobileSidebarOpen = false"
    >
      <aside class="docs-scrollbar h-full w-80 max-w-[85vw] overflow-y-auto border-r border-white/10 bg-ink-950 p-5 pb-12">
        <div class="mb-4 flex items-center justify-between px-1">
          <span class="font-display text-xs font-bold uppercase tracking-wider text-slate-400">{{ t('docs.title') }}</span>
          <span class="rounded-full border border-vaix-cyan/25 bg-vaix-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-vaix-cyan">
            {{ DOCS_VERSION_LABEL }}
          </span>
        </div>
        <button
          type="button"
          class="mb-5 flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 transition-colors hover:border-vaix-cyan/40 hover:bg-white/[0.06] hover:text-slate-200"
          @click="openPalette"
        >
          <span class="flex min-w-0 items-center gap-2">
            <Icon icon="ri-search-line" class="shrink-0 text-sm text-slate-400" />
            <span class="truncate">{{ t('docs.searchPlaceholder') }}</span>
          </span>
          <kbd class="shrink-0 rounded-md border border-white/15 bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300">
            {{ shortcutLabel }}
          </kbd>
        </button>

        <nav class="space-y-6" :aria-label="t('docs.title')">
          <div v-for="section in docSections" :key="section.id">
            <div class="mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <Icon :icon="section.icon" class="text-sm text-vaix-cyan" />
              <span>{{ section.title[locale] }}</span>
            </div>
            <ul class="space-y-1">
              <li v-for="page in section.pages" :key="page.slug">
                <a
                  :href="`#/docs/${page.slug}`"
                  class="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all"
                  :class="
                    page.slug === currentPage.slug
                      ? 'border-vaix-cyan/30 bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 font-semibold text-white'
                      : 'border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                  "
                  @click.prevent="selectPage(page.slug)"
                >
                  <span class="flex min-w-0 items-center gap-2">
                    <Icon :icon="page.icon" class="shrink-0 text-sm" :class="page.slug === currentPage.slug ? 'text-vaix-cyan' : 'text-slate-500'" />
                    <span class="truncate">{{ page.title[locale] }}</span>
                  </span>
                  <span
                    v-if="page.badge"
                    class="shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {{ page.badge }}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <p v-if="docSections.length === 0" class="px-2 text-xs text-slate-500">
            {{ t('docs.noResults') }}
          </p>
        </nav>

        <div class="mt-8 border-t border-white/[0.07] pt-4">
          <a
            href="#top"
            class="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-vaix-cyan"
            @click.prevent="mobileSidebarOpen = false; navigateToHome('#top')"
          >
            <Icon icon="ri-arrow-left-line" class="text-sm" />
            <span>{{ t('docs.backHome') }}</span>
          </a>
        </div>
      </aside>
    </div>

    <!-- Grille 3 colonnes desktop -->
    <div class="mx-auto flex max-w-[1440px] items-start gap-8 px-4 sm:px-6 lg:px-8">
      <!-- Colonne gauche : Navigation & Recherche -->
      <aside class="docs-scrollbar hidden w-[272px] shrink-0 lg:sticky lg:top-[72px] lg:block lg:h-[calc(100vh-72px)] lg:self-start lg:overflow-y-auto lg:py-6 lg:pb-12 lg:pr-3">
        <div class="mb-4 flex items-center justify-between px-1">
          <span class="font-display text-xs font-bold uppercase tracking-wider text-slate-400">{{ t('docs.title') }}</span>
          <span class="rounded-full border border-vaix-cyan/25 bg-vaix-cyan/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-vaix-cyan">
            {{ DOCS_VERSION_LABEL }}
          </span>
        </div>
        <button
          type="button"
          class="mb-6 flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 transition-colors hover:border-vaix-cyan/40 hover:bg-white/[0.06] hover:text-slate-200"
          @click="openPalette"
        >
          <span class="flex min-w-0 items-center gap-2">
            <Icon icon="ri-search-line" class="shrink-0 text-sm text-slate-400" />
            <span class="truncate">{{ t('docs.searchPlaceholder') }}</span>
          </span>
          <kbd class="shrink-0 rounded-md border border-white/15 bg-ink-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300">
            {{ shortcutLabel }}
          </kbd>
        </button>

        <nav class="space-y-6" :aria-label="t('docs.title')">
          <div v-for="section in docSections" :key="section.id">
            <div class="mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <Icon :icon="section.icon" class="text-sm text-vaix-cyan" />
              <span>{{ section.title[locale] }}</span>
            </div>
            <ul class="space-y-1">
              <li v-for="page in section.pages" :key="page.slug">
                <a
                  :href="`#/docs/${page.slug}`"
                  class="flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all"
                  :class="
                    page.slug === currentPage.slug
                      ? 'border-vaix-cyan/30 bg-gradient-to-r from-vaix-cyan/15 to-vaix-blue/10 font-semibold text-white shadow-[0_0_20px_rgba(110,231,255,0.08)]'
                      : 'border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                  "
                  @click.prevent="selectPage(page.slug)"
                >
                  <span class="flex min-w-0 items-center gap-2">
                    <Icon :icon="page.icon" class="shrink-0 text-sm" :class="page.slug === currentPage.slug ? 'text-vaix-cyan' : 'text-slate-500'" />
                    <span class="truncate">{{ page.title[locale] }}</span>
                  </span>
                  <span
                    v-if="page.badge"
                    class="shrink-0 rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {{ page.badge }}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <p v-if="docSections.length === 0" class="px-2 text-xs text-slate-500">
            {{ t('docs.noResults') }}
          </p>
        </nav>

        <div class="mt-8 border-t border-white/[0.07] pt-4">
          <a
            href="#top"
            class="inline-flex items-center gap-2 px-2 text-xs font-medium text-slate-400 transition-colors hover:text-vaix-cyan"
            @click.prevent="navigateToHome('#top')"
          >
            <Icon icon="ri-arrow-left-line" class="text-sm" />
            <span>{{ t('docs.backHome') }}</span>
          </a>
        </div>
      </aside>

      <!-- Colonne centrale : Contenu de la page -->
      <article class="min-w-0 flex-1 py-8 lg:py-10">
        <div class="mx-auto max-w-3xl">
          <!-- Fil d'Ariane -->
          <nav aria-label="Breadcrumb" class="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <a
              href="#/docs/getting-started/introduction"
              class="transition-colors hover:text-vaix-cyan"
              @click.prevent="selectPage('getting-started/introduction')"
            >
              {{ t('docs.title') }}
            </a>
            <Icon icon="ri-arrow-right-s-line" class="text-slate-600" />
            <span v-if="currentSection" class="text-slate-400">{{ currentSection.title[locale] }}</span>
            <Icon icon="ri-arrow-right-s-line" class="text-slate-600" />
            <span class="font-medium text-vaix-cyan">{{ currentPage.title[locale] }}</span>
          </nav>

          <!-- En-tête de la page -->
          <header class="mb-8 border-b border-white/[0.08] pb-7">
            <div v-if="currentSection" class="mb-3 inline-flex items-center gap-2 rounded-full border border-vaix-cyan/25 bg-vaix-cyan/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-vaix-cyan">
              <Icon :icon="currentSection.icon" class="text-xs" />
              <span>{{ currentSection.title[locale] }}</span>
            </div>
            <h1 class="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {{ currentPage.title[locale] }}
            </h1>
            <p class="mt-3 text-base leading-relaxed text-inkText-300">
              {{ currentPage.description[locale] }}
            </p>
          </header>

          <!-- Corps Markdown rendu -->
          <DocContent :blocks="currentParsed.blocks" />

          <!-- Navigation Précédent / Suivant -->
          <nav
            v-if="adjacent.prev || adjacent.next"
            class="mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
            aria-label="Pagination"
          >
            <a
              v-if="adjacent.prev"
              :href="`#/docs/${adjacent.prev.slug}`"
              class="group flex flex-col items-start rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-vaix-cyan/35 hover:bg-white/[0.04]"
              @click.prevent="selectPage(adjacent.prev.slug)"
            >
              <span class="flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-vaix-cyan">
                <Icon icon="ri-arrow-left-line" />
                <span>{{ t('docs.prev') }}</span>
              </span>
              <span class="mt-1.5 font-display text-base font-semibold text-white">
                {{ adjacent.prev.title[locale] }}
              </span>
            </a>
            <div v-else class="hidden sm:block"></div>

            <a
              v-if="adjacent.next"
              :href="`#/docs/${adjacent.next.slug}`"
              class="group flex flex-col items-end rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-right transition-all hover:border-vaix-cyan/35 hover:bg-white/[0.04]"
              @click.prevent="selectPage(adjacent.next.slug)"
            >
              <span class="flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-vaix-cyan">
                <span>{{ t('docs.next') }}</span>
                <Icon icon="ri-arrow-right-line" />
              </span>
              <span class="mt-1.5 font-display text-base font-semibold text-white">
                {{ adjacent.next.title[locale] }}
              </span>
            </a>
          </nav>
        </div>
      </article>

      <!-- Colonne droite : Sur cette page (TOC) -->
      <aside class="docs-scrollbar hidden w-[224px] shrink-0 xl:sticky xl:top-[72px] xl:block xl:max-h-[calc(100vh-72px)] xl:self-start xl:overflow-y-auto xl:py-8">
        <div v-if="headings.length > 0">
          <p class="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            {{ t('docs.onThisPage') }}
          </p>
          <ul class="space-y-1.5 border-l border-white/[0.08]">
            <li v-for="h in headings" :key="h.id">
              <a
                :href="`#/docs/${currentPage.slug}#${h.id}`"
                class="-ml-px block border-l-2 py-1 text-[13px] leading-snug transition-colors"
                :class="[
                  h.level === 3 ? 'pl-6' : 'pl-3.5',
                  activeHeadingId === h.id
                    ? 'border-vaix-cyan font-medium text-vaix-cyan'
                    : 'border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-200',
                ]"
                @click.prevent="selectHeading(h.id)"
              >
                {{ h.text }}
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </div>

    <DocsSearchPalette :open="paletteOpen" @close="paletteOpen = false" />
  </div>
</template>
