export const CANONICAL_ORIGIN = 'https://statemovecue.bastelar.com';

export type StateCode =
  | 'CA'
  | 'NY'
  | 'TX'
  | 'FL'
  | 'WA'
  | 'NV'
  | 'TN'
  | 'IL'
  | 'NJ'
  | 'MA'
  | 'CO'
  | 'NC'
  | 'PA'
  | 'AZ'
  | 'GA';

export type FilingStatus = 'single' | 'married_joint' | 'head_of_household';
export type PropertyTaxMode = 'percent' | 'direct';

export interface TaxBracket {
  upTo: number;
  rate: number;
}

export interface StateTaxProfile {
  code: StateCode;
  name: string;
  taxType: 'none' | 'flat' | 'progressive';
  topMarginalRate: number;
  typicalPropertyTaxPct: number;
  standardDeduction: Record<FilingStatus, number>;
  brackets: Record<FilingStatus, TaxBracket[]>;
  sdiRate?: number;
  sdiCap?: number;
  millionaireSurtaxThreshold?: number;
  millionaireSurtaxRate?: number;
  deducts401k?: boolean;
}

export interface StateHousingInput {
  monthlyRentOrMortgage: number;
  propertyTaxMode: PropertyTaxMode;
  homeValue: number;
  propertyTaxAnnualPct: number;
  monthlyPropertyTaxDirect: number;
}

export interface RelocationScenario {
  originState: StateCode;
  destinationState: StateCode;
  annualGrossSalary: number;
  useCustomDestSalary: boolean;
  destinationGrossSalary: number;
  filingStatus: FilingStatus;
  preTax401k: number;
  preTaxHsaFsa: number;
  preTaxMedical: number;
  housingEnabled: boolean;
  housingA: StateHousingInput;
  housingB: StateHousingInput;
  notes: string;
}

export interface PaycheckBreakdown {
  stateCode: StateCode;
  annualGross: number;
  preTax401k: number;
  preTaxHsaFsa: number;
  preTaxMedical: number;
  totalPreTax: number;
  federalIncomeTax: number;
  stateIncomeTax: number;
  socialSecurityTax: number;
  medicareTax: number;
  totalFicaTax: number;
  totalTaxes: number;
  effectiveFederalRate: number;
  effectiveStateRate: number;
  effectiveTotalTaxRate: number;
  annualTakeHome: number;
  monthlyTakeHome: number;
  monthlyRentOrMortgage: number;
  monthlyPropertyTax: number;
  annualPropertyTax: number;
  monthlyHousingTotal: number;
  annualHousingTotal: number;
  annualNetAfterHousing: number;
  monthlyNetAfterHousing: number;
}

export interface BreakEvenCurvePoint {
  grossSalary: number;
  stateBAnnualTakeHome: number;
  stateBAnnualNetAfterHousing: number;
}

export interface RelocationComparison {
  stateA: PaycheckBreakdown;
  stateB: PaycheckBreakdown;
  annualTakeHomeDelta: number;
  monthlyTakeHomeDelta: number;
  annualStateTaxDelta: number;
  annualTotalTaxDelta: number;
  monthlyHousingDelta: number;
  annualHousingDelta: number;
  annualNetAfterHousingDelta: number;
  monthlyNetAfterHousingDelta: number;
  breakEvenPaycheckGross: number;
  breakEvenPaycheckDelta: number;
  breakEvenPostHousingGross: number;
  breakEvenPostHousingDelta: number;
  curvePoints: BreakEvenCurvePoint[];
}

export interface RelocationPreset {
  id: string;
  labelKey: 'presetCaTx' | 'presetNyFl' | 'presetCaWa' | 'presetHighCaTx';
  scenario: RelocationScenario;
}

const INF = Number.POSITIVE_INFINITY;

// 2025/2026 Federal standard deductions & progressive brackets
const FEDERAL_STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 15000,
  married_joint: 30000,
  head_of_household: 22500,
};

const FEDERAL_BRACKETS: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { upTo: 11925, rate: 0.10 },
    { upTo: 48475, rate: 0.12 },
    { upTo: 103350, rate: 0.22 },
    { upTo: 197300, rate: 0.24 },
    { upTo: 250525, rate: 0.32 },
    { upTo: 626350, rate: 0.35 },
    { upTo: INF, rate: 0.37 },
  ],
  married_joint: [
    { upTo: 23850, rate: 0.10 },
    { upTo: 96950, rate: 0.12 },
    { upTo: 206700, rate: 0.22 },
    { upTo: 394600, rate: 0.24 },
    { upTo: 501050, rate: 0.32 },
    { upTo: 751600, rate: 0.35 },
    { upTo: INF, rate: 0.37 },
  ],
  head_of_household: [
    { upTo: 17000, rate: 0.10 },
    { upTo: 64850, rate: 0.12 },
    { upTo: 103350, rate: 0.22 },
    { upTo: 197300, rate: 0.24 },
    { upTo: 250500, rate: 0.32 },
    { upTo: 626350, rate: 0.35 },
    { upTo: INF, rate: 0.37 },
  ],
};

