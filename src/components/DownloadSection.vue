<script setup lang="ts">
import { ref } from "vue";
import { useSite } from "../composables/useSite";
import { useI18n } from "../composables/useLocale";
import { openBetaModal } from "../composables/useBetaModal";
import { useLatestRelease } from "../composables/useLatestRelease";
import Icon from "./Icon.vue";

const site = useSite();
const { t } = useI18n();
const { version, detectedOs, macUrl, winUrl, winMsiUrl, releasesPageUrl } = useLatestRelease();

const ollamaCommand = "ollama pull qwen2.5-coder:7b-instruct-q5_K_M";
const copied = ref(false);

async function copyOllamaCommand(): Promise<void> {
  try {
    await navigator.clipboard.writeText(ollamaCommand);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    /* Clipboard API indisponible : ignore silencieusement */
  }
}
</script>

<template>
  <section id="telecharger" class="relative flex min-h-[80vh] items-center overflow-hidden py-20 sm:py-28">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/30 to-transparent" aria-hidden="true"></div>
    <div class="animate-float-slow absolute left-[-8%] bottom-0 h-[300px] w-[300px] rounded-full bg-vaix-blue/15 blur-[120px]" aria-hidden="true"></div>
    <div class="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
      <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">09</span> {{ t('download.badge') }}</p>
      <h2 v-reveal="80" class="section-title !text-3xl sm:!text-5xl">
        {{ t('download.titleA') }} <span class="text-gradient-ai">{{ t('download.titleB') }}</span> {{ t('download.titleC') }}
      </h2>
      <p v-reveal="160" class="mx-auto mt-5 max-w-2xl text-base text-inkText-400 sm:text-lg">
        {{ t('download.subtitle') }}
      </p>

      <div v-reveal="240" class="mx-auto mt-10 grid max-w-3xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
        <a
          v-for="d in site.downloads"
          :key="d.os"
          v-spotlight
          :href="d.id === 'mac' ? macUrl : winUrl"
          download
          class="spotlight-card group flex w-full items-center gap-4 text-left hover:border-vaix-cyan/40 hover:shadow-glow sm:gap-5 sm:p-8"
          :class="detectedOs === d.id ? '!border-vaix-cyan/50 ring-1 ring-vaix-cyan/30' : ''"
        >
          <span class="shrink-0 text-4xl text-vaix-cyan sm:text-5xl"><Icon :icon="d.icon" /></span>
          <span class="min-w-0 flex-1">
            <span class="flex flex-wrap items-center gap-2">
              <span class="text-lg font-bold text-white sm:text-xl">{{ d.os }}</span>
              <span
                v-if="detectedOs === d.id"
                class="rounded-full border border-vaix-cyan/40 bg-vaix-cyan/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-vaix-cyan"
              >
                {{ t('download.detected') }}
              </span>
            </span>
            <span class="block text-xs text-inkText-400 sm:text-sm">{{ d.detail }}</span>
          </span>
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 group-hover:border-vaix-cyan group-hover:bg-vaix-cyan group-hover:text-ink-950 sm:h-11 sm:w-11" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
      </div>

      <div v-reveal="280" class="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
        <span class="font-mono text-vaix-cyan">{{ version }}</span>
        <span class="text-slate-600">·</span>
        <a :href="winMsiUrl" download class="inline-flex items-center gap-1 transition-colors hover:text-white">
          <Icon icon="ri-windows-fill" class="text-slate-400" />
          {{ t('download.msiAlt') }}
        </a>
        <span class="text-slate-600">·</span>
        <a :href="releasesPageUrl" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-white">
          {{ t('download.allReleases') }} <span aria-hidden="true">↗</span><span class="sr-only"> ({{ t('a11y.newWindow') }})</span>
        </a>
      </div>

      <div v-reveal="320" class="mx-auto mt-8 max-w-3xl rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5 text-left">
        <p class="flex items-center gap-2 font-bold text-emerald-300">
          <Icon icon="ri-brain-line" /> {{ t('download.prereq') }}
        </p>
        <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-ink-950/70 px-3.5 py-2.5">
          <code class="break-all font-mono text-xs text-slate-200 sm:text-sm">{{ ollamaCommand }}</code>
          <button
            type="button"
            class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white"
            @click="copyOllamaCommand"
          >
            <Icon :icon="copied ? 'ri-check-line' : 'ri-file-copy-line'" :class="copied ? 'text-emerald-400' : 'text-vaix-cyan'" />
            <span aria-live="polite">{{ copied ? t('download.copied') : t('download.copy') }}</span>
          </button>
        </div>
        <p class="mt-2 text-xs text-slate-500 sm:text-sm">
          {{ t('download.prereqNote') }}
          <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer" class="text-vaix-cyan hover:underline">{{ t('download.prereqLink') }}<span class="sr-only"> ({{ t('a11y.newWindow') }})</span></a>
        </p>
      </div>
      <div v-reveal="400" class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <button type="button" class="btn-primary !px-6 !py-3 text-sm" @click="() => openBetaModal()">
          <Icon icon="hugeicons:test-tube-01" />
          {{ t('download.betaCta') }}
        </button>
        <p class="text-sm text-slate-500">{{ t('download.betaNote') }}</p>
      </div>
    </div>
  </section>
</template>
