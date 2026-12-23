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
          v-reveal="(i % 3) * 80"
          v-spotlight
          class="spotlight-card group flex items-center gap-4"
        >
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-vaix-cyan/25 bg-vaix-cyan/10 text-2xl text-vaix-cyan transition-transform duration-300 group-hover:scale-110">
            <Icon :icon="s.icon" />
          </div>
          <div class="min-w-0">
            <p class="font-bold text-white">{{ s.name }}</p>
            <p class="text-sm text-slate-400">{{ s.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