const SOCIAL_SECURITY_RATE = 0.062;
const SOCIAL_SECURITY_WAGE_BASE = 176100;
const MEDICARE_BASE_RATE = 0.0145;
const MEDICARE_ADDL_RATE = 0.009;

function scaleBrackets(singleBrackets: TaxBracket[], factor: number): TaxBracket[] {
  return singleBrackets.map((b) => ({
    upTo: Number.isFinite(b.upTo) ? Math.round(b.upTo * factor) : INF,
    rate: b.rate,
  }));
}

const CA_SINGLE_BRACKETS: TaxBracket[] = [
  { upTo: 10756, rate: 0.01 },
  { upTo: 25499, rate: 0.02 },
  { upTo: 40245, rate: 0.04 },
  { upTo: 55866, rate: 0.06 },
  { upTo: 70606, rate: 0.08 },
  { upTo: 360659, rate: 0.093 },
  { upTo: 432787, rate: 0.103 },
  { upTo: 721314, rate: 0.113 },
  { upTo: INF, rate: 0.123 },
];

const NY_SINGLE_BRACKETS: TaxBracket[] = [
  { upTo: 8500, rate: 0.04 },
  { upTo: 11700, rate: 0.045 },
  { upTo: 13900, rate: 0.0525 },
  { upTo: 80650, rate: 0.055 },
  { upTo: 215400, rate: 0.06 },
  { upTo: 1077550, rate: 0.0685 },
  { upTo: 5000000, rate: 0.0965 },
  { upTo: 25000000, rate: 0.103 },
  { upTo: INF, rate: 0.109 },
];

const NY_MARRIED_BRACKETS: TaxBracket[] = [
  { upTo: 17150, rate: 0.04 },
  { upTo: 23600, rate: 0.045 },
  { upTo: 27900, rate: 0.0525 },
  { upTo: 161550, rate: 0.055 },
  { upTo: 323200, rate: 0.06 },
  { upTo: 2155350, rate: 0.0685 },
  { upTo: 5000000, rate: 0.0965 },
  { upTo: 25000000, rate: 0.103 },
  { upTo: INF, rate: 0.109 },
];

const NJ_SINGLE_BRACKETS: TaxBracket[] = [
  { upTo: 20000, rate: 0.014 },
  { upTo: 35000, rate: 0.0175 },
  { upTo: 40000, rate: 0.035 },
  { upTo: 75000, rate: 0.05525 },
  { upTo: 500000, rate: 0.0637 },
  { upTo: 1000000, rate: 0.0897 },
  { upTo: INF, rate: 0.1075 },
];

const NJ_MARRIED_BRACKETS: TaxBracket[] = [
  { upTo: 20000, rate: 0.014 },
  { upTo: 50000, rate: 0.0175 },
  { upTo: 70000, rate: 0.0245 },
  { upTo: 80000, rate: 0.035 },
  { upTo: 150000, rate: 0.05525 },
  { upTo: 500000, rate: 0.0637 },
  { upTo: 1000000, rate: 0.0897 },
  { upTo: INF, rate: 0.1075 },
];

function flatBrackets(rate: number): Record<FilingStatus, TaxBracket[]> {
  const b = [{ upTo: INF, rate }];
  return { single: b, married_joint: b, head_of_household: b };
}

const ZERO_DEDUCTIONS: Record<FilingStatus, number> = {
  single: 0,
  married_joint: 0,
  head_of_household: 0,
};

export const STATE_LIST: StateCode[] = [
  'CA',
  'NY',
  'TX',
  'FL',
  'WA',
  'NV',
  'TN',
  'IL',
  'NJ',
  'MA',
  'CO',
  'NC',
  'PA',
  'AZ',
  'GA',
];

