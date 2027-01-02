<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import type { CalloutVariant, DocBlock } from '../../utils/docMarkdown';
import { useI18n } from '../../composables/useLocale';
import { useDocsRouter } from '../../composables/useDocsRouter';
import Icon from '../Icon.vue';
import DocInline from './DocInline.vue';
import DocEcosystemDiagram from './DocEcosystemDiagram.vue';

defineProps<{
  blocks: DocBlock[];
  /** Sans lien d'ancre : les ancres mènent aux pages de la documentation. */
  plainHeadings?: boolean;
}>();

const { t } = useI18n();
const { currentDocSlug, navigateToDoc } = useDocsRouter();

const copiedBlockIdx = ref<number | null>(null);
let copyTimer: ReturnType<typeof setTimeout> | null = null;

async function copyCode(idx: number, code: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(code);
    copiedBlockIdx.value = idx;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copiedBlockIdx.value = null;
    }, 2000);
  } catch {
    /* Clipboard API indisponible : échec silencieux */
  }
}

function selectAnchor(id: string): void {
  navigateToDoc(currentDocSlug.value, id);
  if (typeof window !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
  }
}

const calloutStyles: Record<
  CalloutVariant,
  { wrapper: string; icon: string; iconColor: string; labelKey: string }
> = {
  note: {
    wrapper: 'border-vaix-blue/40 bg-vaix-blue/[0.07]',
    icon: 'ri-information-line',
    iconColor: 'text-vaix-blue',
    labelKey: 'docs.callout.note',
  },
  tip: {
    wrapper: 'border-vaix-cyan/40 bg-vaix-cyan/[0.07]',
    icon: 'ri-lightbulb-line',
    iconColor: 'text-vaix-cyan',
    labelKey: 'docs.callout.tip',
  },
  warning: {
    wrapper: 'border-vaix-orange/40 bg-vaix-orange/[0.08]',
    icon: 'ri-alert-line',
    iconColor: 'text-vaix-orange',
    labelKey: 'docs.callout.warning',
  },
  important: {
    wrapper: 'border-vaix-violet/45 bg-vaix-violet/[0.09]',
    icon: 'ri-sparkling-line',
    iconColor: 'text-vaix-violet',
    labelKey: 'docs.callout.important',
  },
};

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer);
});
</script>

<template>
  <div class="space-y-6 text-[15.5px] leading-7 text-inkText-300">
    <template v-for="(block, idx) in blocks" :key="idx">
      <!-- Titre H2 / H3 avec ancre cliquable -->
      <h2
        v-if="block.type === 'heading' && block.level === 2"
        :id="block.id"
        class="doc-heading group mt-10 flex items-center gap-2 border-b border-white/[0.07] pb-2.5 font-display text-2xl font-bold tracking-tight text-white first:mt-0 sm:text-[26px]"
      >
        <span>{{ block.text }}</span>
        <button
          v-if="!plainHeadings"
          type="button"
          class="rounded-md px-1.5 py-0.5 font-mono text-base text-slate-500 opacity-0 transition-opacity hover:text-vaix-cyan focus:opacity-100 group-hover:opacity-100"
          :aria-label="`#${block.id}`"
          @click="selectAnchor(block.id)"
        >
          #
        </button>
      </h2>

      <h3
        v-else-if="block.type === 'heading' && block.level === 3"
        :id="block.id"
        class="doc-heading group mt-7 flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-slate-100 sm:text-xl"
      >
        <span>{{ block.text }}</span>
        <button
          v-if="!plainHeadings"
          type="button"
          class="rounded-md px-1.5 py-0.5 font-mono text-sm text-slate-500 opacity-0 transition-opacity hover:text-vaix-cyan focus:opacity-100 group-hover:opacity-100"
          :aria-label="`#${block.id}`"
          @click="selectAnchor(block.id)"
        >
          #
        </button>
      </h3>

      <!-- Paragraphe -->
      <p v-else-if="block.type === 'paragraph'" class="text-inkText-300">
        <DocInline :tokens="block.tokens" />
      </p>

      <!-- Callout -->
      <div
        v-else-if="block.type === 'callout'"
        class="rounded-2xl border-l-4 px-4 py-3.5 sm:px-5 sm:py-4"
        :class="calloutStyles[block.variant].wrapper"
      >
        <div class="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
          <Icon :icon="calloutStyles[block.variant].icon" class="text-base" :class="calloutStyles[block.variant].iconColor" />
          <span>{{ block.title || t(calloutStyles[block.variant].labelKey) }}</span>
        </div>
        <p class="text-sm leading-relaxed text-slate-200">
          <DocInline :tokens="block.tokens" />
        </p>
      </div>

      <!-- Bloc de code -->
      <div
        v-else-if="block.type === 'code'"
        class="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-lg"
      >
        <div class="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.03] px-4 py-2">
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-full bg-vaix-cyan/70"></span>
            <span class="font-mono text-xs font-medium text-slate-300">
              {{ block.title || block.lang }}
            </span>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-vaix-cyan/40 hover:text-white"
            @click="copyCode(idx, block.code)"
          >
            <Icon :icon="copiedBlockIdx === idx ? 'ri-check-line' : 'ri-file-copy-line'" class="text-xs" :class="copiedBlockIdx === idx ? 'text-vaix-cyan' : ''" />
            <span>{{ copiedBlockIdx === idx ? t('docs.copied') : t('docs.copy') }}</span>
          </button>
        </div>
        <pre class="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-slate-200"><code>{{ block.code }}</code></pre>
      </div>

      <!-- Liste -->
      <component
        :is="block.ordered ? 'ol' : 'ul'"
        v-else-if="block.type === 'list'"
        class="space-y-2 pl-5"
        :class="block.ordered ? 'list-decimal marker:font-mono marker:text-vaix-cyan' : 'list-disc marker:text-vaix-cyan'"
      >
        <li v-for="(item, itemIdx) in block.items" :key="itemIdx" class="pl-1 text-inkText-300">
          <DocInline :tokens="item.tokens" />
          <ul v-if="item.children.length > 0" class="mt-2 list-[circle] space-y-1.5 pl-5 marker:text-vaix-cyan/70">
            <li v-for="(child, childIdx) in item.children" :key="childIdx" class="pl-1">
              <DocInline :tokens="child" />
            </li>
          </ul>
        </li>
      </component>

      <!-- Tableau -->
      <div
        v-else-if="block.type === 'table'"
        class="overflow-x-auto rounded-2xl border border-white/10 bg-ink-900/60"
      >
        <table class="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-white/10 bg-white/[0.04]">
              <th
                v-for="(header, hIdx) in block.headers"
                :key="hIdx"
                class="px-4 py-3 font-display text-xs font-bold uppercase tracking-wider text-slate-200"
              >
                <DocInline :tokens="header" />
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <tr
              v-for="(row, rIdx) in block.rows"
              :key="rIdx"
              class="transition-colors hover:bg-white/[0.02]"
            >
              <td
                v-for="(cell, cIdx) in row"
                :key="cIdx"
                class="px-4 py-3 align-top text-slate-300"
              >
                <DocInline :tokens="cell" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Diagramme d'architecture -->
      <DocEcosystemDiagram v-else-if="block.type === 'diagram' && block.name === 'ecosystem'" />

      <!-- Séparateur -->
      <hr v-else-if="block.type === 'hr'" class="my-8 border-white/10" />
    </template>
  </div>
</template>
