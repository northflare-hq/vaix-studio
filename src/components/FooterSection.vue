<script setup lang="ts">
import { useI18n } from '../composables/useLocale';
import { useDocsRouter } from '../composables/useDocsRouter';
import { useBilling } from '../composables/useBilling';
import { CONTRACT_HREFS, legalHref } from '../composables/useSitePage';
import { legalSlugs } from '../data/legal';
import NorthflareBadge from './NorthflareBadge.vue';

const { t } = useI18n();
const { isDocsView, navigateToDoc, navigateToHome } = useDocsRouter();
const { canBuy } = useBilling();
const year = new Date().getFullYear();
const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix-horizontal.svg`;

const productLinks = [
  { href: '#fonctionnalites', labelKey: 'nav.features', num: '01' },
  { href: '#agents', labelKey: 'nav.agents', num: '02' },
  { href: '#palette', labelKey: 'nav.palette', num: '03' },
  { href: '#stack', labelKey: 'nav.stack', num: '04' },
  { href: '#integrations', labelKey: 'nav.integrations', num: '05' },
  { href: '#equipes', labelKey: 'nav.teams', num: '06' },
  { href: '#sync', labelKey: 'nav.sync', num: '07' },
  { href: '#tarifs', labelKey: 'nav.pricing', num: '08' },
  { href: '#telecharger', labelKey: 'nav.download', num: '09' },
];

const resourceLinks = [
  { href: 'https://github.com/northflare-hq/vaix-studio', labelKey: 'footer.github' },
  { href: 'https://github.com/northflare-hq/vaix-studio/releases', labelKey: 'footer.releases' },
  { href: 'https://ollama.com', labelKey: 'footer.ollama' },
];
</script>

<template>
  <!-- relative z-10 : le footer passe au-dessus du halo fixe .scroll-glow (z-0) pour éviter tout chevauchement -->
  <footer class="relative z-10 border-t border-white/10 py-12">
    <div class="container-vaix grid grid-cols-2 gap-8 sm:grid-cols-4">
      <div class="col-span-2 sm:col-span-1">
        <img :src="logoUrl" alt=">AIx STUDIO" class="h-7 w-auto max-w-[60vw]" />
        <NorthflareBadge size="md" class="mt-3" />
        <p class="mt-3 max-w-xs text-sm text-slate-500">{{ t('footer.tagline') }}</p>
      </div>
      <nav :aria-label="t('footer.product')">
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.product') }}</p>
        <a
          v-for="link in productLinks"
          :key="link.labelKey"
          :href="link.href"
          class="block py-1 text-sm text-inkText-400 transition-colors hover:text-white"
          @click="isDocsView ? ($event.preventDefault(), navigateToHome(link.href)) : undefined"
        >
          {{ link.num }} {{ t(link.labelKey) }}
        </a>
      </nav>
      <nav :aria-label="t('footer.resources')">
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.resources') }}</p>
        <a
          href="#/docs/getting-started/introduction"
          class="block py-1 text-sm text-inkText-400 transition-colors hover:text-white"
          @click.prevent="navigateToDoc('getting-started/introduction')"
        >
          {{ t('footer.docs') }}
        </a>
        <a
          v-for="link in resourceLinks"
          :key="link.labelKey"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="block py-1 text-sm text-inkText-400 transition-colors hover:text-white"
        >
          {{ t(link.labelKey) }}<span class="sr-only"> ({{ t('a11y.newWindow') }})</span>
        </a>
      </nav>
      <div>
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.contact') }}</p>
        <a href="mailto:contact@vaix-studio.fr" class="block py-1 text-sm text-inkText-400 transition-colors hover:text-white">contact@vaix-studio.fr</a>
        <p class="mt-3 text-xs font-medium text-slate-300 sm:text-sm">© {{ year }} Northflare</p>
        <p class="mt-1 text-xs text-slate-500">{{ t('footer.publisher') }}</p>
      </div>
    </div>
    <nav
      v-if="legalSlugs.length || canBuy"
      :aria-label="t('legal.nav')"
      class="container-vaix mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-inkText-400"
    >
      <a v-for="slug in legalSlugs" :key="slug" :href="legalHref(slug)" class="hover:text-white">{{ t(`legal.${slug}`) }}</a>
      <template v-if="canBuy">
        <a :href="CONTRACT_HREFS.cancel" class="hover:text-white">{{ t('contract.cancel.link') }}</a>
        <a :href="CONTRACT_HREFS.withdraw" class="hover:text-white">{{ t('contract.withdraw.link') }}</a>
      </template>
    </nav>
  </footer>
</template>