export const STATE_PROFILES: Record<StateCode, StateTaxProfile> = {
  CA: {
    code: 'CA',
    name: 'California',
    taxType: 'progressive',
    topMarginalRate: 0.133,
    typicalPropertyTaxPct: 0.75,
    standardDeduction: { single: 5540, married_joint: 11080, head_of_household: 11080 },
    brackets: {
      single: CA_SINGLE_BRACKETS,
      married_joint: scaleBrackets(CA_SINGLE_BRACKETS, 2),
      head_of_household: scaleBrackets(CA_SINGLE_BRACKETS, 1.5),
    },
    sdiRate: 0.012,
    millionaireSurtaxThreshold: 1000000,
    millionaireSurtaxRate: 0.01,
    deducts401k: true,
  },
  NY: {
    code: 'NY',
    name: 'New York',
    taxType: 'progressive',
    topMarginalRate: 0.109,
    typicalPropertyTaxPct: 1.72,
    standardDeduction: { single: 8000, married_joint: 16050, head_of_household: 11200 },
    brackets: {
      single: NY_SINGLE_BRACKETS,
      married_joint: NY_MARRIED_BRACKETS,
      head_of_household: scaleBrackets(NY_SINGLE_BRACKETS, 1.4),
    },
    deducts401k: true,
  },
  TX: {
    code: 'TX',
    name: 'Texas',
    taxType: 'none',
    topMarginalRate: 0,
    typicalPropertyTaxPct: 1.68,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0),
    deducts401k: true,
  },
  FL: {
    code: 'FL',
    name: 'Florida',
    taxType: 'none',
    topMarginalRate: 0,
    typicalPropertyTaxPct: 0.82,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0),
    deducts401k: true,
  },
  WA: {
    code: 'WA',
    name: 'Washington',
    taxType: 'none',
    topMarginalRate: 0,
    typicalPropertyTaxPct: 0.84,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0),
    deducts401k: true,
  },
  NV: {
    code: 'NV',
    name: 'Nevada',
    taxType: 'none',
    topMarginalRate: 0,
    typicalPropertyTaxPct: 0.5,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0),
    deducts401k: true,
  },
  TN: {
    code: 'TN',
    name: 'Tennessee',
    taxType: 'none',
    topMarginalRate: 0,
    typicalPropertyTaxPct: 0.56,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0),
    deducts401k: true,
  },
  IL: {
    code: 'IL',
    name: 'Illinois',
    taxType: 'flat',
    topMarginalRate: 0.0495,
    typicalPropertyTaxPct: 2.08,
    standardDeduction: { single: 2775, married_joint: 5550, head_of_household: 2775 },
    brackets: flatBrackets(0.0495),
    deducts401k: true,
  },
  NJ: {
    code: 'NJ',
    name: 'New Jersey',
    taxType: 'progressive',
    topMarginalRate: 0.1075,
    typicalPropertyTaxPct: 2.23,
    standardDeduction: { single: 1000, married_joint: 2000, head_of_household: 1000 },
    brackets: {
      single: NJ_SINGLE_BRACKETS,
      married_joint: NJ_MARRIED_BRACKETS,
      head_of_household: NJ_MARRIED_BRACKETS,
    },
    deducts401k: true,
  },
  MA: {
    code: 'MA',
    name: 'Massachusetts',
    taxType: 'flat',
    topMarginalRate: 0.05,
    typicalPropertyTaxPct: 1.12,
    standardDeduction: { single: 4400, married_joint: 8800, head_of_household: 6800 },
    brackets: flatBrackets(0.05),
    millionaireSurtaxThreshold: 1053750,
    millionaireSurtaxRate: 0.04,
    deducts401k: true,
  },
  CO: {
    code: 'CO',
    name: 'Colorado',
    taxType: 'flat',
    topMarginalRate: 0.044,
    typicalPropertyTaxPct: 0.49,
    standardDeduction: FEDERAL_STANDARD_DEDUCTION,
    brackets: flatBrackets(0.044),
    deducts401k: true,
  },
  NC: {
    code: 'NC',
    name: 'North Carolina',
    taxType: 'flat',
    topMarginalRate: 0.0425,
    typicalPropertyTaxPct: 0.7,
    standardDeduction: { single: 12750, married_joint: 25500, head_of_household: 19125 },
    brackets: flatBrackets(0.0425),
    deducts401k: true,
  },
  PA: {
    code: 'PA',
    name: 'Pennsylvania',
    taxType: 'flat',
    topMarginalRate: 0.0307,
    typicalPropertyTaxPct: 1.35,
    standardDeduction: ZERO_DEDUCTIONS,
    brackets: flatBrackets(0.0307),
    deducts401k: false, // PA taxes 401(k) employee deferrals
  },
  AZ: {
    code: 'AZ',
    name: 'Arizona',
    taxType: 'flat',
    topMarginalRate: 0.025,
    typicalPropertyTaxPct: 0.51,
    standardDeduction: FEDERAL_STANDARD_DEDUCTION,
    brackets: flatBrackets(0.025),
    deducts401k: true,
  },
  GA: {
    code: 'GA',
    name: 'Georgia',
    taxType: 'flat',
    topMarginalRate: 0.0539,
    typicalPropertyTaxPct: 0.81,
    standardDeduction: { single: 12000, married_joint: 24000, head_of_household: 12000 },
    brackets: flatBrackets(0.0539),
    deducts401k: true,
  },
};

