import type { Locale } from '../../composables/useLocale';
import type { AgentRole, StackItem } from './types';

export const agents: Record<Locale, AgentRole[]> = {
  fr: [
    {
      icon: 'ri-radar-line',
      name: 'Cartographe 0-tok',
      mission: 'Construit la repo-map légère sans brûler de tokens — embarqué dans le moteur de >AIx STUDIO.',
      target: 'Moteur natif',
      trace: 'repo_map::scan(142 files) → 0 tokens API · index prêt en 18 ms',
    },
    {
      icon: 'ri-compasses-2-line',
      name: 'Architecte & Orchestrateur',
      mission: "Conçoit l'architecture et pilote le pipeline complet jusqu'à la synthèse.",
      target: 'Cloud / local',
      trace: 'plan::route(auth.rs, session.rs) → 2 sous-tâches assignées',
    },
    {
      icon: 'ri-palette-line',
      name: 'Designer UX/UI · Codeur · Refactoring',
      mission: "Définit l'expérience utilisateur, écrit le code, le restructure et le nettoie.",
      target: 'Cloud / local',
      trace: 'fuzzy_patch::apply(levenshtein=2) → 3 fichiers modifiés, 0 conflit',
    },
    {
      icon: 'ri-flask-line',
      name: 'Reviewer',
      mission: 'Valide la qualité du code et la bonne exécution des tests automatiques.',
      target: 'Local',
      trace: 'cargo check && test → 18/18 passés · prêt pour revue diff',
    },
  ],
  en: [
    {
      icon: 'ri-radar-line',
      name: '0-tok Cartographer',
      mission: 'Builds the lightweight repo-map without burning tokens — embedded in the >AIx STUDIO engine.',
      target: 'Native engine',
      trace: 'repo_map::scan(142 files) → 0 API tokens · index ready in 18 ms',
    },
    {
      icon: 'ri-compasses-2-line',
      name: 'Architect & Orchestrator',
      mission: 'Designs the architecture and drives the full pipeline through to the final synthesis.',
      target: 'Cloud / local',
      trace: 'plan::route(auth.rs, session.rs) → 2 subtasks dispatched',
    },
    {
      icon: 'ri-palette-line',
      name: 'UX/UI Designer · Coder · Refactoring',
      mission: 'Defines the user experience, writes the code, restructures and cleans it up.',
      target: 'Cloud / local',
      trace: 'fuzzy_patch::apply(levenshtein=2) → 3 files updated, 0 conflicts',
    },
    {
      icon: 'ri-flask-line',
      name: 'Reviewer',
      mission: 'Validates code quality and the successful run of automated tests.',
      target: 'Local',
      trace: 'cargo check && test → 18/18 passed · ready for diff review',
    },
  ],
};

export const stack: Record<Locale, StackItem[]> = {
  fr: [
    { icon: 'ri-vuejs-line', name: 'Vue 3.5', detail: 'Interface réactive en TypeScript strict' },
    { icon: 'ri-brush-line', name: 'Tailwind CSS', detail: 'Design system utilitaire sur mesure' },
    { icon: 'ri-smartphone-line', name: 'Tauri v2', detail: 'Binaire desktop natif ultra-léger' },
    { icon: 'ri-braces-line', name: 'Rust 2021', detail: 'Moteur IA, patcher et repo-map natifs' },
    { icon: 'ri-brain-line', name: 'Ollama, Llama.cpp, LM Studio, Strata,…', detail: 'LLM locaux, contextes optimisés 8k-16k-32k' },
    { icon: 'ri-cloud-line', name: 'Fournisseurs cloud', detail: 'Gemini, OpenAI, Anthropic, DeepSeek…' },
  ],
  en: [
    { icon: 'ri-vuejs-line', name: 'Vue 3.5', detail: 'Reactive UI in strict TypeScript' },
    { icon: 'ri-brush-line', name: 'Tailwind CSS', detail: 'Custom utility design system' },
    { icon: 'ri-smartphone-line', name: 'Tauri v2', detail: 'Ultra-light native desktop binary' },
    { icon: 'ri-braces-line', name: 'Rust 2021', detail: 'Native AI engine, patcher and repo-map' },
    { icon: 'ri-brain-line', name: 'Ollama, Llama.cpp, LM Studio, Strata,…', detail: 'Local LLMs, optimized 8k-16k-32k contexts' },
    { icon: 'ri-cloud-line', name: 'Cloud providers', detail: 'Gemini, OpenAI, Anthropic, DeepSeek…' },
  ],
};

export const providers: Record<Locale, string[]> = {
  fr: [
    'Gemini', 'OpenAI', 'Anthropic', 'DeepSeek', 'OpenRouter', 'Groq', 'Cerebras', 'Mistral', 'LLM local',
  ],
  en: [
    'Gemini', 'OpenAI', 'Anthropic', 'DeepSeek', 'OpenRouter', 'Groq', 'Cerebras', 'Mistral', 'Local LLM',
  ],
};
