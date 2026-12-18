export const CANONICAL_URL = 'https://bastelar.com/us/statemovecue/';
export const CANONICAL_ORIGIN = CANONICAL_URL;
export const PARENT_SITE_URL = 'https://bastelar.com/';
export const PRIVACY_POLICY_URL = 'https://bastelar.com/privacy/';
export const SITEMAP_URL = 'https://bastelar.com/us/statemovecue/sitemap.xml';
export const CONTACT_EMAIL = 'contacto@bastelar.com';
export const SITE_BRAND = 'StateMoveCue';
export const PUBLISHER_NAME = 'Bastelar Digital';

/**
 * Always returns the exact clean canonical URL with https:// and trailing slash,
 * never appending ?lang=, ?page=, or deployment-host values.
 */
export function getCanonicalUrl(): string {
  return CANONICAL_URL;
}

export interface RelatedToolItem {
  id: 'relocatepaycue' | 'raisebonuscue' | 'usstatebenefitcue' | 'amortizacue';
  name: string;
  url: string;
  scope: 'US' | 'Global';
  descriptions: {
    en: string;
    es: string;
    de: string;
  };
}

export const RELATED_TOOLS: RelatedToolItem[] = [
  {
    id: 'relocatepaycue',
    name: 'RelocatePayCue',
    url: 'https://bastelar.com/us/relocatepaycue/',
    scope: 'US',
    descriptions: {
      en: 'Equivalent gross salary comparator across US states adjusted for local taxes and purchasing power.',
      es: 'Comparador de salario bruto equivalente entre estados de EE. UU. ajustado por impuestos locales y poder adquisitivo.',
      de: 'Vergleich für das gleichwertige Bruttogehalt zwischen US-Bundesstaaten unter Berücksichtigung lokaler Steuern.',
    },
  },
  {
    id: 'raisebonuscue',
    name: 'RaiseBonusCue',
    url: 'https://bastelar.com/us/raisebonuscue/',
    scope: 'US',
    descriptions: {
      en: 'Net take-home impact simulator for salary raises, annual bonuses, and pre-tax 401(k) or HSA contributions.',
      es: 'Simulador de impacto neto en nómina para subidas salariales, bonus anuales y aportaciones pre-impuestos 401(k) o HSA.',
      de: 'Simulator für die Nettoauswirkung von Gehaltserhöhungen, Boni sowie 401(k)- und HSA-Beiträgen.',
    },
  },
  {
    id: 'usstatebenefitcue',
    name: 'UsStateBenefitCue',
    url: 'https://bastelar.com/us/usstatebenefitcue/',
    scope: 'US',
    descriptions: {
      en: 'Practical state-level guide to Child Tax Credit, EITC, SNAP, and LIHEAP income thresholds and benefit cliffs.',
      es: 'Guía práctica estatal sobre umbrales de ingresos y saltos en créditos Child Tax Credit, EITC, SNAP y LIHEAP.',
      de: 'Praxisleitfaden zu Einkommensgrenzen bei Child Tax Credit, EITC, SNAP und LIHEAP auf Bundesstaatenebene.',
    },
  },
  {
    id: 'amortizacue',
    name: 'AmortizaCue',
    url: 'https://bastelar.com/g/amortizacue/',
    scope: 'Global',
    descriptions: {
      en: 'Mortgage early-repayment simulator comparing lower monthly payments versus shortening the remaining loan term.',
      es: 'Simulador de amortización anticipada de hipoteca que contrasta bajar cuota frente a reducir plazo.',
      de: 'Sondertilgungs-Simulator für Immobilienkredite: niedrigere Monatsrate versus kürzere Restlaufzeit.',
    },
  },
];