function computeProgressiveTax(taxableIncome: number, brackets: TaxBracket[]): number {
  if (taxableIncome <= 0) return 0;
  let tax = 0;
  let prevCap = 0;
  for (const bracket of brackets) {
    if (taxableIncome <= prevCap) break;
    const slice = Math.min(taxableIncome, bracket.upTo) - prevCap;
    if (slice > 0) {
      tax += slice * bracket.rate;
    }
    prevCap = bracket.upTo;
  }
  return tax;
}

export function computeMonthlyPropertyTax(housing: StateHousingInput): number {
  if (housing.propertyTaxMode === 'direct') {
    return Math.max(0, housing.monthlyPropertyTaxDirect);
  }
  const homeVal = Math.max(0, housing.homeValue);
  const pct = Math.max(0, housing.propertyTaxAnnualPct);
  return (homeVal * (pct / 100)) / 12;
}

export function calculateStatePaycheck(
  stateCode: StateCode,
  annualGrossInput: number,
  filingStatus: FilingStatus,
  preTax401kInput: number,
  preTaxHsaFsaInput: number,
  preTaxMedicalInput: number,
  housingEnabled: boolean,
  housingInput: StateHousingInput
): PaycheckBreakdown {
  const annualGross = Math.max(0, annualGrossInput);
  const preTaxMedical = Math.min(annualGross, Math.max(0, preTaxMedicalInput));
  const remainingAfterMed = Math.max(0, annualGross - preTaxMedical);
  const preTaxHsaFsa = Math.min(remainingAfterMed, Math.max(0, preTaxHsaFsaInput));
  const remainingAfterHsa = Math.max(0, remainingAfterMed - preTaxHsaFsa);
  const preTax401k = Math.min(remainingAfterHsa, Math.max(0, preTax401kInput));
  const totalPreTax = preTax401k + preTaxHsaFsa + preTaxMedical;

  // Federal income tax
  const fedTaxable = Math.max(
    0,
    annualGross - totalPreTax - FEDERAL_STANDARD_DEDUCTION[filingStatus]
  );
  const federalIncomeTax = computeProgressiveTax(fedTaxable, FEDERAL_BRACKETS[filingStatus]);

  // FICA (401k is subject to FICA; Section 125 HSA/FSA & Medical premiums reduce FICA wages)
  const ficaWages = Math.max(0, annualGross - preTaxHsaFsa - preTaxMedical);
  const socialSecurityTax = Math.min(ficaWages, SOCIAL_SECURITY_WAGE_BASE) * SOCIAL_SECURITY_RATE;
  const addlMedicareThreshold = filingStatus === 'married_joint' ? 250000 : 200000;
  const medicareTax =
    ficaWages * MEDICARE_BASE_RATE +
    Math.max(0, ficaWages - addlMedicareThreshold) * MEDICARE_ADDL_RATE;
  const totalFicaTax = socialSecurityTax + medicareTax;

  // State income tax
  const profile = STATE_PROFILES[stateCode];
  let stateIncomeTax = 0;
  if (profile.taxType !== 'none') {
    const statePreTax =
      (profile.deducts401k !== false ? preTax401k : 0) + preTaxHsaFsa + preTaxMedical;
    const stateTaxable = Math.max(
      0,
      annualGross - statePreTax - profile.standardDeduction[filingStatus]
    );
    stateIncomeTax = computeProgressiveTax(stateTaxable, profile.brackets[filingStatus]);
    if (
      profile.millionaireSurtaxThreshold !== undefined &&
      profile.millionaireSurtaxRate !== undefined &&
      stateTaxable > profile.millionaireSurtaxThreshold
    ) {
      stateIncomeTax +=
        (stateTaxable - profile.millionaireSurtaxThreshold) * profile.millionaireSurtaxRate;
    }
  }
  if (profile.sdiRate) {
    const sdiWages = profile.sdiCap ? Math.min(annualGross, profile.sdiCap) : annualGross;
    stateIncomeTax += sdiWages * profile.sdiRate;
  }

  const totalTaxes = federalIncomeTax + stateIncomeTax + totalFicaTax;
  const annualTakeHome = Math.max(0, annualGross - totalPreTax - totalTaxes);
  const monthlyTakeHome = annualTakeHome / 12;

  const monthlyRentOrMortgage = housingEnabled
    ? Math.max(0, housingInput.monthlyRentOrMortgage)
    : 0;
  const monthlyPropertyTax = housingEnabled ? computeMonthlyPropertyTax(housingInput) : 0;
  const annualPropertyTax = monthlyPropertyTax * 12;
  const monthlyHousingTotal = monthlyRentOrMortgage + monthlyPropertyTax;
  const annualHousingTotal = monthlyHousingTotal * 12;
  const annualNetAfterHousing = annualTakeHome - annualHousingTotal;
  const monthlyNetAfterHousing = annualNetAfterHousing / 12;

  return {
    stateCode,
    annualGross,
    preTax401k,
    preTaxHsaFsa,
    preTaxMedical,
    totalPreTax,
    federalIncomeTax,
    stateIncomeTax,
    socialSecurityTax,
    medicareTax,
    totalFicaTax,
    totalTaxes,
    effectiveFederalRate: annualGross > 0 ? federalIncomeTax / annualGross : 0,
    effectiveStateRate: annualGross > 0 ? stateIncomeTax / annualGross : 0,
    effectiveTotalTaxRate: annualGross > 0 ? totalTaxes / annualGross : 0,
    annualTakeHome,
    monthlyTakeHome,
    monthlyRentOrMortgage,
    monthlyPropertyTax,
    annualPropertyTax,
    monthlyHousingTotal,
    annualHousingTotal,
    annualNetAfterHousing,
    monthlyNetAfterHousing,
  };
}

