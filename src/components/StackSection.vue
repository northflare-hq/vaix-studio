<script setup lang="ts">
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

const site = useSite();
const { t } = useI18n();
</script>

<template>
  <section id="stack" class="relative py-16 sm:py-24">
    <div class="container-vaix">
      <div class="mx-auto max-w-2xl text-center">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">04</span> {{ t('stack.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('stack.titleA') }} <span class="text-gradient-ai">{{ t('stack.titleB') }}</span> {{ t('stack.titleC') }}
        </h2>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(s, i) in site.stack"
          :key="s.name"
          v-reveal="(i % 3) * 90"
          class="card flex items-center gap-4"
        >
          <Icon :icon="s.icon" class="shrink-0 text-3xl text-vaix-cyan sm:text-4xl" />
          <div class="min-w-0">
            <p class="font-bold text-white">{{ s.name }}</p>
            <p class="text-sm text-slate-400">{{ s.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
