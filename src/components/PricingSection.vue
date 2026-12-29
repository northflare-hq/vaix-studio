<script setup lang="ts">
import { ref } from 'vue';
import { useSite } from '../composables/useSite';
import { useI18n } from '../composables/useLocale';
import { openBetaModal } from '../composables/useBetaModal';
import { useLatestRelease } from '../composables/useLatestRelease';
import { formatEuros, isPaidPlan, launchTotal, useBilling } from '../composables/useBilling';
import type { PricingPlan } from '../data/site';
import Icon from './Icon.vue';

const site = useSite();
const { t, locale } = useI18n();
const { primaryDownloadUrl, isDirectDownload } = useLatestRelease();

const { canBuy, portalUrl, openCheckout, launchOffer } = useBilling();

const billing = ref<'monthly' | 'annual'>('annual');
const showMatrix = ref(false);

const badgeColors: Record<PricingPlan['accent'], string> = {
  neutral: 'border-white/15 bg-white/5 text-slate-300',
  ai: 'border-vaix-cyan/40 bg-vaix-cyan/15 text-vaix-cyan',
  violet: 'border-vaix-violet/40 bg-vaix-violet/15 text-slate-200',
  x: 'border-vaix-orange/40 bg-vaix-orange/10 text-vaix-orange',
};

function buyable(plan: PricingPlan): boolean {
  return canBuy.value && isPaidPlan(plan.id);
}

/** Prix de lancement à afficher : seulement quand la carte montre le prix annuel. */
function launchOf(plan: PricingPlan): { price: string; then: string; badge: string; left: string } | null {
  if (!isPaidPlan(plan.id)) return null;
  if (billing.value === 'monthly' && plan.monthlyPrice !== null) return null;
  const offer = launchOffer(plan.id);
  if (!offer) return null;
  const left =
    offer.remaining === null
      ? ''
      : t('pricing.launch.left').replace('{n}', String(offer.remaining));
  return {
    price: formatEuros(launchTotal(plan.id, 1, offer), locale.value),
    then: t('pricing.launch.then').replace('{price}', `${plan.annualPrice} ${annualUnit(plan)}`),
    badge: `${t('pricing.launch.badge')} -${offer.percentOff} %`,
    left,
  };
}

function annualUnit(plan: PricingPlan): string {
  if (plan.id === 'pro') return t('pricing.perYear');
  return plan.id === 'business' ? t('pricing.perUserYear') : plan.unit;
}

