<script setup lang="ts">
import { useId } from 'vue';

withDefaults(
  defineProps<{
    size?: 'sm' | 'md';
    prefix?: string;
  }>(),
  {
    size: 'sm',
    prefix: 'by',
  },
);

const gradId = `nf-spark-${useId()}`;
</script>

<template>
  <span
    class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0F172A]/85 backdrop-blur-sm"
    :class="size === 'md' ? 'px-3.5 py-1.5' : 'px-3 py-1'"
  >
    <span
      class="font-semibold uppercase tracking-[0.16em] text-slate-400"
      :class="size === 'md' ? 'text-[10px]' : 'text-[9px]'"
    >
      {{ prefix }}
    </span>

    <!-- Monogramme N-Étincelle officiel Northflare -->
    <svg
      viewBox="80 72 380 370"
      aria-hidden="true"
      class="shrink-0"
      :class="size === 'md' ? 'h-5 w-5' : 'h-4 w-4'"
    >
      <defs>
        <linearGradient :id="gradId" gradientUnits="userSpaceOnUse" x1="115" y1="412" x2="443" y2="85">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="16%" stop-color="#3DDC97" />
          <stop offset="32%" stop-color="#2CC8C8" />
          <stop offset="50%" stop-color="#8E5AE8" />
          <stop offset="68%" stop-color="#FF2D95" />
          <stop offset="84%" stop-color="#FF5E62" />
          <stop offset="100%" stop-color="#FF9A3C" />
        </linearGradient>
      </defs>
      <!-- Aile gauche du N -->
      <path fill="#FFFFFF" d="M 104 104 L 232 232 L 197 261 L 152 216 L 152 326 L 104 424 Z" />
      <!-- Aile droite du N -->
      <path fill="#FFFFFF" d="M 384 178 L 384 424 L 261 301 L 292 268 L 336 312 L 336 226 Z" />
      <!-- Étincelle diagonale -->
      <path :fill="`url(#${gradId})`" d="M 104 424 L 152 326 L 443 85 Z" />
    </svg>

    <span
      class="font-bold uppercase tracking-[0.18em] text-white"
      :class="size === 'md' ? 'text-xs' : 'text-[11px]'"
    >
      NORTHFLARE
    </span>
  </span>
</template>
