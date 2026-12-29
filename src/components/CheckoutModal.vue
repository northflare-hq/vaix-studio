<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { BillingError, OFFERS, formatEuros, launchTotal, useBilling } from '../composables/useBilling';
import { setupFocusTrap } from '../composables/useBetaModal';
import { useI18n } from '../composables/useLocale';
import { useSite } from '../composables/useSite';
import { hasLegalDoc } from '../data/legal';
import { legalHref } from '../composables/useSitePage';
import Icon from './Icon.vue';

/** Dernière étape avant la page de paiement Stripe : durée, utilisateurs, e-mail de livraison. */
const { checkoutPlan, checkoutInterval, closeCheckout, createCheckout, isTestMode, launchOffer, reloadStatus } =
  useBilling();
const { t, locale } = useI18n();
const site = useSite();

const email = ref('');
const organization = ref('');
const seats = ref(1);
const sending = ref(false);
const errorKey = ref('');
const container = ref<HTMLElement | null>(null);
let trigger: HTMLElement | null = null;
let releaseFocus: (() => void) | null = null;

const offer = computed(() => (checkoutPlan.value ? OFFERS[checkoutPlan.value] : null));
const planName = computed(
  () => site.value.pricingPlans.find((p) => p.id === checkoutPlan.value)?.name ?? '',
);
const forTeam = computed(() => (offer.value?.maxSeats ?? 1) > 1);
const seatsValid = computed(
  () =>
    offer.value !== null &&
    Number.isInteger(seats.value) &&
    seats.value >= offer.value.minSeats &&
    seats.value <= offer.value.maxSeats,
);

function money(amount: number): string {
  return formatEuros(amount, locale.value);
}

const launch = computed(() => (checkoutPlan.value ? launchOffer(checkoutPlan.value) : null));
const launchApplies = computed(() => launch.value !== null && checkoutInterval.value === 'year');

function choicePrice(choice: 'month' | 'year'): string {
  if (choice === 'year' && launch.value && checkoutPlan.value) {
    return money(launchTotal(checkoutPlan.value, 1, launch.value));
  }
  return money(offer.value?.[choice] ?? 0);
}

const total = computed(() => {
  const price = offer.value?.[checkoutInterval.value];
  if (price === undefined || price === null || !seatsValid.value) return '—';
  if (launchApplies.value && launch.value && checkoutPlan.value) {
    return money(launchTotal(checkoutPlan.value, seats.value, launch.value));
  }
  return `${money(price * seats.value)} ${t(`checkout.per.${checkoutInterval.value}`)}`;
});

/** Prix normal après la première année, à dire avant l'achat. */
const afterLaunch = computed(() =>
  launchApplies.value && offer.value && seatsValid.value
    ? t(forTeam.value ? 'checkout.launch.thenTeam' : 'checkout.launch.then').replace(
        '{price}',
        money(offer.value.year * seats.value),
      )
    : '',
);

watch(checkoutPlan, async (plan) => {
  document.body.style.overflow = plan ? 'hidden' : '';
  releaseFocus?.();
  releaseFocus = null;
  if (!plan) {
    trigger?.focus();
    return;
  }
  trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  seats.value = OFFERS[plan].minSeats;
  errorKey.value = '';
  await nextTick();
  if (container.value) releaseFocus = setupFocusTrap(container.value);
});

function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && checkoutPlan.value) closeCheckout();
}

/** Retour arrière depuis Stripe : la page restaurée ne doit pas rester en attente. */
function onPageShow(): void {
  sending.value = false;
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('pageshow', onPageShow);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('pageshow', onPageShow);
  releaseFocus?.();
  document.body.style.overflow = '';
});

