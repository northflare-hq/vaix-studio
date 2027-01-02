import { computed, onMounted, ref } from 'vue';
import { homeHref } from './useRoute';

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

const LATEST_API_URL = 'https://api.github.com/repos/northflare-hq/vaix-studio/releases/latest';
const RELEASES_PAGE_URL = 'https://github.com/northflare-hq/vaix-studio/releases/latest';

const FALLBACK_VERSION = 'v0.26.0';
const FALLBACK_MAC_URL =
  'https://github.com/northflare-hq/vaix-studio/releases/download/v0.26.0/vAIx.STUDIO_0.26.0_universal.dmg';
const FALLBACK_WIN_URL =
  'https://github.com/northflare-hq/vaix-studio/releases/download/v0.26.0/vAIx.STUDIO_0.26.0_x64-setup.exe';
const FALLBACK_WIN_MSI_URL =
  'https://github.com/northflare-hq/vaix-studio/releases/download/v0.26.0/vAIx.STUDIO_0.26.0_x64_en-US.msi';

/** Détecte le système d'exploitation du visiteur (macOS, Windows ou autre). */
function detectOs(): DetectedOs {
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
const detectedOs = ref<DetectedOs>('other');
const macUrl = ref<string>(FALLBACK_MAC_URL);
const winUrl = ref<string>(FALLBACK_WIN_URL);
const winMsiUrl = ref<string>(FALLBACK_WIN_MSI_URL);
let fetchStarted = false;

/** Récupère les URLs directes des binaires de la dernière release GitHub (une seule fois). */
async function loadLatestRelease(): Promise<void> {
  if (fetchStarted) return;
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
    /* Hors-ligne ou rate-limit GitHub : conserve les URLs de fallback v0.26.0. */
  }
}

const primaryDownloadUrl = computed(() => {
  if (detectedOs.value === 'mac') return macUrl.value;
  if (detectedOs.value === 'win') return winUrl.value;
  return homeHref('#telecharger');
});

const isDirectDownload = computed(() => detectedOs.value !== 'other');

/**
 * Composable exposant la dernière version publiée, l'OS détecté et les URLs
 * de téléchargement direct (.dmg / -setup.exe / .msi).
 */
export function useLatestRelease() {
  // Après le montage : le HTML publié est le même pour tous les systèmes.
  onMounted(() => {
    detectedOs.value = detectOs();
    void loadLatestRelease();
  });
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
