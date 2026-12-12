<script setup lang="ts">
import { useI18n } from '../composables/useLocale';

const { t } = useI18n();
const year = new Date().getFullYear();
const logoUrl = `${import.meta.env.BASE_URL}assets/logo-vaix-horizontal.svg`;

const productLinks = [
  { href: '#fonctionnalites', labelKey: 'nav.features', num: '01' },
  { href: '#agents', labelKey: 'nav.agents', num: '02' },
  { href: '#palette', labelKey: 'nav.palette', num: '03' },
  { href: '#stack', labelKey: 'nav.stack', num: '04' },
  { href: '#integrations', labelKey: 'nav.integrations', num: '05' },
  { href: '#equipes', labelKey: 'nav.teams', num: '06' },
  { href: '#telecharger', labelKey: 'nav.download', num: '07' },
];

const resourceLinks = [
  { href: 'https://github.com/vAIx-Studio/get-vAIx-Studio', labelKey: 'footer.github' },
  { href: 'https://github.com/vAIx-Studio/get-vAIx-Studio/releases', labelKey: 'footer.releases' },
  { href: 'https://ollama.com', labelKey: 'footer.ollama' },
];
</script>

<template>
  <!-- relative z-10 : le footer passe au-dessus du halo fixe .scroll-glow (z-0) pour éviter tout chevauchement -->
  <footer class="relative z-10 border-t border-white/10 py-12">
    <div class="container-vaix grid grid-cols-2 gap-8 sm:grid-cols-4">
      <div class="col-span-2 sm:col-span-1">
        <img :src="logoUrl" alt=">AIx STUDIO" class="h-7 w-auto max-w-[60vw]" />
        <p class="mt-3 max-w-xs text-sm text-slate-500">{{ t('footer.tagline') }}</p>
      </div>
      <nav :aria-label="t('footer.product')">
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.product') }}</p>
        <a
          v-for="link in productLinks"
          :key="link.labelKey"
          :href="link.href"
          class="block py-1 text-sm text-slate-400 transition-colors hover:text-white"
        >
          {{ link.num }} {{ t(link.labelKey) }}
        </a>
      </nav>
      <nav :aria-label="t('footer.resources')">
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.resources') }}</p>
        <a
          v-for="link in resourceLinks"
          :key="link.labelKey"
          :href="link.href"
          target="_blank"
          rel="noopener"
          class="block py-1 text-sm text-slate-400 transition-colors hover:text-white"
        >
          {{ t(link.labelKey) }}
        </a>
      </nav>
      <div>
        <p class="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">{{ t('footer.contact') }}</p>
        <a href="mailto:beta@vaix.studio" class="block py-1 text-sm text-slate-400 transition-colors hover:text-white">beta@vaix.studio</a>
        <p class="mt-3 text-xs text-slate-500 sm:text-sm">© {{ year }} >AIx STUDIO</p>
      </div>
    </div>
  </footer>
</template>
