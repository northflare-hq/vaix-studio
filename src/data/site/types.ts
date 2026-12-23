export interface FeatureGroup {
  icon: string;
  title: string;
  accent: 'ai' | 'x' | 'neutral';
  bullets: string[];
  details: string;
}

export interface KeyMetric {
  value: string;
  label: string;
}

export interface AgentRole {
  icon: string;
  name: string;
  mission: string;
  target: string;
  trace: string;
}

export interface PricingPlan {
  id: 'free' | 'pro' | 'business' | 'enterprise';
  name: string;
  badge?: string;
  target: string;
  positioning: string;
  monthlyPrice: string | null;
  annualPrice: string;
  annualMonthlyEquiv?: string;
  unit: string;
  seatsNote: string;
  devicesNote: string;
  highlight?: boolean;
  accent: 'neutral' | 'ai' | 'violet' | 'x';
  features: string[];
  ctaLabel: string;
  ctaAction: 'download' | 'beta' | 'contact';
  ctaHref?: string;
}

export interface ComparisonRow {
  feature: string;
  free: string;
  pro: string;
  business: string;
  enterprise: string;
}

export interface ComparisonCategory {
  id: string;
  title: string;
  icon: string;
  rows: ComparisonRow[];
}

export interface StackItem {
  icon: string;
  name: string;
  detail: string;
}

export interface TeamFeature {
  icon: string;
  title: string;
  description: string;
}

export interface BetaCta {
  label: string;
  href: string;
  note: string;
}

export interface Integration {
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'soon';
  accent: string;
}

/** Commande affichée dans la maquette dynamique de la palette ⌘K. */
export interface PaletteCommand {
  icon: string;
  label: string;
  hint: string;
  group: string;
}

export interface DownloadItem {
  id: 'mac' | 'win';
  os: string;
  detail: string;
  icon: string;
  href: string;
  label: string;
}

/** Données éditoriales complètes du site pour une langue donnée. */
export interface SiteData {
  featureGroups: FeatureGroup[];
  keyMetrics: KeyMetric[];
  agents: AgentRole[];
  stack: StackItem[];
  providers: string[];
  downloads: DownloadItem[];
  teamFeatures: TeamFeature[];
  betaCta: BetaCta;
  integrations: Integration[];
  paletteCommands: PaletteCommand[];
  pricingPlans: PricingPlan[];
  comparisonCategories: ComparisonCategory[];
}
