<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import Icon from './Icon.vue';
import { useBetaModal, setupFocusTrap } from '../composables/useBetaModal';
import { useI18n } from '../composables/useLocale';

/**
 * BetaModal — modale d'inscription à la bêta privée (mode Équipe).
 * Convertit le formulaire de src/beta-form.html en template Vue + Tailwind (thème ink/vaix) :
 * fermeture par overlay, croix ou Échap, scroll lock du body, honeypot conservé et
 * soumission réelle via POST JSON (voir useBetaModal.submitBetaRequest) avec états
 * loading / succès / erreur affichés inline.
 */

const { isOpen, closeBetaModal, submitState, submitBetaRequest, resetBetaSubmitState } = useBetaModal();
const { t } = useI18n();

const email = ref('');
const name = ref('');
const teamSize = ref('2-5');
const os = ref('macOS');
const message = ref('');
/** Honeypot anti-bot : doit rester vide. */
const website = ref('');
/** True pendant l'envoi de la requête (désactive le bouton, anti double soumission). */
const sending = computed(() => submitState.value.status === 'submitting');
/** True quand le backend a confirmé la demande (affiche le panneau de confirmation). */
const submitted = computed(() => submitState.value.status === 'success');
/** Référence au conteneur de la modale pour le focus trap. */
const modalContainer = ref<HTMLElement | null>(null);
/** Référence pour nettoyer le focus trap. */
let focusTrapCleanup: (() => void) | null = null;

const teamSizes = [
  { value: '1', key: 'modal.team1' },
  { value: '2', key: 'modal.team2' },
  { value: '2-5', key: 'modal.team2_5' },
  { value: '6-15', key: 'modal.team6_15' },
  { value: '15+', key: 'modal.team15plus' },
];

const osOptions = ['macOS', 'Windows', 'macOS + Windows'];

/** Ferme la modale à la touche Échap. */
function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape') closeBetaModal();
}

watch(isOpen, async (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    resetBetaSubmitState();
    await nextTick();
    // Initialiser le focus trap une fois la modale montée dans le DOM
    if (modalContainer.value) {
      focusTrapCleanup = setupFocusTrap(modalContainer.value);
    }
  } else {
    // Nettoyer le focus trap
    if (focusTrapCleanup) {
      focusTrapCleanup();
      focusTrapCleanup = null;
    }
  }
});

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});

/**
 * Soumission du formulaire bêta : ignore les bots (honeypot renseigné) puis
 * délègue l'envoi POST JSON au composable (gestion loading / succès / erreur).
 */