async function submit(): Promise<void> {
  if (!checkoutPlan.value || sending.value) return;
  sending.value = true;
  errorKey.value = '';
  try {
    window.location.assign(
      await createCheckout({
        plan: checkoutPlan.value,
        interval: checkoutInterval.value,
        email: email.value,
        seats: seats.value,
        organization: organization.value,
        locale: locale.value,
        launchOffer: launchApplies.value,
      }),
    );
  } catch (e) {
    const code = e instanceof BillingError ? e.code : '';
    // Le total affiché repasse au prix normal avant tout nouvel essai.
    if (code === 'LAUNCH_OFFER_ENDED') await reloadStatus();
    errorKey.value = ['INVALID_INPUT', 'TEST_MODE', 'RATE_LIMITED', 'LAUNCH_OFFER_ENDED'].includes(code)
      ? `checkout.error.${code}`
      : 'checkout.error.other';
    sending.value = false;
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="checkoutPlan && offer"
      class="fixed inset-0 z-[100] flex overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      @click.self="closeCheckout()"
    >
      <div ref="container" class="beta-frame m-auto w-full max-w-lg">
        <div class="relative rounded-3xl bg-ink-900/95 p-6 sm:p-8">
          <button
            type="button"
            class="absolute right-4 top-4 rounded-full bg-ink-800/50 p-2 text-inkText-400 transition hover:bg-ink-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-vaix-cyan"
            :aria-label="t('modal.closeLabel')"
            @click="closeCheckout()"
          >
            <Icon icon="ri:close-line" class="h-5 w-5" />
          </button>
          <h2 id="checkout-title" class="pr-10 font-display text-2xl font-extrabold tracking-tight text-white">
            {{ t('checkout.title') }} {{ planName }}
          </h2>
          <p v-if="isTestMode" class="mt-3 rounded-xl border border-vaix-orange/40 bg-vaix-orange/10 px-3 py-2 text-xs text-slate-100">
            {{ t('checkout.testMode') }}
          </p>

          <form class="mt-6 flex flex-col gap-4" @submit.prevent="submit">
            <fieldset v-if="offer.month !== null">
              <legend class="mb-1.5 text-sm font-semibold text-slate-300">{{ t('checkout.interval') }}</legend>
              <div class="grid grid-cols-2 gap-3">
                <label
                  v-for="choice in (['month', 'year'] as const)"
                  :key="choice"
                  class="cursor-pointer rounded-xl border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-vaix-cyan"
                  :class="checkoutInterval === choice ? 'border-vaix-cyan/60 bg-vaix-cyan/10 text-white' : 'border-white/10 text-slate-400 hover:border-white/25'"
                >
                  <input v-model="checkoutInterval" type="radio" name="interval" :value="choice" class="sr-only" />
                  <span class="block font-semibold">{{ t(choice === 'month' ? 'pricing.monthly' : 'pricing.annual') }}</span>
                  <span class="block text-xs">{{ choicePrice(choice) }}{{ forTeam ? t('checkout.perUser') : '' }}{{ choice === 'year' && launch ? `, ${t('pricing.launch.unit')}` : '' }}</span>
                </label>
              </div>
            </fieldset>

            <label v-if="forTeam" class="block">
              <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('checkout.seats') }}</span>
              <input v-model.number="seats" type="number" required step="1" :min="offer.minSeats" :max="offer.maxSeats" class="input-vaix" />
              <span class="mt-1.5 block text-xs text-slate-500">
                {{ t('checkout.seatsHelp').replace('{min}', String(offer.minSeats)).replace('{max}', String(offer.maxSeats)) }}
              </span>
            </label>
            <label v-if="forTeam" class="block">
              <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('checkout.organization') }}</span>
              <input v-model="organization" type="text" required maxlength="80" pattern=".*\S.*" autocomplete="organization" class="input-vaix" />
            </label>
            <label class="block">
              <span class="mb-1.5 block text-sm font-semibold text-slate-300">{{ t('checkout.email') }}</span>
              <input v-model="email" type="email" required maxlength="200" autocomplete="email" class="input-vaix" />
              <span class="mt-1.5 block text-xs text-slate-500">{{ t(forTeam ? 'checkout.emailHelpTeam' : 'checkout.emailHelp') }}</span>
            </label>

            <div class="flex items-baseline justify-between border-t border-white/10 pt-4">
              <span class="text-sm text-slate-300">
                {{ t(launchApplies ? 'checkout.launch.total' : 'checkout.total') }}
                <span v-if="launchApplies && launch" class="ml-1 rounded-full bg-vaix-orange/20 px-2 py-0.5 font-mono text-[11px] font-bold text-vaix-orange">-{{ launch.percentOff }} %</span>
              </span>
              <span class="font-display text-xl font-extrabold text-white" aria-live="polite">{{ total }}</span>
            </div>
            <p v-if="afterLaunch" class="text-sm text-slate-200">{{ afterLaunch }}</p>
            <p class="text-xs leading-relaxed text-slate-400">
              {{ t(`checkout.renewal.${checkoutInterval}`) }}
              <a v-if="hasLegalDoc('cgv')" :href="legalHref('cgv')" target="_blank" rel="noopener" class="text-vaix-cyan underline underline-offset-4">{{ t('legal.cgv') }}</a>
            </p>
            <p v-if="errorKey" role="alert" class="rounded-xl border border-vaix-red/40 bg-vaix-red/10 px-4 py-3 text-sm text-slate-100">{{ t(errorKey) }}</p>
            <button type="submit" class="btn-primary !w-full disabled:opacity-60" :disabled="sending">
              <Icon :icon="sending ? 'ri-loader-4-line' : 'ri-lock-line'" :class="{ 'animate-spin': sending }" />
              {{ t(sending ? 'checkout.opening' : 'checkout.submit') }}
            </button>
            <p class="text-center text-xs text-slate-500">{{ t('checkout.stripe') }}</p>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>
