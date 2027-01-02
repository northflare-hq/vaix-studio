import { computed, onMounted, ref } from 'vue';
import { hasLegalDoc } from '../data/legal';

/** `VITE_RELAY_URL` : relais local, en développement seulement. */
const RELAY_URL: string =
  (import.meta.env.DEV && import.meta.env.VITE_RELAY_URL) || 'https://vaix-sync.northflare.fr';

/** `?achat=test` montre l'achat pendant le mode test ; le relais n'y sert que des adresses choisies. */
const PREVIEW_PARAM = 'achat';
const PREVIEW_KEY = 'vaix-achat-test';

export type PaidPlan = 'pro' | 'business' | 'enterprise';
export type BillingInterval = 'month' | 'year';
export type RequestKind = 'cancel' | 'withdraw';

/** Prix en euros, à garder égaux à ceux de Stripe : la page de paiement fait foi. */
export const OFFERS: Record<
  PaidPlan,
  { month: number | null; year: number; minSeats: number; maxSeats: number }
> = {
  pro: { month: 12, year: 119, minSeats: 1, maxSeats: 1 },
  business: { month: 25, year: 249, minSeats: 3, maxSeats: 100 },
  enterprise: { month: null, year: 450, minSeats: 5, maxSeats: 100 },
};

export function isPaidPlan(id: string): id is PaidPlan {
  return id in OFFERS;
}

/** Remise sur la première année d'un abonnement annuel, tant qu'il reste des places. */
export interface LaunchOffer {
  percentOff: number;
  remaining: number | null;
}

/** Montant annuel la première année ; la remise porte sur le total, comme chez Stripe. */
export function launchTotal(plan: PaidPlan, seats: number, offer: LaunchOffer): number {
  const cents = OFFERS[plan].year * seats * 100;
  return (cents - Math.round((cents * offer.percentOff) / 100)) / 100;
}

export function formatEuros(amount: number, locale: string): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat(locale === 'en' ? 'en-IE' : 'fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

interface BillingStatus {
  enabled: boolean;
  testMode: boolean;
  portalUrl: string | null;
  launchOffers: Partial<Record<PaidPlan, LaunchOffer>>;
}

export interface CheckoutPayload {
  plan: PaidPlan;
  interval: BillingInterval;
  email: string;
  seats: number;
  organization: string;
  locale: string;
  /** Le prix de lancement est affiché : le relais refuse plutôt que de vendre plus cher. */
  launchOffer: boolean;
}

export interface ContractRequestPayload {
  kind: RequestKind;
  name: string;
  email: string;
  reference: string;
  details: string;
  locale: string;
}

export interface ContractRequestReceipt {
  id: string;
  receivedAt: string;
  emailed: boolean;
}

/** Erreur du relais ; `code` permet de choisir un message dans la langue du site. */
export class BillingError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

function readPreview(): boolean {
  try {
    if (new URLSearchParams(window.location.search).get(PREVIEW_PARAM) === 'test') {
      sessionStorage.setItem(PREVIEW_KEY, '1');
    }
    return sessionStorage.getItem(PREVIEW_KEY) === '1';
  } catch {
    return false;
  }
}

const preview = readPreview();
const status = ref<BillingStatus | null>(null);
const checkoutPlan = ref<PaidPlan | null>(null);
const checkoutInterval = ref<BillingInterval>('year');
let loading: Promise<void> | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function httpsUrl(value: unknown): string | null {
  return typeof value === 'string' && value.startsWith('https://') ? value : null;
}

function readLaunchOffers(value: unknown): BillingStatus['launchOffers'] {
  const offers: BillingStatus['launchOffers'] = {};
  if (!isRecord(value)) return offers;
  for (const plan of ['pro', 'business', 'enterprise'] as const) {
    const offer = value[plan];
    if (!isRecord(offer) || typeof offer.percentOff !== 'number') continue;
    const remaining = typeof offer.remaining === 'number' ? offer.remaining : null;
    offers[plan] = { percentOff: offer.percentOff, remaining };
  }
  return offers;
}

async function loadStatus(): Promise<void> {
  try {
    const response = await fetch(`${RELAY_URL}/v1/billing/status`);
    const body: unknown = response.ok ? await response.json() : null;
    if (!isRecord(body)) return;
    status.value = {
      enabled: body.enabled === true,
      testMode: body.testMode !== false,
      portalUrl: httpsUrl(body.portalUrl),
      launchOffers: readLaunchOffers(body.launchOffers),
    };
  } catch {
    /* Relais injoignable : le site garde la demande d'accès bêta. */
  }
}

async function post(path: string, payload: unknown): Promise<Record<string, unknown>> {
  let response: Response;
  let body: unknown;
  try {
    response = await fetch(`${RELAY_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    body = await response.json();
  } catch {
    throw new BillingError('NETWORK');
  }
  if (!isRecord(body)) throw new BillingError('NETWORK');
  if (!response.ok) {
    throw new BillingError(typeof body.code === 'string' ? body.code : 'NETWORK');
  }
  return body;
}

/** Crée la page de paiement et renvoie son adresse. */
async function createCheckout(payload: CheckoutPayload): Promise<string> {
  const url = httpsUrl((await post('/v1/billing/checkout', payload)).url);
  if (!url) throw new BillingError('NETWORK');
  return url;
}

async function sendContractRequest(
  payload: ContractRequestPayload,
): Promise<ContractRequestReceipt> {
  const body = await post('/v1/billing/request', payload);
  return {
    id: String(body.id ?? ''),
    receivedAt: String(body.receivedAt ?? ''),
    emailed: body.emailed === true,
  };
}

/** Vente ouverte : relais prêt et CGV publiées, ou aperçu du mode test. */
const canBuy = computed(() => {
  if (!status.value?.enabled) return false;
  return status.value.testMode ? preview : hasLegalDoc('cgv');
});

const isTestMode = computed(() => status.value?.testMode === true);
const portalUrl = computed(() => (canBuy.value ? (status.value?.portalUrl ?? null) : null));

/** Offre en cours pour ce plan, si la vente est ouverte. */
function launchOffer(plan: PaidPlan): LaunchOffer | null {
  return canBuy.value ? (status.value?.launchOffers[plan] ?? null) : null;
}

function openCheckout(plan: PaidPlan, interval: BillingInterval): void {
  checkoutInterval.value = OFFERS[plan].month === null ? 'year' : interval;
  checkoutPlan.value = plan;
}

function closeCheckout(): void {
  checkoutPlan.value = null;
}

export function useBilling() {
  onMounted(() => {
    loading ??= loadStatus();
  });
  return {
    canBuy,
    isTestMode,
    portalUrl,
    launchOffer,
    reloadStatus: loadStatus,
    checkoutPlan,
    checkoutInterval,
    openCheckout,
    closeCheckout,
    createCheckout,
    sendContractRequest,
  };
}
