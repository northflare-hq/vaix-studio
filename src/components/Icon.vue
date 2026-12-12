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
  <Icon v-if="exists" :icon="normalized" class="inline-block h-[1em] w-[1em] shrink-0 align-[-0.125em]" />
  <span v-else aria-hidden="true" class="inline-block h-[1em] w-[1em] rounded-full bg-current opacity-30"></span>
</template>