function handleCta(plan: PricingPlan): void {
  if (canBuy.value && isPaidPlan(plan.id)) {
    openCheckout(plan.id, billing.value === 'annual' ? 'year' : 'month');
  } else if (plan.ctaAction === 'beta') {
    openBetaModal();
  } else if (plan.ctaAction === 'download') {
    if (isDirectDownload.value) {
      window.location.assign(primaryDownloadUrl.value);
    } else {
      const el = document.querySelector('#telecharger');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

type PlanCol = 'free' | 'pro' | 'business' | 'enterprise';

const planColumns: { key: PlanCol; cellClass: string }[] = [
  { key: 'free', cellClass: 'text-inkText-400' },
  { key: 'pro', cellClass: 'bg-vaix-blue/[0.04] font-medium text-slate-100' },
  { key: 'business', cellClass: 'text-slate-300' },
  { key: 'enterprise', cellClass: 'text-slate-300' },
];

const checkBadgeStyles: Record<PlanCol, string> = {
  free: 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.2)]',
  pro: 'border-vaix-cyan/45 bg-vaix-cyan/15 text-vaix-cyan shadow-[0_0_14px_rgba(110,231,255,0.28)]',
  business: 'border-vaix-violet/45 bg-vaix-violet/20 text-vaix-cyan shadow-[0_0_12px_rgba(124,58,237,0.28)]',
  enterprise: 'border-vaix-orange/45 bg-vaix-pink/15 text-vaix-orange shadow-[0_0_14px_rgba(251,140,26,0.25)]',
};

function hasCheck(val: string): boolean {
  return val.startsWith('✅');
}

function stripCheck(val: string): string {
  return val.replace(/^✅\s*/, '').trim();
}
</script>

<template>
  <section id="tarifs" class="relative overflow-hidden py-16 sm:py-24">
    <div
      class="animate-float-slower pointer-events-none absolute left-[-10%] top-20 h-[320px] w-[320px] rounded-full bg-vaix-cyan/10 blur-[130px]"
      aria-hidden="true"
    ></div>
    <div class="container-vaix relative">
      <!-- En-tête -->
      <div class="mx-auto max-w-3xl text-center">
        <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">08</span> {{ t('pricing.badge') }}</p>
        <h2 v-reveal="80" class="section-title">
          {{ t('pricing.titleA') }} <span class="text-gradient-ai">{{ t('pricing.titleB') }}</span>
        </h2>
        <p v-reveal="140" class="mt-5 text-base text-inkText-400 sm:text-lg">
          {{ t('pricing.subtitle') }}
        </p>
      </div>

      <!-- Bannière BYOK + LLM Local inclus dans TOUS les plans -->
      <div
        v-reveal="180"
        class="mx-auto mt-10 flex max-w-4xl flex-col items-start gap-4 rounded-2xl border border-vaix-cyan/30 bg-vaix-cyan/[0.06] p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:p-6"
      >
        <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-vaix-cyan/40 bg-vaix-cyan/15 text-2xl text-vaix-cyan">
          <Icon icon="ri-shield-keyhole-line" />
        </span>
        <div class="min-w-0">
          <p class="font-display text-base font-bold text-white">{{ t('pricing.byokTitle') }}</p>
          <p class="mt-1 text-sm leading-relaxed text-slate-300">{{ t('pricing.byokDesc') }}</p>
        </div>
      </div>

      <!-- Sélecteur Mensuel / Annuel -->
      <div v-reveal="220" class="mt-10 flex flex-col items-center justify-center gap-3">
        <div class="inline-flex items-center rounded-2xl border border-white/10 bg-ink-900/90 p-1.5 backdrop-blur">
          <button
            type="button"
            :aria-pressed="billing === 'monthly'"
            class="rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200"
            :class="billing === 'monthly' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'"
            @click="billing = 'monthly'"
          >
            {{ t('pricing.monthly') }}
          </button>
          <button
            type="button"
            :aria-pressed="billing === 'annual'"
            class="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200"
            :class="billing === 'annual' ? 'bg-gradient-to-r from-vaix-cyan/20 to-vaix-violet/25 text-white ring-1 ring-vaix-cyan/40' : 'text-slate-400 hover:text-white'"
            @click="billing = 'annual'"
          >
            <span>{{ t('pricing.annual') }}</span>
            <span class="rounded-full bg-vaix-orange/20 px-2 py-0.5 font-mono text-[11px] font-bold text-vaix-orange">
              {{ t('pricing.saveBadge') }}
            </span>
          </button>
        </div>
        <p class="font-mono text-[11px] text-slate-500">{{ t('pricing.htNote') }}</p>
      </div>

      <!-- Grille des 4 plans -->
      <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="(plan, i) in site.pricingPlans"
          :key="plan.id"
          v-reveal="i * 70"
          :class="plan.highlight ? 'beta-frame !rounded-3xl' : ''"
        >
          <article
            v-spotlight
            class="spotlight-card flex h-full flex-col justify-between !p-6"
            :class="plan.highlight ? '!border-0 !bg-ink-900/95' : ''"
          >
            <div>
              <!-- Titre & badge -->
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-xl font-extrabold text-white">{{ plan.name }}</h3>
                <span
                  v-if="plan.badge"
                  class="rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                  :class="badgeColors[plan.accent]"
                >
                  {{ plan.badge }}
                </span>
              </div>

              <p class="mt-2 text-xs font-semibold text-vaix-cyan">{{ plan.target }}</p>
              <p class="mt-2 min-h-[40px] text-xs leading-relaxed text-inkText-400">{{ plan.positioning }}</p>

              <!-- Prix -->
              <div class="mt-5 border-y border-white/[0.06] py-4">
                <template v-if="launchOf(plan)">
                  <p class="mb-2 inline-block rounded-full bg-vaix-orange/20 px-2.5 py-0.5 text-[11px] font-bold text-vaix-orange">
                    {{ launchOf(plan)?.badge }}
                  </p>
                  <div class="flex flex-wrap items-baseline gap-x-1.5">
                    <span class="font-display text-3xl font-black text-white">{{ launchOf(plan)?.price }}</span>
                    <span class="text-xs text-slate-400">
                      {{ t(plan.id === 'pro' ? 'pricing.launch.unit' : 'pricing.launch.unitTeam') }}
                    </span>
                  </div>
                  <p class="mt-1 text-xs text-slate-200">{{ launchOf(plan)?.then }}</p>
                  <p v-if="launchOf(plan)?.left" class="mt-1 font-mono text-[11px] text-vaix-orange">{{ launchOf(plan)?.left }}</p>
                </template>
                <template v-else-if="billing === 'monthly' && plan.monthlyPrice === null">
                  <p class="font-display text-2xl font-extrabold text-white">{{ plan.annualPrice }}</p>
                  <p class="mt-1 font-mono text-[11px] text-vaix-orange">{{ t('pricing.annualOnly') }} ({{ plan.unit }})</p>
                </template>
                <template v-else>
                  <div class="flex items-baseline gap-1.5">
                    <span class="font-display text-3xl font-black text-white">
                      {{ billing === 'annual' ? plan.annualPrice : plan.monthlyPrice }}
                    </span>
                    <span class="text-xs text-slate-400">
                      {{ billing === 'annual' ? annualUnit(plan) : plan.unit }}
                    </span>
                  </div>
                  <p
                    v-if="billing === 'annual' && plan.annualMonthlyEquiv"
                    class="mt-1 font-mono text-[11px] text-emerald-300"
                  >
                    {{ plan.annualMonthlyEquiv }}
                  </p>
                </template>

                <div class="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                  <span class="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-slate-300">
                    {{ plan.seatsNote }}
                  </span>
                  <span class="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-slate-300">
                    {{ plan.devicesNote }}
                  </span>
                </div>
              </div>

              <!-- Liste des fonctionnalités -->
              <ul class="mt-5 space-y-2.5">
                <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2 text-xs leading-snug text-slate-300">
                  <Icon icon="ri-check-line" class="mt-0.5 shrink-0 text-emerald-400" />
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <!-- CTA -->
            <div class="mt-6 pt-2">
              <a
                v-if="plan.ctaAction === 'contact'"
                :href="plan.ctaHref"
                class="btn-secondary !w-full justify-center !py-3 !text-xs"
              >
                <Icon icon="ri-mail-line" />
                <span>{{ plan.ctaLabel }}</span>
              </a>
              <button
                v-else
                type="button"
                class="!w-full justify-center !py-3 !text-xs"
                :class="plan.highlight ? 'btn-primary' : 'btn-secondary'"
                @click="handleCta(plan)"
              >
                <Icon :icon="buyable(plan) ? 'ri-shopping-cart-line' : plan.ctaAction === 'beta' ? 'hugeicons:test-tube-01' : 'ri-download-2-line'" />
                <span>{{ buyable(plan) ? t('billing.subscribe') : plan.ctaLabel }}</span>
              </button>
              <p v-if="plan.ctaAction === 'beta' && !buyable(plan)" class="mt-2 text-center font-mono text-[10px] text-slate-500">
                {{ t('pricing.paymentsLater') }}
              </p>
            </div>
          </article>
        </div>
      </div>

      <p v-if="portalUrl" class="mt-8 text-center text-sm text-inkText-400">
        {{ t('billing.already') }}
        <a :href="portalUrl" class="font-semibold text-vaix-cyan underline underline-offset-4 hover:text-white">{{ t('billing.portal') }}</a>
      </p>

      <!-- Bouton d'ouverture du tableau comparatif complet -->
      <div class="mt-10 text-center">
        <button
          type="button"
          class="btn-secondary !px-6 !py-3 !text-sm"
          :aria-expanded="showMatrix"
          aria-controls="pricing-comparison-table"
          @click="showMatrix = !showMatrix"
        >
          <Icon :icon="showMatrix ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'" class="text-vaix-cyan" />
          <span>{{ showMatrix ? t('pricing.compareHide') : t('pricing.compareShow') }}</span>
        </button>
      </div>

      <!-- Tableau comparatif complet (6 catégories) -->
      <div
        v-if="showMatrix"
        id="pricing-comparison-table"
        class="mt-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/85 backdrop-blur-xl"
      >
        <div class="overflow-x-auto">
          <table class="w-full min-w-[780px] border-collapse text-left text-xs sm:text-sm">
            <caption class="sr-only">{{ t('pricing.compareShow') }}</caption>
            <thead>
              <tr class="border-b border-white/10 bg-ink-950/80">
                <th scope="col" class="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-slate-400">
                  {{ t('pricing.colFeature') }}
                </th>
                <th scope="col" class="px-4 py-4 text-center font-display font-bold text-white">Free</th>
                <th scope="col" class="bg-vaix-blue/10 px-4 py-4 text-center font-display font-bold text-vaix-cyan">Pro</th>
                <th scope="col" class="px-4 py-4 text-center font-display font-bold text-white">Business</th>
                <th scope="col" class="px-4 py-4 text-center font-display font-bold text-vaix-orange">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <template v-for="cat in site.comparisonCategories" :key="cat.id">
                <tr class="border-y border-white/[0.08] bg-white/[0.03]">
                  <td colspan="5" class="px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-vaix-cyan">
                    <span class="inline-flex items-center gap-2">
                      <Icon :icon="cat.icon" />
                      {{ cat.title }}
                    </span>
                  </td>
                </tr>
                <tr
                  v-for="row in cat.rows"
                  :key="row.feature"
                  class="border-b border-white/[0.04] transition-colors hover:bg-white/[0.02]"
                >
                  <th scope="row" class="px-5 py-3 text-left font-medium text-slate-200">{{ row.feature }}</th>
                  <td
                    v-for="col in planColumns"
                    :key="col.key"
                    class="px-4 py-3 text-center"
                    :class="col.cellClass"
                  >
                    <template v-if="hasCheck(row[col.key])">
                      <span class="inline-flex items-center justify-center gap-2">
                        <span
                          class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm"
                          :class="checkBadgeStyles[col.key]"
                          role="img"
                          :aria-label="t('a11y.included')"
                        >
                          <Icon icon="ri-check-line" />
                        </span>
                        <span v-if="stripCheck(row[col.key])" class="text-left text-xs leading-snug">
                          {{ stripCheck(row[col.key]) }}
                        </span>
                      </span>
                    </template>
                    <template v-else-if="row[col.key] === '—'">
                      <span aria-hidden="true" class="text-slate-600">—</span>
                      <span class="sr-only">{{ t('a11y.notIncluded') }}</span>
                    </template>
                    <span v-else>{{ row[col.key] }}</span>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
