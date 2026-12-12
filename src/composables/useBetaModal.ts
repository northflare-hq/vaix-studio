import { ref } from 'vue';
import { locale } from './useLocale';
import { messages } from '../i18n/messages';

/** Endpoint backend de réception des demandes d'accès à la bêta privée. */
const BETA_REQUEST_ENDPOINT = 'https://vaixsync--vaix-studio--8q5px2rwfztn.code.run/v1/beta/request';

/**
 * Traduit une clé i18n dans la langue active au moment de l'appel,
 * avec interpolation optionnelle des paramètres `{nom}`.
 */
function tr(key: string, params?: Record<string, string | number>): string {
  let text = messages[locale.value][key] ?? messages.fr[key] ?? key;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replace(`{${name}}`, String(value));
    }
  }
  return text;
}

/** États possibles de la soumission du formulaire bêta. */
export type BetaSubmitStatus = 'idle' | 'loading' | 'success' | 'error';

/** Corps JSON envoyé à l'endpoint /v1/beta/request. */
export interface BetaRequestPayload {
  email: string;
  name?: string;
  teamSize?: string;
  os?: string;
  message?: string;
}

/** Réponse JSON (optionnelle) renvoyée par l'endpoint bêta. */
export interface BetaRequestResponse {
  message?: string;
  error?: string;
  [key: string]: unknown;
}

/** État de soumission exposé aux composants (statut + messages lisibles). */
export interface BetaSubmitState {
  status: BetaSubmitStatus;
  errorMessage: string;
  successMessage: string;
}

/** État partagé d'ouverture de la modale bêta (évite le prop-drilling entre composants). */
const isOpen = ref(false);

/** État partagé de la soumission du formulaire bêta. */
const submitState = ref<BetaSubmitState>({
  status: 'idle',
  errorMessage: '',
  successMessage: '',
});

/** Ouvre la modale d'inscription à la bêta. */
export function openBetaModal(): void {
  isOpen.value = true;
}

/** Ferme la modale d'inscription à la bêta. */
export function closeBetaModal(): void {
  isOpen.value = false;
}

/** Réinitialise l'état de soumission (appelé à l'ouverture de la modale). */
export function resetBetaSubmitState(): void {
  submitState.value = { status: 'idle', errorMessage: '', successMessage: '' };
}

/** Valide le format d'une adresse e-mail (regex simple, en complément de input type="email"). */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/**
 * Envoie la demande d'accès bêta au backend via un POST JSON vers /v1/beta/request.
 * Gère le statut loading (anti double soumission), la validation de l'e-mail,
 * les réponses HTTP non-OK, les erreurs réseau et le succès.
 * Retourne true si la demande a été acceptée par le serveur.
 */
export async function submitBetaRequest(payload: BetaRequestPayload): Promise<boolean> {
  if (submitState.value.status === 'loading') return false;
  if (!isValidEmail(payload.email)) {
    submitState.value = {
      status: 'error',
      errorMessage: tr('modal.errorEmail'),
      successMessage: '',
    };
    return false;
  }

  submitState.value = { status: 'loading', errorMessage: '', successMessage: '' };

  try {
    const res = await fetch(BETA_REQUEST_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      let detail = tr('modal.errorHttp', { status: res.status });
      try {
        const data = (await res.json()) as BetaRequestResponse;
        detail = data.error ?? data.message ?? detail;
      } catch {
        /* Réponse non JSON : on conserve le message par défaut. */
      }
      submitState.value = { status: 'error', errorMessage: detail, successMessage: '' };
      return false;
    }

    let successMessage = tr('modal.successMsg');
    try {
      const data = (await res.json()) as BetaRequestResponse;
      if (data.message) successMessage = data.message;
    } catch {
      /* Réponse vide ou non JSON : le message par défaut est conservé. */
    }
    submitState.value = { status: 'success', errorMessage: '', successMessage };
    return true;
  } catch {
    submitState.value = {
      status: 'error',
      errorMessage: tr('modal.errorNetwork'),
      successMessage: '',
    };
    return false;
  }
}

/** Composable d'accès à l'état partagé de la modale bêta et à la soumission réelle. */
export function useBetaModal(): {
  isOpen: typeof isOpen;
  submitState: typeof submitState;
  openBetaModal: () => void;
  closeBetaModal: () => void;
  resetBetaSubmitState: () => void;
  submitBetaRequest: (payload: BetaRequestPayload) => Promise<boolean>;
  isValidEmail: (email: string) => boolean;
} {
  return {
    isOpen,
    submitState,
    openBetaModal,
    closeBetaModal,
    resetBetaSubmitState,
    submitBetaRequest,
    isValidEmail,
  };
}
