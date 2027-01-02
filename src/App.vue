<script setup lang="ts">
import { defineAsyncComponent, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "./composables/useLocale";
import NavBar from "./components/NavBar.vue";
import HeroSection from "./components/HeroSection.vue";
import FeaturesSection from "./components/FeaturesSection.vue";
import IntegrationsSection from "./components/IntegrationsSection.vue";
import AgentsSection from "./components/AgentsSection.vue";
import PaletteSection from "./components/PaletteSection.vue";
import TeamsSection from "./components/TeamsSection.vue";
import SyncSection from "./components/SyncSection.vue";
import PricingSection from "./components/PricingSection.vue";
import SovereigntySection from "./components/SovereigntySection.vue";
import StackSection from "./components/StackSection.vue";
import DownloadSection from "./components/DownloadSection.vue";
import FooterSection from "./components/FooterSection.vue";
import BetaModal from "./components/BetaModal.vue";
import CheckoutModal from "./components/CheckoutModal.vue";
import CheckoutReturn from "./components/CheckoutReturn.vue";
import LegalPage from "./components/LegalPage.vue";
import ContractRequestPage from "./components/ContractRequestPage.vue";
import { useRoute } from "./composables/useRoute";
import { applyMeta, pageMeta } from "./data/meta";

/** La documentation (textes FR et EN) ne se charge que sur ses pages. */
const DocsPage = defineAsyncComponent(() => import("./components/docs/DocsPage.vue"));

const { route } = useRoute();
const { t, locale } = useI18n();
/** Les fenêtres et le retour de paiement n'existent que dans le navigateur, pas dans le HTML publié. */
const mounted = ref(false);
let glowTicking = false;

/**
 * Met à jour la variable CSS `--glow-p` (0 → 1) sur <html> selon la progression du scroll,
 * pour faire évoluer la teinte du halo circulaire fixe en bas d'écran. Throttlé via rAF.
 */
function onScrollGlow(): void {
  if (glowTicking) return;
  glowTicking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty("--glow-p", p.toFixed(4));
    glowTicking = false;
  });
}

/** Titre et description suivent la page ; ceux de la documentation sont posés par DocsPage. */
watch([route, locale], () => {
  document.documentElement.lang = locale.value;
  if (route.value.view !== "docs") applyMeta(pageMeta(route.value, locale.value));
});

onMounted(() => {
  mounted.value = true;
  onScrollGlow();
  window.addEventListener("scroll", onScrollGlow, { passive: true });
  window.addEventListener("resize", onScrollGlow, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScrollGlow);
  window.removeEventListener("resize", onScrollGlow);
});
</script>

<template>
  <div
    class="scroll-glow-bg relative min-h-screen w-full max-w-[100vw] overflow-x-clip bg-[#070b14] text-slate-200 antialiased selection:bg-cyan-400/30"
  >
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-vaix-cyan focus:ring-2 focus:ring-vaix-cyan"
    >
      {{ t('a11y.skipToContent') }}
    </a>
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 w-full max-w-[100vw] overflow-hidden bg-grid opacity-60"></div>
    <div aria-hidden="true" class="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] max-w-[140vw] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]"></div>
    <!-- Halo circulaire fixe en bas d'écran : appliqué en background du conteneur racine (.scroll-glow-bg,
         background-attachment: fixed) → aucune boîte `fixed` orpheline, aucun chevauchement avec <main>.
         Sa teinte évolue avec le scroll via --glow-p (0 → 1, piloté par onScrollGlow, voir style.css). -->
    <NavBar />
    <!-- mt-[72px] : réserve la hauteur du header fixe (72 px) dans le flux pour éviter tout chevauchement fixed/main -->
    <main id="main-content" tabindex="-1" class="relative mt-[72px] w-full max-w-full overflow-x-clip">
      <CheckoutReturn v-if="mounted && route.view === 'home'" />
      <DocsPage v-if="route.view === 'docs'" />
      <LegalPage v-else-if="route.view === 'legal'" :slug="route.slug" />
      <ContractRequestPage v-else-if="route.view === 'contract'" :kind="route.kind" />
      <template v-else>
        <HeroSection />
        <FeaturesSection />
        <AgentsSection />
        <PaletteSection />
        <StackSection />
        <IntegrationsSection />
        <TeamsSection />
        <SyncSection />
        <SovereigntySection />
        <PricingSection />
        <DownloadSection />
      </template>
    </main>
    <FooterSection />
    <template v-if="mounted">
      <BetaModal />
      <CheckoutModal />
    </template>
  </div>
</template>
