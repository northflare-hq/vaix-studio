import type { Locale } from '../../composables/useLocale';
import { agents, providers, stack } from './engine';
import { featureGroups, paletteCommands } from './features';
import { integrations } from './integrations';
import { comparisonCategories, pricingPlans } from './pricing';
import { downloads, keyMetrics } from './release';
import { betaCta, teamFeatures } from './teams';
import type { SiteData } from './types';

export type {
  AgentRole,
  BetaCta,
  ComparisonCategory,
  ComparisonRow,
  DownloadItem,
  FeatureGroup,
  Integration,
  KeyMetric,
  PaletteCommand,
  PricingPlan,
  SiteData,
  StackItem,
  TeamFeature,
} from './types';

function buildSiteData(locale: Locale): SiteData {
  return {
    featureGroups: featureGroups[locale],
    keyMetrics: keyMetrics[locale],
    agents: agents[locale],
    stack: stack[locale],
    providers: providers[locale],
    downloads: downloads[locale],
    teamFeatures: teamFeatures[locale],
    betaCta: betaCta[locale],
    integrations: integrations[locale],
    paletteCommands: paletteCommands[locale],
    pricingPlans: pricingPlans[locale],
    comparisonCategories: comparisonCategories[locale],
  };
}

/** Données du site indexées par langue (FR par défaut, EN complet). */
export const siteData: Record<Locale, SiteData> = {
  fr: buildSiteData('fr'),
  en: buildSiteData('en'),
};