async function onSubmit(): Promise<void> {
  if (website.value) return;
  await submitBetaRequest({
    email: email.value.trim(),
    name: name.value.trim() || '',
    teamSize: teamSize.value || '2-5',
    os: os.value || 'macOS',
    message: message.value.trim() || '',
  });
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-md sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="beta-modal-title"
        aria-describedby="beta-modal-description"
        @click.self="closeBetaModal()"
      >
        <div ref="modalContainer" class="beta-frame w-full max-w-lg">
          <div class="relative rounded-3xl bg-ink-900/95 p-6 backdrop-blur sm:p-8">
            <!-- Bouton croix -->
            <button
              type="button"
              class="absolute right-4 top-4 rounded-full bg-ink-800/50 p-2 text-inkText-400 transition hover:bg-ink-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-vaix-cyan"
              @click="closeBetaModal"
              :aria-label="t('modal.closeLabel')"
            >
              <Icon icon="ri:close-line" class="h-5 w-5" />
            </button>

            <!-- En-tête -->
            <div class="mb-5 flex items-center gap-3 pr-10">
              <h2 id="beta-modal-title" class="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {{ t('modal.titleA') }} <span class="text-gradient-x">{{ t('modal.titleB') }}</span>
              </h2>
              <span class="badge border-vaix-pink/40 bg-vaix-pink/15 !px-3 !py-1 !text-vaix-orange">{{ t('modal.beta') }}</span>
            </div>
            <p id="beta-modal-description" class="mb-6 text-sm leading-relaxed text-inkText-400">
              {{ t('modal.intro') }}
            </p>

            <!-- Formulaire -->
            <form v-if="!submitted" class="flex flex-col gap-4" @submit.prevent="onSubmit">
              <!-- Honeypot anti-bot (doit rester vide) -->
              <input
                v-model="website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
                class="absolute -left-[9999px] opacity-0"
              />

              <label class="block">
                <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-inkText-400">{{ t('modal.email') }}</span>
                <input v-model="email" type="email" required autocomplete="email" :placeholder="t('modal.emailPh')" class="input-vaix" />
              </label>

              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label class="block">
                  <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-inkText-400">{{ t('modal.name') }}</span>
                  <input v-model="name" type="text" autocomplete="name" :placeholder="t('modal.namePh')" class="input-vaix" />
                </label>
                <label class="block">
                  <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-inkText-400">{{ t('modal.teamSize') }}</span>
                  <select v-model="teamSize" class="input-vaix">
                    <option v-for="s in teamSizes" :key="s.value" :value="s.value">{{ t(s.key) }}</option>
                  </select>
                </label>
              </div>

              <label class="block">
                <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-inkText-400">{{ t('modal.os') }}</span>
                <select v-model="os" class="input-vaix">
                  <option v-for="o in osOptions" :key="o" :value="o">
                    {{ o === 'macOS + Windows' ? t('modal.osMixed') : o }}
                  </option>
                </select>
              </label>

              <label class="block">
                <span class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-inkText-400">{{ t('modal.context') }}</span>
                <textarea v-model="message" rows="3" :placeholder="t('modal.contextPh')" class="input-vaix resize-y"></textarea>
              </label>

              <button type="submit" :disabled="sending" class="btn-primary mt-1 w-full justify-center !py-3 disabled:cursor-not-allowed disabled:opacity-60">
                <Icon :icon="sending ? 'ri-loader-4-line' : 'hugeicons:test-tube-01'" :class="{ 'animate-spin': sending }" />
                {{ sending ? t('modal.sending') : t('modal.submit') }}
              </button>

              <!-- Message d'erreur (HTTP non-OK, réseau indisponible, e-mail invalide) -->
              <p
                v-if="submitState.status === 'error'"
                class="flex items-start gap-2 rounded-xl border border-vaix-red/40 bg-vaix-red/10 px-3 py-2 text-xs leading-relaxed text-vaix-red"
                role="alert"
              >
                <Icon icon="ri-error-warning-line" class="mt-0.5 shrink-0" />
                <span>{{ submitState.errorMessage }}</span>
              </p>

              <p class="text-center text-xs text-slate-500">
                {{ t('modal.fallback') }}
                <a
                  href="mailto:vaix.studio.app@gmail.com?subject=%5B%3EAIx%20STUDIO%5D%20Demande%20acc%C3%A8s%20B%C3%AAta"
                  class="text-vaix-cyan hover:underline"
                >vaix.studio.app@gmail.com</a>.
              </p>
            </form>

            <!-- Confirmation -->
            <div v-else role="status" aria-live="polite" class="flex flex-col items-center py-6 text-center">
              <span class="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-3xl text-emerald-400">
                <Icon icon="ri-checkbox-circle-line" />
              </span>
              <h3 class="font-display text-lg font-bold text-white">{{ t('modal.successTitle') }}</h3>
              <p class="mt-2 max-w-sm text-sm leading-relaxed text-inkText-400">
                {{ submitState.successMessage }}{{ name ? t('modal.thanks').replace('{name}', name) : '' }}
              </p>
              <button type="button" class="btn-primary mt-6" @click="closeBetaModal()">
                <Icon icon="ri-check-line" />
                {{ t('modal.close') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-leave-active {
  transition: opacity 0.3s ease;
}
.modal-enter-active .beta-frame,
.modal-leave-active .beta-frame {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .beta-frame,
.modal-leave-to .beta-frame {
  transform: translateY(24px) scale(0.97);
  opacity: 0;
}
</style>
