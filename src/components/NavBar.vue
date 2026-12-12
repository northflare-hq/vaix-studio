<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import Icon from './Icon.vue';
import { useI18n } from '../composables/useLocale';

const { t, locale, setLocale } = useI18n();

const scrolled = ref(false);
const open = ref(false);

/** True sous le breakpoint xl : le menu hamburger est rendu sous 1280 px (évite tout chevauchement/clipping des 7 liens + FR/EN + CTA entre lg et xl). */
const isMobile = ref(
  typeof window !== 'undefined' && window.matchMedia('(max-width: 1279px)').matches,
);
let mobileMq: MediaQueryList | null = null;

/** Synchronise `isMobile` avec la media query (max-width: 1279px). */
function onMobileMq() {
  isMobile.value = mobileMq?.matches ?? false;
}

const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix-horizontal.svg`;

/** Liens de navigation numérotés 01–07, dans l'ordre des sections de la page (libellés traduits via i18n). */
const links = [
  { href: '#fonctionnalites', labelKey: 'nav.features', num: '01' },
  { href: '#agents', labelKey: 'nav.agents', num: '02' },
  { href: '#palette', labelKey: 'nav.palette', num: '03' },
  { href: '#stack', labelKey: 'nav.stack', num: '04' },
  { href: '#integrations', labelKey: 'nav.integrations', num: '05' },
  { href: '#equipes', labelKey: 'nav.teams', num: '06' },
  { href: '#telecharger', labelKey: 'nav.download', num: '07' },
];

/** Bascule la langue du site (FR ↔ EN). */
function toggleLocale(): void {
  setLocale(locale.value === 'fr' ? 'en' : 'fr');
}

/** Met à jour l'état « scrolled » du header selon la position de scroll. */
function onScroll() {
  scrolled.value = window.scrollY > 24;
}

/** Ferme le menu mobile à la touche Échap. */
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false;
}

/** Ferme le menu mobile (clic sur un lien). */
function closeMenu() {
  open.value = false;
}

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

/** Ferme le menu burger si l'on repasse en largeur desktop (évite un panneau ouvert sous xl). */
watch(isMobile, (mobile) => {
  if (!mobile) open.value = false;
});

onMounted(() => {
  mobileMq = window.matchMedia('(max-width: 1279px)');
  mobileMq.addEventListener('change', onMobileMq);
  onMobileMq();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKeydown);
  onScroll();
});
onUnmounted(() => {
  mobileMq?.removeEventListener('change', onMobileMq);
  mobileMq = null;
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="scrolled || open ? 'bg-ink-950/80 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl' : 'bg-transparent'"
  >
    <nav class="container-vaix flex h-[72px] items-center justify-between gap-3">
      <a href="#top" class="flex min-w-0 shrink-0 items-center gap-3" :aria-label="t('nav.backToTop')">
        <img :src="logoUrl" alt=">AIx STUDIO" class="h-6 w-auto max-w-[52vw] lg:h-7" />
      </a>

      <!-- Desktop (≥ 1280 px) : liens numérotés + scrollspy (v-spy), switch de langue et CTA dans la barre. -->
      <template v-if="!isMobile">
        <div class="flex min-w-0 flex-1 items-center justify-center gap-4 overflow-hidden">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            v-spy="link.href"
            class="group relative flex shrink-0 items-baseline gap-1 whitespace-nowrap text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
          >
            <span class="font-mono text-[9px] font-semibold text-vaix-cyan/70 transition-colors group-[.spy-active]:text-vaix-cyan">{{ link.num }}</span>
            <span class="relative">
              {{ t(link.labelKey) }}
              <span aria-hidden="true" class="absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full bg-vaix-cyan opacity-0 transition-opacity duration-300 group-[.spy-active]:opacity-100"></span>
            </span>
          </a>
        </div>

        <div class="flex shrink-0 items-center gap-2.5">
          <!-- Switch de langue FR / EN -->
          <button
            type="button"
            class="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 font-mono text-xs font-bold text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white"
            :aria-label="t('nav.langSwitch')"
            :title="t('nav.langSwitch')"
            @click="toggleLocale"
          >
            <Icon icon="ri-global-line" class="text-sm text-vaix-cyan" />
            <span :class="locale === 'fr' ? 'text-vaix-cyan' : 'text-slate-500'">FR</span>
            <span class="text-slate-600">/</span>
            <span :class="locale === 'en' ? 'text-vaix-cyan' : 'text-slate-500'">EN</span>
          </button>
          <a
            href="#telecharger"
            class="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-vaix-cyan via-vaix-blue to-vaix-violet px-4 py-2.5 text-[13px] font-bold text-white shadow-glow transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
          >
            <Icon icon="ri-download-2-line" class="shrink-0 text-base" />
            {{ t('nav.downloadCta') }}
          </a>
        </div>
      </template>

      <!-- Mobile (< 1280 px) : seul le burger reste dans la barre ; la langue et le CTA « Télécharger » vivent dans le panneau. -->
      <button
        v-else
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-xl text-white transition-colors hover:bg-white/5"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        :aria-label="open ? t('nav.closeMenu') : t('nav.openMenu')"
        @click="open = !open"
      >
        <Icon :icon="open ? 'ri-close-line' : 'ri-menu-line'" />
      </button>
    </nav>

    <!-- Panneau mobile : liens, switch de langue FR/EN et CTA « Télécharger » pleine largeur (aucun débordement possible). -->
    <div
      v-if="open && isMobile"
      id="menu-mobile"
      class="max-h-[calc(100vh-72px)] w-full overflow-y-auto border-t border-white/[0.06] bg-ink-950/95 px-6 py-4 backdrop-blur-xl"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="flex items-baseline gap-2 border-b border-white/[0.04] py-3.5 text-sm font-medium text-slate-300 transition-colors last:border-0 hover:text-white"
        @click="closeMenu"
      >
        <span class="font-mono text-[10px] font-semibold text-vaix-cyan/70">{{ link.num }}</span>
        {{ t(link.labelKey) }}
      </a>
      <div class="mt-4 flex items-center border-t border-white/[0.06] pt-4">
        <!-- Switch de langue FR / EN, pleine largeur dans le menu burger -->
        <button
          type="button"
          class="flex w-full min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-mono text-xs font-bold text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white"
          :aria-label="t('nav.langSwitch')"
          :title="t('nav.langSwitch')"
          @click="toggleLocale"
        >
          <Icon icon="ri-global-line" class="shrink-0 text-sm text-vaix-cyan" />
          <span :class="locale === 'fr' ? 'text-vaix-cyan' : 'text-slate-500'">FR</span>
          <span class="text-slate-600">/</span>
          <span :class="locale === 'en' ? 'text-vaix-cyan' : 'text-slate-500'">EN</span>
        </button>
      </div>
      <a
        href="#telecharger"
        class="mt-3 flex w-full min-w-0 max-w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-vaix-cyan via-vaix-blue to-vaix-violet px-5 py-3 text-sm font-bold text-white shadow-glow"
        @click="closeMenu"
      >
        <Icon icon="ri-download-2-line" class="shrink-0 text-base" />
        <span class="truncate">{{ t('nav.downloadCta') }}</span>
      </a>
    </div>
  </header>
</template>
