import { computed, ref } from 'vue';

export type DetectedOs = 'mac' | 'win' | 'other';

interface NavigatorUAData {
  platform?: string;
}

interface NavigatorWithUAData extends Navigator {
  userAgentData?: NavigatorUAData;
}

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name?: string;
  assets?: GitHubAsset[];
}

const LATEST_API_URL = 'https://api.github.com/repos/vAIX-Studio/get-vAIx-Studio/releases/latest';
const RELEASES_PAGE_URL = 'https://github.com/vAIX-Studio/get-vAIx-Studio/releases/latest';

const FALLBACK_VERSION = 'v0.22.0';
const FALLBACK_MAC_URL =
  'https://github.com/vAIX-Studio/get-vAIx-Studio/releases/download/v0.22.0/vAIx.STUDIO_0.22.0_universal.dmg';
const FALLBACK_WIN_URL =
  'https://github.com/vAIX-Studio/get-vAIx-Studio/releases/download/v0.22.0/vAIx.STUDIO_0.22.0_x64-setup.exe';
const FALLBACK_WIN_MSI_URL =
  'https://github.com/vAIX-Studio/get-vAIx-Studio/releases/download/v0.22.0/vAIx.STUDIO_0.22.0_x64_en-US.msi';

/** Détecte le système d'exploitation du visiteur (macOS, Windows ou autre). */
function detectOs(): DetectedOs {
  if (typeof navigator === 'undefined') return 'other';
  const nav = navigator as NavigatorWithUAData;
  const platform = (nav.userAgentData?.platform || nav.platform || '').toLowerCase();
  const ua = (nav.userAgent || '').toLowerCase();
  if (platform.includes('mac') || ua.includes('mac os') || ua.includes('macintosh')) {
    return 'mac';
  }
  if (platform.includes('win') || ua.includes('windows')) {
    return 'win';
  }
  return 'other';
}

const version = ref<string>(FALLBACK_VERSION);
const detectedOs = ref<DetectedOs>(detectOs());
const macUrl = ref<string>(FALLBACK_MAC_URL);
const winUrl = ref<string>(FALLBACK_WIN_URL);
const winMsiUrl = ref<string>(FALLBACK_WIN_MSI_URL);
let fetchStarted = false;

/** Récupère les URLs directes des binaires de la dernière release GitHub (une seule fois). */
async function loadLatestRelease(): Promise<void> {
  if (fetchStarted || typeof fetch === 'undefined') return;
  fetchStarted = true;
  try {
    const res = await fetch(LATEST_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return;
    const data = (await res.json()) as GitHubRelease;
    if (data.tag_name) version.value = data.tag_name;
    const assets = data.assets ?? [];

    const dmg =
      assets.find((a) => a.name.endsWith('universal.dmg')) ??
      assets.find((a) => a.name.endsWith('.dmg'));
    if (dmg?.browser_download_url) macUrl.value = dmg.browser_download_url;

    const exe =
      assets.find((a) => a.name.endsWith('-setup.exe')) ??
      assets.find((a) => a.name.endsWith('.exe') && !a.name.endsWith('.sig'));
    if (exe?.browser_download_url) winUrl.value = exe.browser_download_url;

    const msi = assets.find((a) => a.name.endsWith('.msi') && !a.name.endsWith('.sig'));
    if (msi?.browser_download_url) winMsiUrl.value = msi.browser_download_url;
  } catch {
    /* Hors-ligne ou rate-limit GitHub : conserve les URLs de fallback v0.22.0. */
  }
}

const primaryDownloadUrl = computed(() => {
  if (detectedOs.value === 'mac') return macUrl.value;
  if (detectedOs.value === 'win') return winUrl.value;
  return '#telecharger';
});

const isDirectDownload = computed(() => detectedOs.value !== 'other');

/**
 * Composable exposant la dernière version publiée, l'OS détecté et les URLs
 * de téléchargement direct (.dmg / -setup.exe / .msi).
 */
export function useLatestRelease() {
  void loadLatestRelease();
  return {
    version,
    detectedOs,
    macUrl,
    winUrl,
    winMsiUrl,
    releasesPageUrl: RELEASES_PAGE_URL,
    primaryDownloadUrl,
    isDirectDownload,
  };
}
