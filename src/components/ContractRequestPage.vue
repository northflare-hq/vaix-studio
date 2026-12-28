<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  BillingError,
  useBilling,
  type ContractRequestReceipt,
  type RequestKind,
} from '../composables/useBilling';
import { useI18n } from '../composables/useLocale';
import Icon from './Icon.vue';

/**
 * Résiliation et rétractation en ligne, sans compte. Deux étapes imposées par la loi : saisie,
 * puis récapitulatif avec un bouton de confirmation au libellé fixé.
 */
const props = defineProps<{ kind: RequestKind }>();
const { t, locale } = useI18n();
const { sendContractRequest, portalUrl } = useBilling();

const name = ref('');
const email = ref('');
const reference = ref('');
const details = ref('');
const step = ref<'form' | 'review' | 'done'>('form');
const sending = ref(false);
const errorKey = ref('');
const receipt = ref<ContractRequestReceipt | null>(null);

const k = (key: string): string => t(`contract.${props.kind}.${key}`);

const summary = computed(() => [
  { label: t('contract.name'), value: name.value.trim() },
  { label: t('contract.email'), value: email.value.trim() },
  { label: t('contract.reference'), value: reference.value.trim() },
  { label: k('details'), value: details.value.trim() || '—' },
]);

const receivedAt = computed(() => {
  const date = new Date(receipt.value?.receivedAt ?? '');
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleString(locale.value, { dateStyle: 'long', timeStyle: 'short' });
});

watch(
  () => props.kind,
  () => {
    step.value = 'form';
    errorKey.value = '';
    receipt.value = null;
  },
);

watch(step, () => window.scrollTo({ top: 0, behavior: 'instant' }), { flush: 'post' });

async function confirm(): Promise<void> {
  if (sending.value) return;
  sending.value = true;
  errorKey.value = '';
  try {
    receipt.value = await sendContractRequest({
      kind: props.kind,
      name: name.value,
      email: email.value,
      reference: reference.value,
      details: details.value,
      locale: locale.value,
    });
    step.value = 'done';
  } catch (e) {
    const code = e instanceof BillingError ? e.code : '';
    errorKey.value =
      code === 'INVALID_INPUT' || code === 'RATE_LIMITED'
        ? `contract.error.${code}`
        : 'contract.error.other';
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <div class="container-vaix max-w-2xl py-12 sm:py-16">
    <h1 class="font-display text-3xl font-extrabold tracking-tight text-white">{{ k('title') }}</h1>

    <div v-if="step === 'done' && receipt" role="status" class="mt-6 space-y-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.07] p-6 text-sm leading-relaxed text-slate-200">
      <p class="font-display text-lg font-bold text-white">{{ k('doneTitle') }}</p>
      <p>{{ t('contract.receivedAt') }} <strong class="text-white">{{ receivedAt }}</strong></p>
      <p>{{ t('contract.number') }} <span class="break-all font-mono text-xs text-white">{{ receipt.id }}</span></p>
      <p>{{ receipt.emailed ? t('contract.emailed') : t('contract.notEmailed') }}</p>
      <p>{{ k('next') }}</p>
    </div>

    <template v-else>
      <p class="mt-4 text-sm leading-relaxed text-inkText-400">{{ k('intro') }}</p>

      <form v-if="step === 'form'" class="mt-8 flex flex-col gap-4" @submit.prevent="step = 'review'">
        <label class="block">
          <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('contract.name') }}</span>
          <input v-model="name" type="text" required maxlength="80" pattern=".*\S.*" autocomplete="name" class="input-vaix" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('contract.email') }}</span>
          <input v-model="email" type="email" required maxlength="200" autocomplete="email" class="input-vaix" />
          <span class="mt-1.5 block text-xs text-slate-500">{{ t('contract.emailHelp') }}</span>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('contract.reference') }}</span>
          <input v-model="reference" type="text" required maxlength="80" pattern=".*\S.*" autocomplete="off" class="input-vaix" />
          <span class="mt-1.5 block text-xs text-slate-500">{{ t('contract.referenceHelp') }}</span>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ k('details') }}</span>
          <textarea v-model="details" rows="3" maxlength="1000" class="input-vaix"></textarea>
        </label>
        <button type="submit" class="btn-primary mt-2">{{ t('contract.continue') }}</button>
      </form>

      <div v-else class="mt-8">
        <h2 class="font-display text-lg font-bold text-white">{{ t('contract.review') }}</h2>
        <dl class="mt-4 divide-y divide-white/[0.07] rounded-2xl border border-white/10 bg-ink-900/60 text-sm">
          <div v-for="row in summary" :key="row.label" class="gap-4 px-5 py-3 sm:flex">
            <dt class="shrink-0 text-slate-400 sm:w-52">{{ row.label }}</dt>
            <dd class="min-w-0 whitespace-pre-wrap break-words text-white">{{ row.value }}</dd>
          </div>
        </dl>
        <p v-if="errorKey" role="alert" class="mt-4 rounded-xl border border-vaix-red/40 bg-vaix-red/10 px-4 py-3 text-sm text-slate-100">
          {{ t(errorKey) }}
        </p>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn-primary disabled:opacity-60" :disabled="sending" @click="confirm">
            <Icon v-if="sending" icon="ri-loader-4-line" class="animate-spin" />
            {{ k('confirm') }}
          </button>
          <button type="button" class="btn-secondary" :disabled="sending" @click="step = 'form'">{{ t('contract.edit') }}</button>
        </div>
      </div>

      <p v-if="kind === 'cancel' && portalUrl" class="mt-8 text-sm text-inkText-400">
        {{ t('contract.portalHint') }}
        <a :href="portalUrl" class="text-vaix-cyan underline underline-offset-4 hover:text-white">{{ t('billing.portal') }}</a>
      </p>
    </template>
  </div>
</template>