export function solveBreakEvenGrossSalary(
  targetAnnualNet: number,
  stateCode: StateCode,
  filingStatus: FilingStatus,
  preTax401k: number,
  preTaxHsaFsa: number,
  preTaxMedical: number,
  housingEnabled: boolean,
  housingInput: StateHousingInput,
  matchPostHousing: boolean
): number {
  let low = 0;
  let high = Math.max(2000000, targetAnnualNet * 4 + 500000);

  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const res = calculateStatePaycheck(
      stateCode,
      mid,
      filingStatus,
      preTax401k,
      preTaxHsaFsa,
      preTaxMedical,
      housingEnabled,
      housingInput
    );
    const val = matchPostHousing ? res.annualNetAfterHousing : res.annualTakeHome;
    if (val < targetAnnualNet) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return Math.round((low + high) / 2);
}

export function compareRelocation(scenario: RelocationScenario): RelocationComparison {
  const grossA = Math.max(0, scenario.annualGrossSalary);
  const grossB = scenario.useCustomDestSalary
    ? Math.max(0, scenario.destinationGrossSalary)
    : grossA;

  const stateA = calculateStatePaycheck(
    scenario.originState,
    grossA,
    scenario.filingStatus,
    scenario.preTax401k,
    scenario.preTaxHsaFsa,
    scenario.preTaxMedical,
    scenario.housingEnabled,
    scenario.housingA
  );

  const stateB = calculateStatePaycheck(
    scenario.destinationState,
    grossB,
    scenario.filingStatus,
    scenario.preTax401k,
    scenario.preTaxHsaFsa,
    scenario.preTaxMedical,
    scenario.housingEnabled,
    scenario.housingB
  );

  const breakEvenPaycheckGross = solveBreakEvenGrossSalary(
    stateA.annualTakeHome,
    scenario.destinationState,
    scenario.filingStatus,
    scenario.preTax401k,
    scenario.preTaxHsaFsa,
    scenario.preTaxMedical,
    false,
    scenario.housingB,
    false
  );

  const breakEvenPostHousingGross = scenario.housingEnabled
    ? solveBreakEvenGrossSalary(
        stateA.annualNetAfterHousing,
        scenario.destinationState,
        scenario.filingStatus,
        scenario.preTax401k,
        scenario.preTaxHsaFsa,
        scenario.preTaxMedical,
        true,
        scenario.housingB,
        true
      )
    : breakEvenPaycheckGross;

  // Build deterministic break-even curve points across salary range
  const anchorMin = Math.min(grossA, grossB, breakEvenPaycheckGross, breakEvenPostHousingGross);
  const anchorMax = Math.max(grossA, grossB, breakEvenPaycheckGross, breakEvenPostHousingGross, 80000);
  const curveMin = Math.max(30000, Math.floor((anchorMin * 0.6) / 10000) * 10000);
  const curveMax = Math.ceil((anchorMax * 1.32) / 10000) * 10000;
  const steps = 16;
  const curvePoints: BreakEvenCurvePoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const g = Math.round(curveMin + ((curveMax - curveMin) * i) / steps);
    const calc = calculateStatePaycheck(
      scenario.destinationState,
      g,
      scenario.filingStatus,
      scenario.preTax401k,
      scenario.preTaxHsaFsa,
      scenario.preTaxMedical,
      scenario.housingEnabled,
      scenario.housingB
    );
    curvePoints.push({
      grossSalary: g,
      stateBAnnualTakeHome: calc.annualTakeHome,
      stateBAnnualNetAfterHousing: calc.annualNetAfterHousing,
    });
  }

  return {
    stateA,
    stateB,
    annualTakeHomeDelta: stateB.annualTakeHome - stateA.annualTakeHome,
    monthlyTakeHomeDelta: stateB.monthlyTakeHome - stateA.monthlyTakeHome,
    annualStateTaxDelta: stateB.stateIncomeTax - stateA.stateIncomeTax,
    annualTotalTaxDelta: stateB.totalTaxes - stateA.totalTaxes,
    monthlyHousingDelta: stateB.monthlyHousingTotal - stateA.monthlyHousingTotal,
    annualHousingDelta: stateB.annualHousingTotal - stateA.annualHousingTotal,
    annualNetAfterHousingDelta: stateB.annualNetAfterHousing - stateA.annualNetAfterHousing,
    monthlyNetAfterHousingDelta: stateB.monthlyNetAfterHousing - stateA.monthlyNetAfterHousing,
    breakEvenPaycheckGross,
    breakEvenPaycheckDelta: breakEvenPaycheckGross - grossA,
    breakEvenPostHousingGross,
    breakEvenPostHousingDelta: breakEvenPostHousingGross - grossA,
    curvePoints,
  };
}

