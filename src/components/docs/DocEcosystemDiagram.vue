<script setup lang="ts">
import { useI18n } from '../../composables/useLocale';
import Icon from '../Icon.vue';

const { locale } = useI18n();
</script>

<template>
  <div class="my-6 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/80 p-5 shadow-lg sm:p-6">
    <!-- Poste développeur / Developer workstation -->
    <div class="rounded-2xl border border-vaix-cyan/30 bg-ink-950/90 p-4 sm:p-5">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div class="flex items-center gap-2">
          <Icon icon="ri-computer-line" class="text-base text-vaix-cyan" />
          <span class="font-display text-sm font-bold text-white">
            {{ locale === 'en' ? 'Developer workstation' : 'Poste développeur' }}
          </span>
        </div>
        <span class="rounded-full border border-vaix-cyan/25 bg-vaix-cyan/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-vaix-cyan">
          &gt;AIx STUDIO (Vue 3 + Tauri v2)
        </span>
      </div>

      <!-- Interface -->
      <div class="mb-4 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Interface</div>
        <div class="mt-1 font-mono text-xs text-slate-200">
          {{
            locale === 'en'
              ? 'The Menu · The Chat · The Code · HUD · Team'
              : 'Le Menu · La Discussion · Le Code · HUD · Équipe'
          }}
        </div>
      </div>

      <!-- Moteur Rust + Cibles locales -->
      <div class="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div class="flex flex-col justify-between rounded-xl border border-vaix-blue/35 bg-vaix-blue/[0.08] p-3.5 md:col-span-5">
          <div>
            <div class="flex items-center gap-2 font-display text-sm font-bold text-white">
              <Icon icon="ri-cpu-line" class="text-vaix-blue" />
              <span>{{ locale === 'en' ? 'Native Rust multi-agent engine' : 'Moteur Rust multi-agents' }}</span>
            </div>
            <p class="mt-1 text-xs text-slate-300">
              {{
                locale === 'en'
                  ? 'Orchestration, tools, tolerant editing, verification & costs'
                  : 'Orchestration, outils, édition tolérante, vérification & coûts'
              }}
            </p>
          </div>
          <div class="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-vaix-cyan">
            <Icon icon="ri-arrow-right-line" />
            <span>{{ locale === 'en' ? 'Standalone native binary' : 'Binaire natif autonome' }}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-2.5 md:col-span-7">
          <div class="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
            <div class="flex items-center gap-2 text-xs font-semibold text-white">
              <Icon icon="ri-tools-line" class="text-vaix-cyan" />
              <span>{{ locale === 'en' ? 'Local tools' : 'Outils locaux' }}</span>
            </div>
            <div class="mt-1 text-xs text-slate-300">
              {{ locale === 'en' ? 'Project files / Git · MCP servers' : 'Fichiers du projet / Git · Serveurs MCP' }}
              (<code class="font-mono text-vaix-cyan">stdio</code>)
            </div>
          </div>

          <div class="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
            <div class="flex items-center gap-2 text-xs font-semibold text-white">
              <Icon icon="ri-server-line" class="text-vaix-violet" />
              <span>{{ locale === 'en' ? 'Local LLM server(s)' : 'Serveur(s) LLM local(aux)' }}</span>
            </div>
            <div class="mt-1 text-xs text-slate-300">
              llama.cpp (<code class="font-mono text-vaix-cyan">llama-server</code>), Ollama, LM Studio, vLLM…
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Flèches sortantes -->
    <div class="my-3 flex items-center justify-center gap-6 text-slate-500">
      <Icon icon="ri-arrow-down-line" class="text-base text-vaix-cyan/70" />
      <Icon icon="ri-arrow-down-line" class="text-base text-vaix-blue/70" />
      <Icon icon="ri-arrow-up-down-line" class="text-base text-vaix-violet/80" />
    </div>

    <!-- Flux externes -->
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div class="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <div class="flex items-center gap-2 text-xs font-bold text-white">
          <Icon icon="ri-cloud-line" class="text-vaix-cyan" />
          <span>{{ locale === 'en' ? 'Cloud providers' : 'Fournisseurs cloud' }}</span>
        </div>
        <p class="mt-1 text-xs leading-relaxed text-slate-400">
          {{ locale === 'en' ? 'Personal API keys or team AI credit pool' : "Clés personnelles ou pool de crédits IA d'équipe" }}
        </p>
      </div>

      <div class="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <div class="flex items-center gap-2 text-xs font-bold text-white">
          <Icon icon="ri-plug-line" class="text-vaix-blue" />
          <span>{{ locale === 'en' ? 'Integrations' : 'Intégrations' }}</span>
        </div>
        <p class="mt-1 text-xs leading-relaxed text-slate-400">
          {{ locale === 'en' ? 'Issues, docs, Git forge, incidents, notifications' : 'Tickets, doc, forge Git, incidents, notifications' }}
        </p>
      </div>

      <div class="rounded-xl border border-vaix-violet/35 bg-vaix-violet/[0.08] p-3.5">
        <div class="flex items-center gap-2 text-xs font-bold text-white">
          <Icon icon="ri-refresh-line" class="text-vaix-violet" />
          <span>{{ locale === 'en' ? '>AIx-Sync ⇄ Team' : '>AIx-Sync ⇄ Équipe' }}</span>
        </div>
        <p class="mt-1 text-xs leading-relaxed text-slate-300">
          {{
            locale === 'en'
              ? 'Official or self-hosted: encrypted envelopes, presence, AI pool, licenses'
              : 'Officiel ou auto-hébergé : enveloppes chiffrées, présence, pool IA, licences'
          }}
        </p>
      </div>
    </div>
  </div>
</template>
