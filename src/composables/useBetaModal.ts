import { ref } from 'vue';
import { useI18n } from './useLocale';

/** Le site est statique : les demandes sont reçues par le relais >AIx-Sync. */
const BETA_REQUEST_URL = 'https://vaix-sync.northflare.fr/v1/beta/request';

/**
 * Types et interfaces pour la gestion de la modale bêta.
 */
export interface BetaRequestPayload {
  email: string;
  name: string;
  teamSize: string;
  os: string;
  message: string;
}

export interface BetaSubmitState {
  status: 'idle' | 'submitting' | 'success' | 'error';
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

/** Référence vers l'élément qui a déclenché l'ouverture de la modale (pour le focus retour). */
let triggerElement: HTMLElement | null = null;

/**
 * Ouvre la modale d'inscription à la bêta.
 * @param trigger Élément déclencheur optionnel pour le retour du focus à la fermeture.
 */
export function openBetaModal(trigger?: HTMLElement): void {
  triggerElement = trigger || null;
  isOpen.value = true;
}

/**
 * Ferme la modale d'inscription à la bêta.
 * Restaure le focus sur l'élément déclencheur si présent.
 */
export function closeBetaModal(): void {
  isOpen.value = false;
  // Retour du focus à l'élément déclencheur
  if (triggerElement) {
    triggerElement.focus();
    triggerElement = null;
  }
}

/**
 * Réinitialise l'état de soumission (appelé à l'ouverture de la modale).
 */
export function resetBetaSubmitState(): void {
  submitState.value = { status: 'idle', errorMessage: '', successMessage: '' };
}

/**
 * Implémente un focus trap pour maintenir le focus à l'intérieur de la modale.
 * Redirige le focus vers le premier ou dernier élément interactif selon la direction Tab/Shift+Tab.
 * Gère également le focusin pour capturer tout focus sortant du conteneur.
 * @param container Élément conteneur de la modale
 * @returns Fonction de nettoyage pour retirer les écouteurs d'événements
 */
export function setupFocusTrap(container: HTMLElement): () => void {
  const focusableElements = container.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0] as HTMLElement;
  const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

  const handleKeydown = (e: KeyboardEvent): void => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      // Shift+Tab : si focus sur le premier élément, aller au dernier
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      }
    } else {
      // Tab : si focus sur le dernier élément, aller au premier
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    }
  };

  const handleFocusIn = (e: FocusEvent): void => {
    // Si le focus est en dehors du conteneur, le ramener au premier élément
    if (!container.contains(e.target as Node)) {
      firstFocusable?.focus();
    }
  };

  container.addEventListener('keydown', handleKeydown);
  container.addEventListener('focusin', handleFocusIn);

  // Rediriger le focus vers le premier élément interactif (ex: champ email ou bouton fermer)
  firstFocusable?.focus();

  // Retourner une fonction pour nettoyer les écouteurs
  return () => {
    container.removeEventListener('keydown', handleKeydown);
    container.removeEventListener('focusin', handleFocusIn);
  };
}

/**
 * Composable d'accès à l'état partagé de la modale bêta et à la soumission réelle.
 * @returns Objet contenant les réactifs et fonctions pour gérer la modale
 */
export function useBetaModal(): {
  isOpen: typeof isOpen;
  submitState: typeof submitState;
  openBetaModal: (trigger?: HTMLElement) => void;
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

/**
 * Valide un email selon le format RFC 5322 simplifié.
 * @param email Adresse email à valider
 * @returns true si l'email est valide
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Soumet une demande d'accès bêta au relais.
 * @param payload Données du formulaire de demande bêta
 * @returns true si la soumission a réussi
 */
async function submitBetaRequest(payload: BetaRequestPayload): Promise<boolean> {
  const { t } = useI18n();
  submitState.value.status = 'submitting';
  submitState.value.errorMessage = '';
  submitState.value.successMessage = '';

  try {
    const response = await fetch(BETA_REQUEST_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    submitState.value.status = 'success';
    submitState.value.successMessage = t('modal.successMsg');
    return true;
  } catch {
    submitState.value.status = 'error';
    submitState.value.errorMessage = t('modal.sendError');
    return false;
  }
}