export const RELOCATION_PRESETS: RelocationPreset[] = [
  {
    id: 'ca-tx-140',
    labelKey: 'presetCaTx',
    scenario: {
      originState: 'CA',
      destinationState: 'TX',
      annualGrossSalary: 140000,
      useCustomDestSalary: false,
      destinationGrossSalary: 140000,
      filingStatus: 'single',
      preTax401k: 12000,
      preTaxHsaFsa: 3000,
      preTaxMedical: 2400,
      housingEnabled: true,
      housingA: {
        monthlyRentOrMortgage: 3200,
        propertyTaxMode: 'direct',
        homeValue: 850000,
        propertyTaxAnnualPct: 0.75,
        monthlyPropertyTaxDirect: 0,
      },
      housingB: {
        monthlyRentOrMortgage: 2350,
        propertyTaxMode: 'percent',
        homeValue: 520000,
        propertyTaxAnnualPct: 1.68,
        monthlyPropertyTaxDirect: 728,
      },
      notes: '',
    },
  },
  {
    id: 'ny-fl-165',
    labelKey: 'presetNyFl',
    scenario: {
      originState: 'NY',
      destinationState: 'FL',
      annualGrossSalary: 165000,
      useCustomDestSalary: false,
      destinationGrossSalary: 165000,
      filingStatus: 'married_joint',
      preTax401k: 18000,
      preTaxHsaFsa: 4500,
      preTaxMedical: 4200,
      housingEnabled: true,
      housingA: {
        monthlyRentOrMortgage: 4100,
        propertyTaxMode: 'direct',
        homeValue: 780000,
        propertyTaxAnnualPct: 1.72,
        monthlyPropertyTaxDirect: 0,
      },
      housingB: {
        monthlyRentOrMortgage: 2950,
        propertyTaxMode: 'percent',
        homeValue: 560000,
        propertyTaxAnnualPct: 0.82,
        monthlyPropertyTaxDirect: 383,
      },
      notes: '',
    },
  },
  {
    id: 'ca-wa-180',
    labelKey: 'presetCaWa',
    scenario: {
      originState: 'CA',
      destinationState: 'WA',
      annualGrossSalary: 180000,
      useCustomDestSalary: false,
      destinationGrossSalary: 180000,
      filingStatus: 'single',
      preTax401k: 23500,
      preTaxHsaFsa: 4150,
      preTaxMedical: 2400,
      housingEnabled: true,
      housingA: {
        monthlyRentOrMortgage: 3450,
        propertyTaxMode: 'direct',
        homeValue: 920000,
        propertyTaxAnnualPct: 0.75,
        monthlyPropertyTaxDirect: 0,
      },
      housingB: {
        monthlyRentOrMortgage: 2850,
        propertyTaxMode: 'direct',
        homeValue: 740000,
        propertyTaxAnnualPct: 0.84,
        monthlyPropertyTaxDirect: 0,
      },
      notes: '',
    },
  },
  {
    id: 'ca-tx-250',
    labelKey: 'presetHighCaTx',
    scenario: {
      originState: 'CA',
      destinationState: 'TX',
      annualGrossSalary: 250000,
      useCustomDestSalary: false,
      destinationGrossSalary: 250000,
      filingStatus: 'single',
      preTax401k: 23500,
      preTaxHsaFsa: 4300,
      preTaxMedical: 3000,
      housingEnabled: true,
      housingA: {
        monthlyRentOrMortgage: 4300,
        propertyTaxMode: 'direct',
        homeValue: 1150000,
        propertyTaxAnnualPct: 0.75,
        monthlyPropertyTaxDirect: 0,
      },
      housingB: {
        monthlyRentOrMortgage: 3100,
        propertyTaxMode: 'percent',
        homeValue: 740000,
        propertyTaxAnnualPct: 1.68,
        monthlyPropertyTaxDirect: 1036,
      },
      notes: '',
    },
  },
];

