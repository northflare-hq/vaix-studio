<script setup lang="ts">
import type { InlineToken } from '../../utils/docMarkdown';
import { navigateToDoc } from '../../composables/useDocsRouter';
import Icon from '../Icon.vue';

defineProps<{
  tokens: InlineToken[];
}>();

function handleLinkClick(event: MouseEvent, href: string, external: boolean): void {
  if (external) return;
  if (href.startsWith('#/docs/')) {
    event.preventDefault();
    const rest = href.slice('#/docs/'.length);
    const hashIdx = rest.indexOf('#');
    const slug = hashIdx === -1 ? rest : rest.slice(0, hashIdx);
    const anchor = hashIdx === -1 ? undefined : rest.slice(hashIdx + 1);
    navigateToDoc(slug, anchor);
  }
}
</script>

<template>
  <template v-for="(token, idx) in tokens" :key="idx">
    <template v-if="token.type === 'text'">{{ token.text }}</template>
    <code
      v-else-if="token.type === 'code'"
      class="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.875em] text-vaix-cyan"
    >{{ token.text }}</code>
    <kbd
      v-else-if="token.type === 'kbd'"
      class="inline-flex items-center rounded-md border border-white/15 bg-ink-800 px-1.5 py-0.5 font-mono text-[0.8em] font-semibold text-slate-100 shadow-[inset_0_-1px_0_rgba(255,255,255,0.12)]"
    >{{ token.text }}</kbd>
    <strong v-else-if="token.type === 'bold'" class="font-semibold text-white">{{ token.text }}</strong>
    <em v-else-if="token.type === 'italic'" class="italic text-slate-200">{{ token.text }}</em>
    <a
      v-else-if="token.type === 'link'"
      :href="token.href"
      :target="token.external ? '_blank' : undefined"
      :rel="token.external ? 'noopener noreferrer' : undefined"
      class="inline-flex items-center gap-1 font-medium text-vaix-cyan underline decoration-vaix-cyan/30 underline-offset-4 transition-colors hover:text-white hover:decoration-vaix-cyan"
      @click="handleLinkClick($event, token.href, token.external)"
    >
      <span>{{ token.text }}</span>
      <Icon v-if="token.external" icon="ri-external-link-line" class="text-xs opacity-75" />
    </a>
  </template>
</template>
