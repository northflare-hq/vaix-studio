<script setup lang="ts">
import { computed } from 'vue';
import { legalDoc, type LegalSlug } from '../data/legal';
import { useI18n } from '../composables/useLocale';
import DocContent from './docs/DocContent.vue';

const props = defineProps<{ slug: LegalSlug }>();
const { t, locale } = useI18n();
const doc = computed(() => legalDoc(props.slug));
</script>

<template>
  <div class="container-vaix max-w-4xl py-12 sm:py-16">
    <p v-if="!doc" class="text-inkText-400">{{ t('legal.unavailable') }}</p>
    <template v-else>
      <p v-if="locale === 'en'" class="mb-8 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
        {{ t('legal.frenchOnly') }}
      </p>
      <DocContent lang="fr" :blocks="doc.blocks" plain-headings />
    </template>
  </div>
</template>