export const DEFAULT_SCENARIO: RelocationScenario = RELOCATION_PRESETS[0].scenario;

export function sanitizeScenario(raw: unknown): RelocationScenario | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const isValidState = (v: unknown): v is StateCode =>
    typeof v === 'string' && STATE_LIST.includes(v as StateCode);
  const isValidFiling = (v: unknown): v is FilingStatus =>
    v === 'single' || v === 'married_joint' || v === 'head_of_household';

  const num = (v: unknown, fallback: number, max = 50000000): number => {
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(0, n));
  };

  const parseHousing = (h: unknown, fallback: StateHousingInput): StateHousingInput => {
    if (!h || typeof h !== 'object') return { ...fallback };
    const ho = h as Record<string, unknown>;
    return {
      monthlyRentOrMortgage: num(ho.monthlyRentOrMortgage, fallback.monthlyRentOrMortgage, 100000),
      propertyTaxMode: ho.propertyTaxMode === 'percent' ? 'percent' : 'direct',
      homeValue: num(ho.homeValue, fallback.homeValue, 50000000),
      propertyTaxAnnualPct: num(ho.propertyTaxAnnualPct, fallback.propertyTaxAnnualPct, 15),
      monthlyPropertyTaxDirect: num(ho.monthlyPropertyTaxDirect, fallback.monthlyPropertyTaxDirect, 50000),
    };
  };

  return {
    originState: isValidState(obj.originState) ? obj.originState : DEFAULT_SCENARIO.originState,
    destinationState: isValidState(obj.destinationState)
      ? obj.destinationState
      : DEFAULT_SCENARIO.destinationState,
    annualGrossSalary: num(obj.annualGrossSalary, DEFAULT_SCENARIO.annualGrossSalary),
    useCustomDestSalary: Boolean(obj.useCustomDestSalary),
    destinationGrossSalary: num(
      obj.destinationGrossSalary,
      num(obj.annualGrossSalary, DEFAULT_SCENARIO.annualGrossSalary)
    ),
    filingStatus: isValidFiling(obj.filingStatus) ? obj.filingStatus : DEFAULT_SCENARIO.filingStatus,
    preTax401k: num(obj.preTax401k, DEFAULT_SCENARIO.preTax401k, 100000),
    preTaxHsaFsa: num(obj.preTaxHsaFsa, DEFAULT_SCENARIO.preTaxHsaFsa, 50000),
    preTaxMedical: num(obj.preTaxMedical, DEFAULT_SCENARIO.preTaxMedical, 100000),
    housingEnabled: obj.housingEnabled !== undefined ? Boolean(obj.housingEnabled) : true,
    housingA: parseHousing(obj.housingA, DEFAULT_SCENARIO.housingA),
    housingB: parseHousing(obj.housingB, DEFAULT_SCENARIO.housingB),
    notes: typeof obj.notes === 'string' ? obj.notes.slice(0, 1000) : '',
  };
}

export function encodeScenarioToHash(scenario: RelocationScenario): string {
  try {
    const json = JSON.stringify(scenario);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `#m=${base64}`;
  } catch {
    return '';
  }
}

export function decodeScenarioFromHash(hash: string): RelocationScenario | null {
  try {
    if (!hash || !hash.includes('m=')) return null;
    const match = hash.match(/m=([A-Za-z0-9\-_]+)/);
    if (!match) return null;
    let base64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) base64 += '=';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    return sanitizeScenario(parsed);
  } catch {
    return null;
  }
}

