import type { Locale } from '../../composables/useLocale';
import type { DownloadItem, KeyMetric } from './types';

const RELEASE_VERSION = '0.22.0';
const RELEASE_TAG = `v${RELEASE_VERSION}`;
const RELEASE_BASE_URL = `https://github.com/vAIX-Studio/get-vAIx-Studio/releases/download/${RELEASE_TAG}`;

/** Bandeau de chiffres-clés affiché sous le hero. */
export const keyMetrics: Record<Locale, KeyMetric[]> = {
  fr: [
    { value: '100 %', label: 'Rust natif' },
    { value: '0', label: 'dépendance Python' },
    { value: '3+1', label: 'agents + Cartographe 0-tok' },
    { value: '7+1', label: 'fournisseurs cloud + local' },
    { value: RELEASE_TAG, label: 'dernière release' },
    { value: '⌘K', label: 'palette de commandes' },
  ],
  en: [
    { value: '100 %', label: 'native Rust' },
    { value: '0', label: 'Python dependency' },
    { value: '3+1', label: 'agents + 0-tok Cartographer' },
    { value: '7+1', label: 'cloud providers + local' },
    { value: RELEASE_TAG, label: 'latest release' },
    { value: '⌘K', label: 'command palette' },
  ],
};

export const downloads: Record<Locale, DownloadItem[]> = {
  fr: [
    {
      id: 'mac',
      os: 'macOS',
      detail: 'Universal (Apple Silicon & Intel) — .dmg',
      icon: 'ri-apple-fill',
      href: `${RELEASE_BASE_URL}/vAIx.STUDIO_${RELEASE_VERSION}_universal.dmg`,
      label: 'Télécharger pour macOS',
    },
    {
      id: 'win',
      os: 'Windows',
      detail: 'x64 — .exe / .msi',
      icon: 'ri-windows-fill',
      href: `${RELEASE_BASE_URL}/vAIx.STUDIO_${RELEASE_VERSION}_x64-setup.exe`,
      label: 'Télécharger pour Windows',
    },
  ],
  en: [
    {
      id: 'mac',
      os: 'macOS',
      detail: 'Universal (Apple Silicon & Intel) — .dmg',
      icon: 'ri-apple-fill',
      href: `${RELEASE_BASE_URL}/vAIx.STUDIO_${RELEASE_VERSION}_universal.dmg`,
      label: 'Download for macOS',
    },
    {
      id: 'win',
      os: 'Windows',
      detail: 'x64 — .exe / .msi',
      icon: 'ri-windows-fill',
      href: `${RELEASE_BASE_URL}/vAIx.STUDIO_${RELEASE_VERSION}_x64-setup.exe`,
      label: 'Download for Windows',
    },
  ],
};
