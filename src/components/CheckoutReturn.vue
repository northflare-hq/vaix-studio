<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '../composables/useLocale';
import { useBilling } from '../composables/useBilling';
import { useLatestRelease } from '../composables/useLatestRelease';
import Icon from './Icon.vue';

/** Message au retour de Stripe (`?checkout=success` ou `cancel`), retiré de l'adresse aussitôt. */
const { t } = useI18n();
const { portalUrl } = useBilling();
const { primaryDownloadUrl } = useLatestRelease();

function readResult(): 'success' | 'cancel' | null {
  const url = new URL(window.location.href);
  const value = url.searchParams.get('checkout');
  if (value === null) return null;
  url.searchParams.delete('checkout');
  window.history.replaceState(window.history.state, '', url);
  return value === 'success' || value === 'cancel' ? value : null;
}

const result = ref(readResult());
</script>

<template>
  <section
    v-if="result"
    role="status"
    class="container-vaix relative z-10 pt-6"
  >
    <div
      class="relative rounded-2xl border p-6 pr-14"
      :class="result === 'success' ? 'border-emerald-400/35 bg-emerald-400/[0.08]' : 'border-white/15 bg-white/[0.05]'"
    >
      <button
        type="button"
        class="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-vaix-cyan"
        :aria-label="t('modal.closeLabel')"
        @click="result = null"
      >
        <Icon icon="ri:close-line" class="h-5 w-5" />
      </button>
      <h2 class="font-display text-xl font-bold text-white">{{ t(`return.${result}.title`) }}</h2>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">{{ t(`return.${result}.text`) }}</p>
      <div class="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-vaix-cyan">
        <template v-if="result === 'success'">
          <a :href="primaryDownloadUrl" class="hover:text-white">{{ t('return.download') }}</a>
          <a v-if="portalUrl" :href="portalUrl" class="hover:text-white">{{ t('billing.portal') }}</a>
          <a href="mailto:support@vaix-studio.fr" class="hover:text-white">{{ t('return.support') }}</a>
        </template>
        <a v-else href="#tarifs" class="hover:text-white">{{ t('return.pricing') }}</a>
      </div>
    </div>
  </section>
</template>