export function buildComparisonCsv(
  scenario: RelocationScenario,
  comparison: RelocationComparison
): string {
  const { stateA, stateB } = comparison;
  const rows: Array<[string, string, string, string]> = [
    ['Metric', `State A (${stateA.stateCode})`, `State B (${stateB.stateCode})`, 'Delta (B - A)'],
    [
      'Annual Gross Salary ($)',
      stateA.annualGross.toFixed(0),
      stateB.annualGross.toFixed(0),
      (stateB.annualGross - stateA.annualGross).toFixed(0),
    ],
    [
      'Pre-Tax 401(k) ($)',
      stateA.preTax401k.toFixed(0),
      stateB.preTax401k.toFixed(0),
      (stateB.preTax401k - stateA.preTax401k).toFixed(0),
    ],
    [
      'Pre-Tax HSA/FSA ($)',
      stateA.preTaxHsaFsa.toFixed(0),
      stateB.preTaxHsaFsa.toFixed(0),
      (stateB.preTaxHsaFsa - stateA.preTaxHsaFsa).toFixed(0),
    ],
    [
      'Pre-Tax Medical ($)',
      stateA.preTaxMedical.toFixed(0),
      stateB.preTaxMedical.toFixed(0),
      (stateB.preTaxMedical - stateA.preTaxMedical).toFixed(0),
    ],
    [
      'Federal Income Tax ($)',
      stateA.federalIncomeTax.toFixed(0),
      stateB.federalIncomeTax.toFixed(0),
      (stateB.federalIncomeTax - stateA.federalIncomeTax).toFixed(0),
    ],
    [
      'State Income Tax ($)',
      stateA.stateIncomeTax.toFixed(0),
      stateB.stateIncomeTax.toFixed(0),
      comparison.annualStateTaxDelta.toFixed(0),
    ],
    [
      'FICA Social Security & Medicare ($)',
      stateA.totalFicaTax.toFixed(0),
      stateB.totalFicaTax.toFixed(0),
      (stateB.totalFicaTax - stateA.totalFicaTax).toFixed(0),
    ],
    [
      'Annual Take-Home Pay ($)',
      stateA.annualTakeHome.toFixed(0),
      stateB.annualTakeHome.toFixed(0),
      comparison.annualTakeHomeDelta.toFixed(0),
    ],
    [
      'Monthly Take-Home Pay ($)',
      stateA.monthlyTakeHome.toFixed(0),
      stateB.monthlyTakeHome.toFixed(0),
      comparison.monthlyTakeHomeDelta.toFixed(0),
    ],
    [
      'Monthly Rent / Mortgage ($)',
      stateA.monthlyRentOrMortgage.toFixed(0),
      stateB.monthlyRentOrMortgage.toFixed(0),
      (stateB.monthlyRentOrMortgage - stateA.monthlyRentOrMortgage).toFixed(0),
    ],
    [
      'Monthly Property Tax ($)',
      stateA.monthlyPropertyTax.toFixed(0),
      stateB.monthlyPropertyTax.toFixed(0),
      (stateB.monthlyPropertyTax - stateA.monthlyPropertyTax).toFixed(0),
    ],
    [
      'Annual Housing + Property Tax ($)',
      stateA.annualHousingTotal.toFixed(0),
      stateB.annualHousingTotal.toFixed(0),
      comparison.annualHousingDelta.toFixed(0),
    ],
    [
      'Monthly Net After Housing ($)',
      stateA.monthlyNetAfterHousing.toFixed(0),
      stateB.monthlyNetAfterHousing.toFixed(0),
      comparison.monthlyNetAfterHousingDelta.toFixed(0),
    ],
    [
      'Annual Net After Housing ($)',
      stateA.annualNetAfterHousing.toFixed(0),
      stateB.annualNetAfterHousing.toFixed(0),
      comparison.annualNetAfterHousingDelta.toFixed(0),
    ],
    [
      'Break-Even Gross Salary in State B (Paycheck)',
      stateA.annualGross.toFixed(0),
      comparison.breakEvenPaycheckGross.toFixed(0),
      comparison.breakEvenPaycheckDelta.toFixed(0),
    ],
    [
      'Break-Even Gross Salary in State B (Post-Housing)',
      stateA.annualGross.toFixed(0),
      comparison.breakEvenPostHousingGross.toFixed(0),
      comparison.breakEvenPostHousingDelta.toFixed(0),
    ],
    ['Filing Status', scenario.filingStatus, scenario.filingStatus, ''],
  ];

  const escapeCell = (val: string) => {
    if (val.includes(',') || val.includes('"') || val.includes('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
  };

  return rows.map((r) => r.map(escapeCell).join(',')).join('\n');
}
