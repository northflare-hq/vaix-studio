<script setup lang="ts">
import { useSite } from "../composables/useSite";
import { useI18n } from "../composables/useLocale";
import { openBetaModal } from "../composables/useBetaModal";
import Icon from "./Icon.vue";

const site = useSite();
const { t } = useI18n();
</script>

<template>
  <section id="telecharger" class="relative flex min-h-[80vh] items-center overflow-hidden py-20 sm:py-28">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/30 to-transparent"></div>
    <div class="animate-float-slow absolute left-[-8%] bottom-0 h-[300px] w-[300px] rounded-full bg-vaix-blue/15 blur-[120px]"></div>
    <div class="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
      <p v-reveal class="badge mb-5"><span class="font-mono text-vaix-cyan">07</span> {{ t('download.badge') }}</p>
      <h2 v-reveal="80" class="section-title !text-3xl sm:!text-5xl">
        {{ t('download.titleA') }} <span class="text-gradient-ai">{{ t('download.titleB') }}</span> {{ t('download.titleC') }}
      </h2>
      <p v-reveal="160" class="mx-auto mt-5 max-w-2xl text-base text-slate-400 sm:text-lg">
        {{ t('download.subtitle') }}
      </p>

      <div v-reveal="240" class="mx-auto mt-10 grid max-w-3xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6">
        <a
          v-for="d in site.downloads"
          :key="d.os"
          :href="d.href"
          target="_blank"
          rel="noopener"
          class="group relative flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-vaix-cyan/40 hover:bg-white/[0.08] hover:shadow-glow sm:gap-5 sm:p-8"
        >
          <span class="shrink-0 text-4xl text-vaix-cyan sm:text-5xl"><Icon :icon="d.icon" /></span>
          <span class="min-w-0 flex-1">
            <span class="block text-lg font-bold text-white sm:text-xl">{{ d.os }}</span>
            <span class="block text-xs text-slate-400 sm:text-sm">{{ d.detail }}</span>
          </span>
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 group-hover:border-vaix-cyan group-hover:bg-vaix-cyan group-hover:text-ink-950 sm:h-11 sm:w-11">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
      </div>

      <div v-reveal="320" class="mx-auto mt-8 max-w-3xl rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5 text-left">
        <p class="flex items-center gap-2 font-bold text-emerald-300">
          <Icon icon="ri-brain-line" /> {{ t('download.prereq') }}
        </p>
        <p class="mt-2 break-words font-mono text-xs text-slate-300 sm:text-sm">
          ollama pull qwen2.5-coder:7b-instruct-q5_K_M
        </p>
        <p class="mt-1 text-xs text-slate-500 sm:text-sm">
          {{ t('download.prereqNote') }}
          <a href="https://ollama.com/download" target="_blank" rel="noopener" class="text-vaix-cyan hover:underline">{{ t('download.prereqLink') }}</a>
        </p>
      </div>
      <div v-reveal="400" class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <button type="button" class="btn-primary !px-6 !py-3 text-sm" @click="openBetaModal">
          <Icon icon="hugeicons:test-tube-01" />
          {{ t('download.betaCta') }}
        </button>
        <p class="text-sm text-slate-500">{{ t('download.betaNote') }}</p>
      </div>
    </div>
  </section>
</template>
