<script setup lang="ts">
import { computed } from 'vue';
import { Icon, addCollection, addIcon } from '@iconify/vue';
import riIcons from '@iconify-json/ri/icons.json';
import hugeIcons from '@iconify-json/hugeicons/icons.json';

/**
 * Enregistre les collections Iconify localement (bundle hors-ligne) :
 * aucune requête vers l'API Iconify à l'exécution, les icônes sont embarquées
 * dans le bundle Vite (dev + build GitHub Pages via `npm ci`).
 */
addCollection(riIcons);
addCollection(hugeIcons);

/**
 * Icônes de marques absentes des collections ri/hugeicons (Jira, Linear) :
 * enregistrées individuellement via addIcon avec les SVG officiels simple-icons
 * (24×24), embarquées hors-ligne comme le reste du bundle.
 */
const brandIcons: Record<string, { body: string; width: number; height: number }> = {
  jira: {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M11.571 11.513H0a5.22 5.22 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.22 5.22 0 0 0 5.215 5.214V6.758a1 1 0 0 0-1.001-1.001M23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1 1 0 0 0 23.013 0"/>',
  },
  linear: {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M2.886 4.18A11.98 11.98 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556q-.787.496-1.65.866L.951 7.277q.371-.863.866-1.65ZM.322 9.163l14.515 14.515q-1.066.26-2.195.322L0 11.358a12 12 0 0 1 .322-2.195m-.17 4.862l9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"/>',
  },
  youtrack: {
    width: 128,
    height: 128,
    body: '<path fill="currentColor" d="M67.209.009a26.46 26.46 0 0 0-16.538 6.134L27.759 25.24h-2.535v2.111L.88 47.643c-1.031.855-1.18 2.44-.316 3.468l16.253 19.405L2.575 99.854a2.475 2.475 0 0 0 .755 3.052l33.292 24.63c.886.655 2.278.62 3.137-.177c2.048-1.913 15.957-14.486 37.26-24.576h25.748v-9.75c12.216-3.623 20.96-4.864 23.08-5.132c1.412-.177 2.404-1.604 2.097-2.982v-.008l-10.288-45.722c-.308-1.353-1.743-2.205-3.075-1.82l-11.814 3.392V25.24h-8.67A26.42 26.42 0 0 0 83.94 5.596A26.48 26.48 0 0 0 67.209.01Zm.07 3.938A22.54 22.54 0 0 1 81.52 8.709a22.43 22.43 0 0 1 8.631 16.53H33.925L53.199 9.18a22.54 22.54 0 0 1 14.08-5.232ZM25.223 32.492v70.29H68.22c-16.789 8.96-27.462 18.424-30.156 20.9L6.66 100.472l14.827-30.526L4.548 49.723Zm7.714 2.427h6.112l6.58 11.614l.772 1.665l.77-1.688l6.42-11.59h6.003L49.122 53.06v10.944H43.58V53.099Zm27.736 0h23.335v5.11H75.2v23.975h-5.672V40.029h-8.855zm53.483 6.682l9.602 42.694c-2.94.401-10.502 1.57-20.992 4.608V44.868ZM34.919 87.269h31.018v5.819H34.92Z"/>',
  },
};

for (const [name, data] of Object.entries(brandIcons)) {
  addIcon(`simple-icons:${name}`, data);
}

/** Collections embarquées, indexées par préfixe Iconify. */
const collections: Record<string, { icons: Record<string, unknown> }> = {
  ri: riIcons,
  hugeicons: hugeIcons,
  'simple-icons': { icons: brandIcons },
};

const props = defineProps<{
  /** Nom d'icône au format 'ri-xxx', 'ri:xxx', 'hugeicons:xxx', etc. */
  icon: string;
}>();

/** Normalise 'ri-xxx' / 'ri:xxx' vers 'prefix:name' attendu par Iconify (préfixe par défaut : ri). */
const normalized = computed(() => {
  const name = props.icon.trim();
  if (name.includes(':')) return name;
  return `ri:${name.replace(/^ri-/, '')}`;
});

/** Indique si l'icône normalisée existe dans la collection embarquée correspondante (fallback discret sinon). */
const exists = computed(() => {
  const [prefix, name] = normalized.value.split(':');
  const collection = collections[prefix];
  if (!collection || !name) return false;
  return Object.prototype.hasOwnProperty.call(collection.icons, name);
});
</script>

<template>
  <Icon v-if="exists" :icon="normalized" aria-hidden="true" class="inline-block h-[1em] w-[1em] shrink-0 align-[-0.125em]" />
  <span v-else aria-hidden="true" class="inline-block h-[1em] w-[1em] rounded-full bg-current opacity-30"></span>
</template>
