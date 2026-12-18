import { getCanonicalUrl } from '../config/seo';

export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export const SUPPORTED_LANGS: Array<{
  code: LangCode;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}> = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', label: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export function getCanonicalUrlForLang(): string {
  return getCanonicalUrl();
}

export interface TranslationBundle {
  metaTitle: string;
  metaDescription: string;
  navComparator: string;
  navCombinedTax: string;
  navRentVsBuy: string;
  navBreakEven: string;
  navGuide: string;
  heroTitle: string;
  heroSubtitle: string;
  heroMetaLine: string;
  presetCaTx: string;
  presetNyFl: string;
  presetNjFl: string;
  presetCaWa: string;
  presetsLabel: string;
  copyLink: string;
  copied: string;
  shareWhatsApp: string;
  exportCsv: string;
  exportJson: string;
  importJson: string;
  printReport: string;
  resetDefaults: string;
  importSuccess: string;
  importError: string;
  inputsHeading: string;
  originStateLabel: string;
  destinationStateLabel: string;
  swapStates: string;
  annualGrossLabel: string;
  customDestSalaryToggle: string;
  destGrossLabel: string;
  filingStatusLabel: string;
  filingSingle: string;
  filingMarriedJoint: string;
  filingHeadHousehold: string;
  preTaxHeading: string;
  preTax401kLabel: string;
  preTaxHsaLabel: string;
  preTaxMedicalLabel: string;
  housingToggleLabel: string;
  housingSectionHeading: string;
  stateALabel: string;
  stateBLabel: string;
  tenureOwnLabel: string;
  tenureRentLabel: string;
  monthlyRentLabel: string;
  rentersInsuranceLabel: string;
  homeValueLabel: string;
  downPaymentPctLabel: string;
  mortgageRatePctLabel: string;
  loanTermYearsLabel: string;
  overrideMortgageLabel: string;
  monthlyMortgageDirectLabel: string;
  estimatedMortgagePILabel: string;
  propertyTaxModeLabel: string;
  propModePercent: string;
  propModeDirect: string;
  propTaxPctLabel: string;
  monthlyPropTaxLabel: string;
  annualInsuranceLabel: string;
  monthlyHoaLabel: string;
  relocationCostsHeading: string;
  movingCostsLabel: string;
  closingCostsLabel: string;
  destComparableRentLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  kpiCombinedTaxTitle: string;
  kpiNetRelocationTitle: string;
  kpiBreakEvenMonthsTitle: string;
  kpiDestRentVsBuyTitle: string;
  annualSuffix: string;
  monthlySuffix: string;
  monthsUnit: string;
  yearsUnit: string;
  neverBreaksEven: string;
  combinedTaxBlockTitle: string;
  combinedTaxBlockSubtitle: string;
  colStateIncomeTax: string;
  colAnnualPropertyTax: string;
  colCombinedTax: string;
  colCombinedPctGross: string;
  incomeTaxSavingsNote: string;
  propertyTaxOffsetNote: string;
  rentVsBuyBlockTitle: string;
  rentVsBuyBlockSubtitle: string;
  buyOptionTitle: string;
  rentOptionTitle: string;
  monthlyHousingTotalLabel: string;
  netAfterHousingLabel: string;
  mortgagePILabel: string;
  homeInsuranceLabel: string;
  hoaLabel: string;
  rentAndInsLabel: string;
  taxSavingsVsOwnershipLabel: string;
  breakEvenRelocBlockTitle: string;
  breakEvenRelocSubtitle: string;
  oneTimeCostsTotalLabel: string;
  paybackPeriodLabel: string;
  threeYearPositionLabel: string;
  fiveYearPositionLabel: string;
  breakEvenSalaryNote: string;
  tableHeading: string;
  colMetric: string;
  colDelta: string;
  rowGrossSalary: string;
  rowPreTaxTotal: string;
  rowFedTax: string;
  rowStateTax: string;
  rowFicaTax: string;
  rowAnnualTakeHome: string;
  rowMonthlyTakeHome: string;
  rowMonthlyMortgageOrRent: string;
  rowMonthlyPropTax: string;
  rowMonthlyInsuranceHoa: string;
  rowCombinedStatePropTax: string;
  rowAnnualHousingTotal: string;
  rowMonthlyNetHousing: string;
  rowAnnualNetHousing: string;
  rowBreakEvenHousingSalary: string;
  chartComparisonTitle: string;
  chartComparisonSubtitle: string;
  chartTimelineTitle: string;
  chartTimelineSubtitle: string;
  chartCurveTitle: string;
  chartCurveSubtitle: string;
  legendNetAfterHousing: string;
  legendHousingPropTax: string;
  legendStateTax: string;
  legendFedFicaPreTax: string;
  legendStateATarget: string;
  legendStateBLine: string;
  legendBreakEvenDot: string;
  legendCumulativeNet: string;
  schemaTitle: string;
  schemaSubtitle: string;
  schemaStep1: string;
  schemaStep2: string;
  schemaStep3: string;
  schemaStep4: string;
  programmaticTitle: string;
  programmaticSubtitle: string;
  guideTitle: string;
  guideSec1Title: string;
  guideSec1Body1: string;
  guideSec1Body2: string;
  guideSec2Title: string;
  guideSec2Body1: string;
  guideSec2Body2: string;
  guideSec3Title: string;
  guideSec3Body1: string;
  guideSec3Body2: string;
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  disclaimerText: string;
  footerPrivacyNote: string;
  noStateTaxNote: string;
  pa401kNote: string;
  backToCatalog: string;
  backToCatalogShort: string;
  howToTitle: string;
  howToSubtitle: string;
  howToSteps: Array<{ title: string; body: string }>;
  exampleTitle: string;
  exampleSubtitle: string;
  exampleRows: Array<{ label: string; value: string }>;
  exampleTakeaway: string;
  relatedToolsTitle: string;
  relatedToolsSubtitle: string;
  viewFullCatalog: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  privacySectionTitle: string;
  privacySectionBody: string;
  privacyPolicyLinkLabel: string;
  cookiesSectionTitle: string;
  cookiesSectionBody: string;
  storageKeyStateDesc: string;
  storageKeyLangDesc: string;
  legalSectionTitle: string;
  legalSectionBody: string;
  contactSectionTitle: string;
  contactSectionBody: string;
  footerCatalogLabel: string;
  footerPrivacyLabel: string;
  footerCookiesLabel: string;
  footerLegalLabel: string;
  footerContactLabel: string;
  footerAboutLabel: string;
  bannerTitle: string;
  bannerBody: string;
  bannerEssentialOnly: string;
  bannerAccept: string;
}

const EN_BUNDLE: TranslationBundle = {
  metaTitle: 'StateMoveCue — Property Tax vs. State Income Tax & Cost of Owning a Home After Taxes',
  metaDescription:
    'Compare property tax vs. state income tax across US states, simulate renting vs. buying in your destination state, estimate the cost of owning a home after taxes, and review your relocation break-even.',
  navComparator: 'Simulator',
  navCombinedTax: 'Combined Tax',
  navRentVsBuy: 'Rent vs. Buy',
  navBreakEven: 'Break-Even',
  navGuide: 'Owner Guide',
  heroTitle: 'Property Tax vs. State Income Tax & Homeownership Relocation Simulator',
  heroSubtitle:
    'Built for homebuyers and homeowners moving between US states: combine state income tax and annual property tax, compare renting vs. buying in your destination state, and measure your true relocation break-even after moving and closing costs.',
  heroMetaLine: '100% client-side · Zero uploads · Homeowner tax & cash-flow engine',
  presetCaTx: 'CA → TX · Homeowner $160k',
  presetNyFl: 'NY → FL · Buyer $185k',
  presetNjFl: 'NJ → FL · 2.23% Prop Tax Move',
  presetCaWa: 'CA → WA · Tech Buyer $210k',
  presetsLabel: 'Owner corridors',
  copyLink: 'Copy share link',
  copied: 'Link copied',
  shareWhatsApp: 'WhatsApp',
  exportCsv: 'Export CSV',
  exportJson: 'Export JSON',
  importJson: 'Import JSON',
  printReport: 'Print report',
  resetDefaults: 'Reset',
  importSuccess: 'Scenario imported from JSON.',
  importError: 'Invalid JSON scenario file.',
  inputsHeading: 'Income, property & relocation inputs',
  originStateLabel: 'Current State (State A)',
  destinationStateLabel: 'Target State (State B)',
  swapStates: 'Swap A ↔ B',
  annualGrossLabel: 'Annual Gross Salary (State A)',
  customDestSalaryToggle: 'Adjust gross offer in State B separately',
  destGrossLabel: 'Offer Gross Salary (State B)',
  filingStatusLabel: 'Filing Status',
  filingSingle: 'Single',
  filingMarriedJoint: 'Married Joint',
  filingHeadHousehold: 'Head of Household',
  preTaxHeading: 'Annual pre-tax payroll deductions',
  preTax401kLabel: '401(k)',
  preTaxHsaLabel: 'HSA / FSA',
  preTaxMedicalLabel: 'Medical',
  housingToggleLabel: 'Include housing & property tax',
  housingSectionHeading: 'Current vs. destination housing (Own / Rent)',
  stateALabel: 'State A',
  stateBLabel: 'State B',
  tenureOwnLabel: 'Own / Buy',
  tenureRentLabel: 'Rent',
  monthlyRentLabel: 'Monthly Rent ($)',
  rentersInsuranceLabel: 'Renters Ins. ($/mo)',
  homeValueLabel: 'Home Value / Price ($)',
  downPaymentPctLabel: 'Down Payment %',
  mortgageRatePctLabel: 'Mortgage Rate %',
  loanTermYearsLabel: 'Term (yrs)',
  overrideMortgageLabel: 'Enter current fixed P&I directly (e.g. locked rate)',
  monthlyMortgageDirectLabel: 'Monthly Mortgage P&I ($)',
  estimatedMortgagePILabel: 'Est. Mortgage P&I',
  propertyTaxModeLabel: 'Property tax input',
  propModePercent: '% Home Value',
  propModeDirect: '$/mo direct',
  propTaxPctLabel: 'Property Tax %/yr',
  monthlyPropTaxLabel: 'Monthly Property Tax',
  annualInsuranceLabel: 'Homeowners Ins. ($/yr)',
  monthlyHoaLabel: 'HOA ($/mo)',
  relocationCostsHeading: 'Destination rent benchmark & one-time move costs',
  destComparableRentLabel: 'Comparable Monthly Rent in State B ($)',
  movingCostsLabel: 'Moving & Logistics ($)',
  closingCostsLabel: 'Selling / Buying Closing Costs ($)',
  notesLabel: 'Relocation & housing notes (saved locally)',
  notesPlaceholder: 'School district, HOA rules, homestead exemption notes (never enter SSN or bank info)...',
  kpiCombinedTaxTitle: 'Combined State + Property Tax Delta',
  kpiNetRelocationTitle: 'Net Annual Cash Flow Delta',
  kpiBreakEvenMonthsTitle: 'Relocation Payback Horizon',
  kpiDestRentVsBuyTitle: 'Buy vs. Rent in State B',
  annualSuffix: '/yr',
  monthlySuffix: '/mo',
  monthsUnit: 'months',
  yearsUnit: 'yrs',
  neverBreaksEven: 'Negative annual cash flow',
  combinedTaxBlockTitle: 'Combined tax burden: State Income Tax + Property Tax',
  combinedTaxBlockSubtitle:
    'Zero-income-tax states often recover revenue through higher property taxes. Evaluate both taxes together before relocating.',
  colStateIncomeTax: 'State Income Tax',
  colAnnualPropertyTax: 'Annual Property Tax',
  colCombinedTax: 'Combined Tax Burden',
  colCombinedPctGross: '% of Gross Pay',
  incomeTaxSavingsNote: 'Income tax savings',
  propertyTaxOffsetNote: 'Property tax difference',
  rentVsBuyBlockTitle: 'Rent vs. Buy simulator in destination state',
  rentVsBuyBlockSubtitle:
    'Compares buying vs. renting in State B using your income tax savings, mortgage P&I, property tax, and homeowners insurance.',
  buyOptionTitle: 'Buy in State B',
  rentOptionTitle: 'Rent in State B',
  monthlyHousingTotalLabel: 'Total monthly housing',
  netAfterHousingLabel: 'Annual net after housing',
  mortgagePILabel: 'Mortgage P&I',
  homeInsuranceLabel: 'Homeowners insurance',
  hoaLabel: 'HOA',
  rentAndInsLabel: 'Rent + renters insurance',
  taxSavingsVsOwnershipLabel: 'State tax savings minus annual ownership cost',
  breakEvenRelocBlockTitle: 'Relocation break-even threshold (including moving & closing costs)',
  breakEvenRelocSubtitle:
    'Combines net paycheck difference, combined tax delta, housing cost difference, and one-time transaction expenses.',
  oneTimeCostsTotalLabel: 'One-time moving + closing costs',
  paybackPeriodLabel: 'Cash-flow payback period',
  threeYearPositionLabel: '3-Year cumulative net position',
  fiveYearPositionLabel: '5-Year cumulative net position',
  breakEvenSalaryNote: 'Equivalent gross salary needed in State B after housing & taxes',
  tableHeading: 'Full homeowner paycheck, tax & housing comparison (State A vs. State B)',
  colMetric: 'Line item',
  colDelta: 'Difference (B − A)',
  rowGrossSalary: 'Annual Gross Salary',
  rowPreTaxTotal: 'Total Pre-Tax Deductions (401k / HSA / Med)',
  rowFedTax: 'Federal Income Tax',
  rowStateTax: 'State Income Tax',
  rowFicaTax: 'FICA (Social Security + Medicare)',
  rowAnnualTakeHome: 'Annual Take-Home Pay',
  rowMonthlyTakeHome: 'Monthly Take-Home Pay',
  rowMonthlyMortgageOrRent: 'Monthly Mortgage P&I or Rent',
  rowMonthlyPropTax: 'Monthly Property Tax',
  rowMonthlyInsuranceHoa: 'Monthly Insurance + HOA',
  rowCombinedStatePropTax: 'Combined State Income + Property Tax (Annual)',
  rowAnnualHousingTotal: 'Total Annual Housing Cost',
  rowMonthlyNetHousing: 'Monthly Net After Housing',
  rowAnnualNetHousing: 'Annual Net After Housing',
  rowBreakEvenHousingSalary: 'Break-Even Gross Salary in State B (After Housing)',
  chartComparisonTitle: 'Annual allocation: Net, Housing/Property Tax & Taxes (State A vs. State B)',
  chartComparisonSubtitle: 'Shows how combined state + property taxes and mortgage/insurance reshape your disposable income.',
  chartTimelineTitle: 'Cumulative relocation net position (Year 0 to Year 7)',
  chartTimelineSubtitle: 'Starts at negative one-time moving + closing costs and tracks cumulative annual cash-flow gain or loss.',
  chartCurveTitle: 'Break-even gross salary curve in State B',
  chartCurveSubtitle: 'Shows the exact gross salary in State B required to match State A disposable income after taxes and housing.',
  legendNetAfterHousing: 'Net After Housing',
  legendHousingPropTax: 'Mortgage/Rent + Prop Tax + Ins',
  legendStateTax: 'State Income Tax',
  legendFedFicaPreTax: 'Federal + FICA + Pre-Tax',
  legendStateATarget: 'State A Target Net',
  legendStateBLine: 'State B Net Curve',
  legendBreakEvenDot: 'Break-Even Gross',
  legendCumulativeNet: 'Cumulative Net Cash Flow (B vs A)',
  schemaTitle: 'Deterministic homeowner tax & relocation pipeline (StateMoveCue)',
  schemaSubtitle: 'How StateMoveCue combines payroll taxes, property taxes, homeowners insurance, and transaction costs.',
  schemaStep1: '1. Gross & Pre-Tax',
  schemaStep2: '2. Income + Property Tax',
  schemaStep3: '3. P&I + Ins + Rent vs Buy',
  schemaStep4: '4. Payback & Break-Even',
  programmaticTitle: 'Popular state-to-state property tax vs. income tax corridors',
  programmaticSubtitle:
    'Load any major homeowner corridor in one click to evaluate the cost of owning a home after taxes.',
  guideTitle: 'Property Tax vs. State Income Tax: The Real Cost of Owning a Home After Relocating',
  guideSec1Title: 'Why state income tax savings alone mislead homebuyers',
  guideSec1Body1:
    'Many relocation tools stop at paycheck withholding—showing thousands saved by leaving California, New York, or New Jersey for a zero-income-tax state like Texas, Florida, or Washington. For renters that captures most of the story, but for homebuyers and existing homeowners, state income tax is only half of the state tax equation.',
  guideSec1Body2:
    'Texas has 0% personal income tax, yet effective property tax rates frequently sit between 1.65% and 2.15% of assessed value compared with California’s Proposition 13 baseline near 0.75%. On a $600,000 home, the property tax jump alone can absorb $5,000 to $8,000 per year of your paycheck tax windfall.',
  guideSec2Title: 'Mortgage rate lock-in, homeowners insurance, and Rent vs. Buy in State B',
  guideSec2Body1:
    'Existing homeowners moving out of high-tax states often leave behind a 3.0%–4.0% mortgage rate and take on a 6.0%–6.75% rate in the destination state, while also facing coastal or windstorm homeowners insurance premiums (such as $4,000–$6,000/yr in parts of Florida or Texas).',
  guideSec2Body2:
    'StateMoveCue lets you lock in your actual current Mortgage P&I in State A and compare Buying vs. Renting in State B side-by-side so you see whether renting first or purchasing immediately preserves more post-tax cash flow.',
  guideSec3Title: 'Estimating your Relocation Break-Even Horizon (moving & closing costs)',
  guideSec3Body1:
    'Selling a primary residence, paying moving logistics, and covering buyer closing costs easily reaches $15,000 to $35,000+ in upfront cash. Dividing those one-time costs by your monthly net cash-flow improvement reveals how many months—or years—you must stay in the destination state before the move pays for itself.',
  guideSec3Body2:
    'If your combined tax and housing delta is negative, StateMoveCue also computes the exact Break-Even Gross Salary needed in State B to restore your State A standard of living.',
  faqTitle: 'Frequently asked questions: property tax, income tax & owning a home after moving',
  faqs: [
    {
      q: 'Which is better for homeowners: California vs. Texas property tax and state income tax?',
      a: 'California charges progressive income taxes up to 13.3% (plus SDI) while capping property tax growth near ~0.75% under Prop 13. Texas charges 0% state income tax but averages ~1.65%–1.85% in property taxes plus higher homeowners insurance. Higher-earning households buying moderate-priced homes usually come out ahead in Texas, whereas lower-income households moving into expensive Texas properties can see property taxes eat up their income tax savings.',
    },
    {
      q: 'What is the real cost of owning a home in Florida after taxes when moving from New York or New Jersey?',
      a: 'Moving from NY or NJ to Florida eliminates state income tax and often lowers property taxes compared with New Jersey’s ~2.23% average. However, Florida’s homeowners insurance premiums are substantially higher than the national average—modeling both property tax and annual homeowners insurance together prevents costly surprises.',
    },
    {
      q: 'How does the Rent vs. Buy simulator in the destination state work?',
      a: 'StateMoveCue uses your destination home price, down payment %, mortgage interest rate, property tax %, homeowners insurance, and HOA to model your total monthly ownership cost, then compares it directly against a comparable monthly rent in State B alongside your state income tax savings.',
    },
    {
      q: 'How are moving and real estate closing costs factored into the Relocation Break-Even?',
      a: 'Your one-time moving and closing costs represent your Year 0 cash outlay. StateMoveCue divides that outlay by your monthly net after-housing cash-flow gain (State B minus State A) to show the exact payback month and your 3-year and 5-year cumulative net financial position.',
    },
  ],
  disclaimerText:
    '100% client-side homeowner tax, housing & relocation break-even simulator (State A vs. State B) modeling federal/state income tax, FICA, property tax, mortgage amortization, homeowners insurance, and one-time moving/closing costs. Educational planning utility only — local millage rates, homestead exemptions, SALT/mortgage-interest itemization, HOA fees, and insurance quotes vary; verify figures with a CPA or local lender. Never enter SSNs, bank details, exact street addresses, or credentials.',
  footerPrivacyNote: 'Client-side homeowner tax & relocation simulator · Zero server storage',
  noStateTaxNote: '0% wage income tax',
  pa401kNote: 'PA taxes 401(k) deferrals',
  backToCatalog: '← All tools · bastelar.com',
  backToCatalogShort: '← bastelar.com',
  howToTitle: 'How to use this relocation simulator step by step',
  howToSubtitle: 'Follow four quick steps to evaluate your combined tax burden, housing choice, and payback period.',
  howToSteps: [
    {
      title: '1. Select State A, State B, and household pay',
      body: 'Pick a preset corridor or choose your origin and destination states, enter annual gross salary (plus an optional State B offer), filing status, and annual pre-tax 401(k), HSA/FSA, and medical deductions.',
    },
    {
      title: '2. Enter current and destination housing details',
      body: 'Toggle Own/Buy or Rent for each state. If you hold a low locked mortgage rate in State A, enable direct P&I entry. Add home value, property tax %, annual homeowners insurance, and HOA.',
    },
    {
      title: '3. Compare combined taxes and Rent vs. Buy',
      body: 'Inspect the Combined Tax Burden table (State Income Tax + Property Tax) to see how much payroll tax savings survive higher property taxes, then weigh buying versus renting in State B.',
    },
    {
      title: '4. Add moving and closing costs for payback',
      body: 'Enter estimated moving logistics and buying/selling closing costs to see how many months it takes to break even, along with your 3-year and 5-year cumulative net position.',
    },
  ],
  exampleTitle: 'Practical example: California homeowner relocating to Texas',
  exampleSubtitle: 'Illustrative married-joint household earning $160,000 gross per year comparing a locked 3.5% CA mortgage ($820k value) against buying a $550k home in TX at 6.35%.',
  exampleRows: [
    { label: 'State income tax drop (CA → TX)', value: 'Approx. −$7,500 to −$8,500 / yr' },
    { label: 'Property tax jump (0.75% CA → 1.82% TX)', value: 'Approx. +$3,800 / yr' },
    { label: 'Homeowners insurance & HOA shift', value: 'Approx. +$700 to +$1,500 / yr' },
    { label: 'One-time moving + closing outlay', value: '$24,000 upfront (Year 0)' },
  ],
  exampleTakeaway:
    'Even when gross salary is unchanged, the higher Texas property tax and new mortgage rate absorb a meaningful slice of the state income tax elimination. Reviewing the combined tax row and the 7-year cumulative curve prevents underestimating your true payback timeline.',
  relatedToolsTitle: 'Related tools',
  relatedToolsSubtitle: 'Companion simulators and practical guides from the bastelar.com catalog for US pay, benefits, and mortgages.',
  viewFullCatalog: 'Browse full bastelar.com catalog →',
  aboutTitle: 'About StateMoveCue & bastelar.com',
  aboutP1:
    'StateMoveCue is part of bastelar.com, an independent digital publishing and software project run by Bastelar Digital (Madrid, Spain). Our goal is to build practical, focused web guides and deterministic decision simulators that help households compare financial, tax, and housing trade-offs without clutter or hidden fees.',
  aboutP2:
    'Every tool in the catalog follows a structured editorial and verification workflow: tax brackets, standard deductions, and typical effective property tax rates are reviewed periodically against public federal and state guidance, and all formulas run locally in your browser with transparent line-by-line breakdowns.',
  aboutP3:
    'Methodological note: StateMoveCue is strictly orientative and educational. It models simplified federal/state brackets, FICA, mortgage amortization, and user-supplied property tax and insurance estimates. Local city taxes, homestead exemptions, SALT itemization, and lender fees vary by jurisdiction and do not constitute binding tax, legal, or financial advice.',
  privacySectionTitle: 'Privacy & local browser execution',
  privacySectionBody:
    'StateMoveCue operates 100% client-side with zero active advertising networks, zero third-party ad cookies, and zero server uploads. All salary, housing, and note entries stay on your device unless you choose to copy a share link or export a file.',
  privacyPolicyLinkLabel: 'Read full Privacy Policy (bastelar.com/privacy/)',
  cookiesSectionTitle: 'Cookies & local storage',
  cookiesSectionBody:
    'This tool does not set advertising or analytics tracking cookies. It only writes strictly technical preferences to browser localStorage so your scenario and language persist between visits. You can clear them anytime with Reset or your browser settings.',
  storageKeyStateDesc: 'saved scenario inputs and notes (local only)',
  storageKeyLangDesc: 'selected interface language',
  legalSectionTitle: 'Legal notice',
  legalSectionBody:
    'Published by Bastelar Digital for informational and planning purposes. The publisher makes no warranty regarding the accuracy of third-party rates or future legislative changes. Users should confirm final figures with a licensed CPA, tax advisor, or mortgage lender before acting.',
  contactSectionTitle: 'Contact & privacy requests',
  contactSectionBody:
    'For technical support, content corrections, suggestions, or data-protection and privacy inquiries regarding bastelar.com, contact our editorial team directly by email:',
  footerCatalogLabel: 'bastelar.com catalog',
  footerPrivacyLabel: 'Privacy Policy',
  footerCookiesLabel: 'Cookies & storage',
  footerLegalLabel: 'Legal notice',
  footerContactLabel: 'Contact',
  footerAboutLabel: 'About us',
  bannerTitle: 'Privacy & storage notice',
  bannerBody: 'Optional analytics or non-technical storage is active on this page. Choose how you want to continue or review our policy.',
  bannerEssentialOnly: 'Essential only',
  bannerAccept: 'Accept',
};

const ES_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Impuesto Estatal vs. Property Tax y Coste de Comprar Casa al Mudarse de Estado',
  metaDescription:
    'Simulador fiscal y de vivienda para compradores y propietarios que cambian de estado en EE. UU.: compara Income Tax + Property Tax, Alquiler vs. Compra en destino y umbral de equilibrio de mudanza.',
  navComparator: 'Simulador',
  navCombinedTax: 'Fiscal Combinado',
  navRentVsBuy: 'Alquiler vs. Compra',
  navBreakEven: 'Equilibrio',
  navGuide: 'Guía Propietarios',
  heroTitle: 'Simulador de Impacto Fiscal (Income Tax + Property Tax) y Vivienda para Propietarios entre Estados',
  heroSubtitle:
    'Diseñado para compradores y propietarios que cambian de estado en EE. UU.: combina IRPF estatal y property tax anual, simula Alquiler vs. Compra en el estado destino y calcula tu equilibrio de mudanza tras hipoteca, seguro de hogar y gastos de compraventa.',
  heroMetaLine: '100 % en el navegador · Cero subidas · Motor fiscal e inmobiliario determinista',
  presetCaTx: 'CA → TX · Propietario $160k',
  presetNyFl: 'NY → FL · Comprador $185k',
  presetNjFl: 'NJ → FL · Property Tax 2.23%',
  presetCaWa: 'CA → WA · Comprador Tech $210k',
  presetsLabel: 'Rutas frecuentes',
  copyLink: 'Copiar enlace',
  copied: 'Enlace copiado',
  shareWhatsApp: 'WhatsApp',
  exportCsv: 'Exportar CSV',
  exportJson: 'Exportar JSON',
  importJson: 'Importar JSON',
  printReport: 'Imprimir informe',
  resetDefaults: 'Restablecer',
  importSuccess: 'Escenario importado desde JSON.',
  importError: 'Archivo JSON no válido.',
  inputsHeading: 'Parámetros fiscales, vivienda y mudanza',
  originStateLabel: 'Estado Actual (Estado A)',
  destinationStateLabel: 'Estado Destino (Estado B)',
  swapStates: 'Intercambiar A ↔ B',
  annualGrossLabel: 'Salario Bruto Anual (Estado A)',
  customDestSalaryToggle: 'Ajustar salario bruto ofertado en Estado B',
  destGrossLabel: 'Salario Bruto Ofertado (Estado B)',
  filingStatusLabel: 'Estado Civil Fiscal',
  filingSingle: 'Soltero',
  filingMarriedJoint: 'Casado conjunta',
  filingHeadHousehold: 'Cabeza familia',
  preTaxHeading: 'Deducciones anuales pre-impuestos',
  preTax401kLabel: '401(k)',
  preTaxHsaLabel: 'HSA / FSA',
  preTaxMedicalLabel: 'Seguro médico',
  housingToggleLabel: 'Incluir vivienda y property tax',
  housingSectionHeading: 'Vivienda actual vs. destino (Compra / Alquiler)',
  stateALabel: 'Estado A',
  stateBLabel: 'Estado B',
  tenureOwnLabel: 'Propiedad / Compra',
  tenureRentLabel: 'Alquiler',
  monthlyRentLabel: 'Alquiler mensual ($)',
  rentersInsuranceLabel: 'Seguro inquilino ($/mes)',
  homeValueLabel: 'Valor / Precio vivienda ($)',
  downPaymentPctLabel: 'Entrada %',
  mortgageRatePctLabel: 'Interés hipoteca %',
  loanTermYearsLabel: 'Plazo (años)',
  overrideMortgageLabel: 'Introducir cuota fija P&I actual (ej. tipo bajo bloqueado)',
  monthlyMortgageDirectLabel: 'Cuota hipoteca P&I ($/mes)',
  estimatedMortgagePILabel: 'Cuota hipoteca P&I est.',
  propertyTaxModeLabel: 'Entrada Property Tax',
  propModePercent: '% Valor vivienda',
  propModeDirect: '$/mes directo',
  propTaxPctLabel: 'Property Tax %/año',
  monthlyPropTaxLabel: 'Property Tax mensual',
  annualInsuranceLabel: 'Seguro de hogar ($/año)',
  monthlyHoaLabel: 'HOA / Comunidad ($/mes)',
  relocationCostsHeading: 'Alquiler comparable en destino y costes únicos de mudanza',
  destComparableRentLabel: 'Alquiler mensual comparable en Estado B ($)',
  movingCostsLabel: 'Mudanza y logística ($)',
  closingCostsLabel: 'Gastos compraventa / cierre ($)',
  notesLabel: 'Notas de mudanza y vivienda (guardado local)',
  notesPlaceholder: 'Distrito escolar, HOA, exención homestead (nunca SSN ni datos bancarios)...',
  kpiCombinedTaxTitle: 'Diferencia Fiscal Combinada (IRPF + Property Tax)',
  kpiNetRelocationTitle: 'Flujo Neto Anual Tras Vivienda',
  kpiBreakEvenMonthsTitle: 'Horizonte de Equilibrio de Mudanza',
  kpiDestRentVsBuyTitle: 'Comprar vs. Alquilar en Estado B',
  annualSuffix: '/año',
  monthlySuffix: '/mes',
  monthsUnit: 'meses',
  yearsUnit: 'años',
  neverBreaksEven: 'Flujo anual negativo',
  combinedTaxBlockTitle: 'Bloque Fiscal Combinado: State Income Tax + Property Tax',
  combinedTaxBlockSubtitle:
    'Un estado sin IRPF estatal (Texas, Florida, Washington) puede tener un property tax mucho más alto sobre el valor de la vivienda. Evalúa ambos impuestos juntos.',
  colStateIncomeTax: 'IRPF Estatal (Income Tax)',
  colAnnualPropertyTax: 'Property Tax Anual',
  colCombinedTax: 'Carga Fiscal Combinada',
  colCombinedPctGross: '% sobre Bruto',
  incomeTaxSavingsNote: 'Ahorro en IRPF estatal',
  propertyTaxOffsetNote: 'Diferencia en Property Tax',
  rentVsBuyBlockTitle: 'Simulador Alquiler vs. Compra en el Estado Destino',
  rentVsBuyBlockSubtitle:
    'Compara el ahorro fiscal por menor income tax frente al coste mensual real de comprar (hipoteca + property tax + seguro de hogar) o alquilar en Estado B.',
  buyOptionTitle: 'Comprar en Estado B',
  rentOptionTitle: 'Alquilar en Estado B',
  monthlyHousingTotalLabel: 'Coste mensual total vivienda',
  netAfterHousingLabel: 'Neto anual tras vivienda',
  mortgagePILabel: 'Cuota hipoteca P&I',
  homeInsuranceLabel: 'Seguro de hogar',
  hoaLabel: 'HOA',
  rentAndInsLabel: 'Alquiler + seguro',
  taxSavingsVsOwnershipLabel: 'Ahorro en IRPF estatal menos coste anual de propiedad',
  breakEvenRelocBlockTitle: 'Umbral de Equilibrio de Mudanza (Break-Even Relocation)',
  breakEvenRelocSubtitle:
    'Suma diferencia de salario neto + diferencia fiscal combinada + diferencia de vivienda + costes únicos de mudanza y compraventa.',
  oneTimeCostsTotalLabel: 'Costes únicos de mudanza + compraventa',
  paybackPeriodLabel: 'Plazo de amortización de la mudanza',
  threeYearPositionLabel: 'Balance acumulado a 3 años',
  fiveYearPositionLabel: 'Balance acumulado a 5 años',
  breakEvenSalaryNote: 'Salario bruto equivalente necesario en Estado B tras vivienda e impuestos',
  tableHeading: 'Comparativa integral de nómina, impuestos y vivienda (Estado A vs. Estado B)',
  colMetric: 'Concepto',
  colDelta: 'Diferencia (B − A)',
  rowGrossSalary: 'Salario Bruto Anual',
  rowPreTaxTotal: 'Deducciones Pre-Impuestos (401k / HSA / Méd.)',
  rowFedTax: 'Impuesto Federal (Federal Tax)',
  rowStateTax: 'Impuesto Estatal (State Income Tax)',
  rowFicaTax: 'FICA (Seguridad Social + Medicare)',
  rowAnnualTakeHome: 'Salario Neto Anual (Take-Home)',
  rowMonthlyTakeHome: 'Salario Neto Mensual',
  rowMonthlyMortgageOrRent: 'Hipoteca P&I o Alquiler Mensual',
  rowMonthlyPropTax: 'Property Tax Mensual',
  rowMonthlyInsuranceHoa: 'Seguro de Hogar + HOA Mensual',
  rowCombinedStatePropTax: 'Carga Fiscal Combinada (State Income + Property Tax)',
  rowAnnualHousingTotal: 'Coste Total Anual de Vivienda',
  rowMonthlyNetHousing: 'Neto Mensual Tras Vivienda',
  rowAnnualNetHousing: 'Neto Anual Tras Vivienda',
  rowBreakEvenHousingSalary: 'Salario Bruto Break-Even en Estado B (Tras Vivienda)',
  chartComparisonTitle: 'Distribución anual: Neto, Vivienda/Property Tax e Impuestos',
  chartComparisonSubtitle: 'Muestra cómo la carga combinada de IRPF estatal, property tax, hipoteca y seguro moldea tu liquidez.',
  chartTimelineTitle: 'Flujo acumulado de la mudanza (Año 0 a Año 7)',
  chartTimelineSubtitle: 'Parte del desembolso único de mudanza/compraventa y mide cuándo se alcanza el punto de equilibrio.',
  chartCurveTitle: 'Curva de salario bruto equivalente en Estado B',
  chartCurveSubtitle: 'Muestra el salario bruto en Estado B necesario para igualar tu neto tras vivienda del Estado A.',
  legendNetAfterHousing: 'Neto tras vivienda',
  legendHousingPropTax: 'Hipoteca/Alquiler + Prop Tax + Seguro',
  legendStateTax: 'IRPF Estatal',
  legendFedFicaPreTax: 'Federal + FICA + Pre-Tax',
  legendStateATarget: 'Objetivo Neto Estado A',
  legendStateBLine: 'Curva Neta Estado B',
  legendBreakEvenDot: 'Bruto Break-Even',
  legendCumulativeNet: 'Balance Neto Acumulado (B vs A)',
  schemaTitle: 'Flujo determinista fiscal y de vivienda (StateMoveCue)',
  schemaSubtitle: 'Cómo integramos impuestos de nómina, property tax, seguro de hogar y costes de compraventa.',
  schemaStep1: '1. Bruto y Pre-Tax',
  schemaStep2: '2. IRPF + Property Tax',
  schemaStep3: '3. Alquiler vs. Compra',
  schemaStep4: '4. Retorno y Break-Even',
  programmaticTitle: 'Corredores frecuentes: Property Tax vs. State Income Tax entre estados',
  programmaticSubtitle:
    'Carga en un clic las rutas más habituales de compradores para evaluar el coste real de tener vivienda tras impuestos.',
  guideTitle: 'Property Tax vs. State Income Tax: El Coste Real de Tener Vivienda al Mudarse de Estado',
  guideSec1Title: 'Por qué mirar solo el IRPF estatal engaña a quien compra vivienda',
  guideSec1Body1:
    'Muchos comparadores de mudanza se quedan en la retención de la nómina y muestran miles de dólares de ahorro al dejar California, Nueva York o Nueva Jersey rumbo a Texas, Florida o Washington. Pero para un propietario o comprador, el state income tax es solo la mitad de la factura fiscal estatal.',
  guideSec1Body2:
    'Texas aplica un 0 % de IRPF estatal, pero sus tipos efectivos de property tax suelen oscilar entre el 1.65 % y el 2.15 % del valor de la vivienda frente al ~0.75 % de California bajo la Prop 13. En una casa de $600,000, ese salto en property tax puede absorber gran parte del ahorro en nómina.',
  guideSec2Title: 'Hipoteca bloqueada, seguro de hogar y Alquiler vs. Compra en destino',
  guideSec2Body1:
    'Quien vende su casa actual para mudarse suele dejar atrás una hipoteca fija al 3 %–4 % y asumir un nuevo préstamo al 6 %–6.75 %, además de seguros de hogar notablemente más caros en zonas como Florida o Texas.',
  guideSec2Body2:
    'StateMoveCue permite fijar tu cuota P&I actual en el Estado A y simular en paralelo Alquilar frente a Comprar en el Estado B para saber qué opción protege mejor tu flujo neto anual.',
  guideSec3Title: 'Cómo calcular el Equilibrio de Mudanza tras gastos de mudanza y compraventa',
  guideSec3Body1:
    'Entre portes, comisiones inmobiliarias y gastos de cierre (closing costs), cambiar de vivienda entre estados suele exigir entre $15,000 y $35,000 de desembolso inicial. Dividir ese coste único entre tu ganancia mensual neta tras vivienda revela exactamente en cuántos meses se amortiza la mudanza.',
  guideSec3Body2:
    'Si el balance anual resulta negativo por hipoteca, seguro o property tax, el simulador calcula también el salario bruto de equivalencia que necesitarías negociar en el Estado B.',
  faqTitle: 'Preguntas frecuentes sobre property tax, income tax y compra de vivienda entre estados',
  faqs: [
    {
      q: '¿Qué conviene más a un propietario: California o Texas en Income Tax vs. Property Tax?',
      a: 'California grava los salarios con tramos progresivos hasta el 13.3 % pero limita el property tax cerca del 0.75 %. Texas tiene 0 % de IRPF estatal pero promedia un 1.68 %–1.85 % de property tax y seguros más altos. Con salarios altos y viviendas moderadas suele ganar Texas; con viviendas caras y sueldos medios, el property tax puede compensar el ahorro salarial.',
    },
    {
      q: '¿Cuál es el coste real tras impuestos de comprar casa en Florida viniendo de Nueva York o Nueva Jersey?',
      a: 'Al mudarte a Florida eliminas el state income tax de NY o NJ y, frente a Nueva Jersey (~2.23 % de property tax), reduces también el impuesto sobre la propiedad. Sin embargo, el seguro de hogar en Florida es mucho más alto, por lo que conviene incluirlo siempre en la simulación.',
    },
    {
      q: '¿Qué compara el simulador Alquiler vs. Compra en el estado destino?',
      a: 'Calcula la cuota mensual total de comprar en Estado B (hipoteca P&I según precio, entrada, tipo e interés + property tax + seguro de hogar + HOA) y la enfrenta tanto a un alquiler comparable en Estado B como a tu situación actual en Estado A.',
    },
    {
      q: '¿Cómo se calcula el umbral de equilibrio de mudanza (Break-Even Relocation)?',
      a: 'Suma tu desembolso único de mudanza y compraventa y lo divide por el ahorro neto mensual tras impuestos y vivienda. Así sabes en qué mes y año recuperas el coste de mudarte y cuál es tu saldo acumulado a 3 y 5 años.',
    },
  ],
  disclaimerText:
    'Simulador 100 % client-side para compradores y propietarios que cambian de estado en EE. UU. Modela impuestos federales, estatales, FICA, property tax, amortización hipotecaria, seguro de hogar y gastos únicos de mudanza/compraventa. Uso educativo: los tipos municipales, exenciones homestead, deducciones detalladas y primas reales varían según condado y aseguradora; verifica con un CPA o prestamista local.',
  footerPrivacyNote: 'Simulador fiscal e inmobiliario local · Cero almacenamiento en servidor',
  noStateTaxNote: '0 % impuesto estatal salarial',
  pa401kNote: 'PA grava aportaciones 401(k)',
  backToCatalog: '← Volver al catálogo bastelar.com',
  backToCatalogShort: '← bastelar.com',
  howToTitle: 'Cómo usar este simulador de mudanza paso a paso',
  howToSubtitle: 'Cuatro pasos claros para evaluar tu carga fiscal combinada, vivienda en destino y plazo de amortización.',
  howToSteps: [
    {
      title: '1. Elige Estado A, Estado B y salario anual',
      body: 'Selecciona una ruta frecuente o tus propios estados, introduce el salario bruto anual (y una oferta opcional en Estado B), estado civil y deducciones pre-impuestos.',
    },
    {
      title: '2. Configura tu vivienda actual y en destino',
      body: 'Elige Propiedad/Compra o Alquiler en cada estado. Si tienes una hipoteca fija baja en Estado A, introduce tu cuota P&I directa junto con valor de vivienda, property tax %, seguro de hogar y HOA.',
    },
    {
      title: '3. Contrasta carga fiscal combinada y Alquiler vs. Compra',
      body: 'Revisa el bloque de IRPF estatal + Property Tax y compara comprar frente a alquilar en el Estado B para ver cuánto ahorro fiscal neto permanece.',
    },
    {
      title: '4. Añade costes únicos de mudanza y compraventa',
      body: 'Incluye gastos de mudanza y cierre inmobiliario para estimar en cuántos meses se recupera la inversión y tu balance acumulado a 3 y 5 años.',
    },
  ],
  exampleTitle: 'Ejemplo práctico: propietario que se muda de California a Texas',
  exampleSubtitle: 'Hogar casado con declaración conjunta y $160,000 brutos anuales comparando una hipoteca bloqueada al 3.5 % en CA ($820k) frente a comprar por $550k en TX al 6.35 %.',
  exampleRows: [
    { label: 'Bajada de IRPF estatal (CA → TX)', value: 'Aprox. −$7,500 a −$8,500 / año' },
    { label: 'Subida de property tax (0.75 % CA → 1.82 % TX)', value: 'Aprox. +$3,800 / año' },
    { label: 'Cambio en seguro de hogar y HOA', value: 'Aprox. +$700 a +$1,500 / año' },
    { label: 'Coste único de mudanza + compraventa', value: '$24,000 iniciales (Año 0)' },
  ],
  exampleTakeaway:
    'Aunque el salario bruto no cambie, un property tax más alto en Texas y un nuevo tipo hipotecario absorben parte importante del ahorro en IRPF estatal. Revisar la carga fiscal combinada y la curva a 7 años ayuda a fijar expectativas reales.',
  relatedToolsTitle: 'Herramientas relacionadas',
  relatedToolsSubtitle: 'Simuladores y guías prácticas del catálogo bastelar.com sobre salarios en EE. UU., ayudas e hipotecas.',
  viewFullCatalog: 'Ver catálogo completo de bastelar.com →',
  aboutTitle: 'Sobre nosotros · bastelar.com',
  aboutP1:
    'StateMoveCue forma parte de bastelar.com, una iniciativa digital independiente operada por Bastelar Digital (Madrid, España). Desarrollamos guías prácticas y simuladores deterministas orientados a comparar decisiones de fiscalidad, salario y vivienda de forma transparente y sin registro.',
  aboutP2:
    'Cada herramienta sigue un enfoque editorial sobrio y de verificación periódica: los tramos fiscales, deducciones estándar y tipos medios de property tax se revisan frente a referencias públicas, y todos los modelos se ejecutan localmente en tu navegador.',
  aboutP3:
    'Nota metodológica: esta utilidad tiene carácter estrictamente orientativo y educativo. No incluye todos los impuestos municipales, exenciones homestead ni deducciones detalladas, y no constituye asesoramiento fiscal, legal ni financiero vinculante.',
  privacySectionTitle: 'Privacidad y ejecución local',
  privacySectionBody:
    'StateMoveCue funciona 100 % en el navegador sin redes publicitarias activas, sin cookies de anuncios de terceros y sin envío de datos a servidores. Tus cifras y notas permanecen en tu dispositivo salvo que exportes un archivo o copies un enlace.',
  privacyPolicyLinkLabel: 'Leer Política de Privacidad completa (bastelar.com/privacy/)',
  cookiesSectionTitle: 'Política de Cookies y almacenamiento local',
  cookiesSectionBody:
    'No instalamos cookies publicitarias ni de analítica de seguimiento. Solo guardamos preferencias estrictamente técnicas en localStorage para conservar tu escenario y tu idioma entre visitas.',
  storageKeyStateDesc: 'parámetros del escenario y notas guardadas localmente',
  storageKeyLangDesc: 'idioma de interfaz seleccionado',
  legalSectionTitle: 'Aviso Legal',
  legalSectionBody:
    'Publicado por Bastelar Digital con fines informativos y de planificación. No se garantiza la vigencia exacta frente a cambios normativos locales; contrasta siempre las cifras con un profesional fiscal o entidad financiera.',
  contactSectionTitle: 'Contacto y derechos de privacidad',
  contactSectionBody:
    'Para soporte técnico, sugerencias, correcciones o ejercicio de derechos de privacidad relacionados con bastelar.com, escríbenos a:',
  footerCatalogLabel: 'Catálogo bastelar.com',
  footerPrivacyLabel: 'Privacidad',
  footerCookiesLabel: 'Cookies y almacenamiento',
  footerLegalLabel: 'Aviso Legal',
  footerContactLabel: 'Contacto',
  footerAboutLabel: 'Sobre nosotros',
  bannerTitle: 'Aviso de privacidad y almacenamiento',
  bannerBody: 'Se ha detectado analítica opcional o almacenamiento no técnico. Elige cómo deseas continuar o consulta nuestra política.',
  bannerEssentialOnly: 'Solo esenciales',
  bannerAccept: 'Aceptar',
};

const FR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Impôt d’État vs Taxe Foncière & Coût d’Achat Immobilier entre États US',
  metaDescription:
    'Comparez impôt d’État + taxe foncière (property tax), location vs achat dans l’État de destination et seuil de rentabilité du déménagement.',
  navComparator: 'Simulateur',
  navCombinedTax: 'Fiscalité Combinée',
  navRentVsBuy: 'Louer vs Acheter',
  navBreakEven: 'Point Mort',
  navGuide: 'Guide',
  heroTitle: 'Simulateur Fiscal (Income Tax + Property Tax) & Logement pour Acheteurs entre États US',
  heroSubtitle:
    'Comparez impôt d’État + taxe foncière, location contre achat dans l’État cible et délai d’amortissement de votre déménagement.',
  combinedTaxBlockTitle: 'Charge fiscale combinée : Impôt d’État + Taxe foncière',
  rentVsBuyBlockTitle: 'Simulateur Louer vs Acheter dans l’État de destination',
  breakEvenRelocBlockTitle: 'Seuil d’équilibre du déménagement (frais de notaire & déménagement inclus)',
  programmaticTitle: 'Corridors fréquents : Property Tax vs State Income Tax',
  backToCatalog: '← Tous les outils · bastelar.com',
  relatedToolsTitle: 'Outils associés',
};

const DE_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Grundsteuer vs. Einkommensteuer & Eigenheimkosten nach Bundesstaaten-Umzug',
  metaDescription:
    'Vergleichen Sie Einkommensteuer + Property Tax kombiniert, Mieten vs. Kaufen im Zielstaat sowie die Umzugs-Amortisation für Immobilienkäufer in den USA.',
  navComparator: 'Simulator',
  navCombinedTax: 'Steuerlast',
  navRentVsBuy: 'Mieten vs. Kaufen',
  navBreakEven: 'Break-Even',
  navGuide: 'Ratgeber',
  heroTitle: 'Steuer- & Immobilien-Umzugssimulator (Income Tax + Property Tax) für US-Bundesstaaten',
  heroSubtitle:
    'Vergleichen Sie kombinierte Einkommen- und Grundsteuern, Mieten vs. Kaufen im Zielstaat sowie die Amortisation Ihrer Umzugs- und Kaufnebenkosten.',
  combinedTaxBlockTitle: 'Kombinierte Steuerlast: State Income Tax + Property Tax',
  rentVsBuyBlockTitle: 'Mieten vs. Kaufen im Zielstaat',
  breakEvenRelocBlockTitle: 'Umzugs-Amortisation (inkl. Umzugs- und Kaufnebenkosten)',
  programmaticTitle: 'Beliebte Korridore: Property Tax vs. State Income Tax',
  backToCatalog: '← Zur Übersicht · bastelar.com',
  relatedToolsTitle: 'Ähnliche Tools',
  relatedToolsSubtitle: 'Ergänzende Simulatoren und Praxisleitfäden aus dem Katalog von bastelar.com.',
  viewFullCatalog: 'Gesamten Katalog bastelar.com öffnen →',
  howToTitle: 'Schritt-für-Schritt-Anleitung für diesen Simulator',
  aboutTitle: 'Über StateMoveCue & bastelar.com',
  privacySectionTitle: 'Datenschutz & lokale Ausführung',
  cookiesSectionTitle: 'Cookies & lokaler Speicher',
  legalSectionTitle: 'Impressum & Rechtlicher Hinweis',
  contactSectionTitle: 'Kontakt & Datenschutzanfragen',
  footerCatalogLabel: 'bastelar.com Übersicht',
  footerPrivacyLabel: 'Datenschutz',
  footerCookiesLabel: 'Cookies & Speicher',
  footerLegalLabel: 'Impressum',
  footerContactLabel: 'Kontakt',
  footerAboutLabel: 'Über uns',
};

const PT_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Imposto Estadual vs. Property Tax e Custo de Casa Própria entre Estados',
  metaDescription:
    'Compare imposto estadual + property tax combinados, arrendar vs. comprar no estado destino e ponto de equilíbrio da mudança para proprietários nos EUA.',
  navComparator: 'Simulador',
  navCombinedTax: 'Carga Fiscal',
  navRentVsBuy: 'Arrendar vs. Comprar',
  navBreakEven: 'Equilíbrio',
  navGuide: 'Guia',
  heroTitle: 'Simulador Fiscal (Income Tax + Property Tax) e Habitação para Proprietários entre Estados',
  heroSubtitle:
    'Combine imposto estadual e property tax, simule arrendar vs. comprar no estado de destino e calcule quando a mudança se paga após custos de transação.',
  combinedTaxBlockTitle: 'Carga fiscal combinada: State Income Tax + Property Tax',
  rentVsBuyBlockTitle: 'Simulador Arrendar vs. Comprar no estado destino',
  breakEvenRelocBlockTitle: 'Ponto de equilíbrio da mudança (incluindo custos de mudança e escritura)',
  programmaticTitle: 'Corredores populares: Property Tax vs. State Income Tax',
};

const AR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — ضريبة العقار مقابل ضريبة دخل الولاية وتكلفة تملك منزل بعد الضرائب',
  metaDescription:
    'قارن ضريبة الدخل وضريبة العقار معاً بين الولايات الأمريكية، الإيجار مقابل الشراء في ولاية الوجهة، ونقطة تعادل الانتقال للمشترين والملاك.',
  navComparator: 'المحاكي',
  navCombinedTax: 'الضرائب المجمعة',
  navRentVsBuy: 'إيجار أم شراء',
  navBreakEven: 'نقطة التعادل',
  navGuide: 'الدليل',
  heroTitle: 'محاكي الضرائب وتكلفة السكن لمشتري وملاك المنازل عند الانتقال بين الولايات',
  heroSubtitle:
    'اجمع ضريبة دخل الولاية مع ضريبة العقار السنوية، وقارن الإيجار مقابل الشراء في ولاية الوجهة، واحسب مدة استرداد تكاليف الانتقال والإغلاق العقاري.',
  combinedTaxBlockTitle: 'العبء الضريبي المجمع: ضريبة دخل الولاية + ضريبة العقار',
  rentVsBuyBlockTitle: 'محاكي الإيجار مقابل الشراء في ولاية الوجهة',
  breakEvenRelocBlockTitle: 'نقطة تعادل الانتقال (شاملة تكاليف النقل والإغلاق)',
  programmaticTitle: 'مسارات شائعة: ضريبة العقار مقابل ضريبة الدخل',
};

const HI_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — प्रॉपर्टी टैक्स बनाम स्टेट इनकम टैक्स और घर खरीदने की वास्तविक लागत',
  metaDescription:
    'अमेरिकी राज्यों के बीच स्टेट इनकम टैक्स + प्रॉपर्टी टैक्स, गंतव्य राज्य में किराया बनाम खरीद, और मूविंग खर्चों के बाद ब्रेक-ईवन की तुलना करें।',
  navComparator: 'सिम्युलेटर',
  navCombinedTax: 'संयुक्त कर',
  navRentVsBuy: 'किराया बनाम खरीद',
  navBreakEven: 'ब्रेक-ईवन',
  navGuide: 'गाइड',
  heroTitle: 'अंतर-राज्य घर खरीदारों और मालिकों के लिए टैक्स व आवास प्रभाव सिम्युलेटर',
  heroSubtitle:
    'स्टेट इनकम टैक्स और प्रॉपर्टी टैक्स को एक साथ जोड़ें, गंतव्य राज्य में किराए बनाम घर खरीद की तुलना करें और मूविंग व क्लोजिंग खर्चों का ब्रेक-ईवन निकालें।',
  combinedTaxBlockTitle: 'संयुक्त राज्य कर: स्टेट इनकम टैक्स + प्रॉपर्टी टैक्स',
  rentVsBuyBlockTitle: 'गंतव्य राज्य में किराया बनाम खरीद सिम्युलेटर',
  breakEvenRelocBlockTitle: 'स्थानांतरण ब्रेक-ईवन सीमा (मूविंग और क्लोजिंग लागत सहित)',
  programmaticTitle: 'प्रमुख राज्य मार्ग: प्रॉपर्टी टैक्स बनाम स्टेट इनकम टैक्स',
};

const RU_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Налог на недвижимость vs подоходный налог штата и стоимость владения домом',
  metaDescription:
    'Сравните налог штата + налог на недвижимость (Property Tax), аренду и покупку жилья в новом штате и срок окупаемости переезда.',
  navComparator: 'Симулятор',
  navCombinedTax: 'Общие налоги',
  navRentVsBuy: 'Аренда vs Покупка',
  navBreakEven: 'Окупаемость',
  navGuide: 'Гид',
  heroTitle: 'Налоговый и жилищный симулятор для покупателей и владельцев домов при переезде по США',
  heroSubtitle:
    'Сложите налог на доход штата и налог на недвижимость, сравните аренду и покупку в целевом штате и рассчитайте срок окупаемости переезда.',
  combinedTaxBlockTitle: 'Совокупная налоговая нагрузка: State Income Tax + Property Tax',
  rentVsBuyBlockTitle: 'Симулятор «Аренда vs Покупка» в целевом штате',
  breakEvenRelocBlockTitle: 'Точка безубыточности переезда (с учётом переезда и сделки)',
  programmaticTitle: 'Популярные направления: Property Tax vs State Income Tax',
};

const ZH_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — 美国跨州搬迁州所得税 vs 房产税及税后购房持房成本模拟器',
  metaDescription:
    '对比美国各州州所得税与房产税总负担、迁入州租房 vs 买房月供对比，以及计入搬家和交易税费后的搬迁回本周期。',
  navComparator: '模拟器',
  navCombinedTax: '综合税负',
  navRentVsBuy: '租房 vs 买房',
  navBreakEven: '回本阈值',
  navGuide: '购房指南',
  heroTitle: '美国跨州购房与房主税务及住房成本模拟器（州所得税 + 房产税）',
  heroSubtitle:
    '合并计算州所得税与年度房产税，直观对比迁入州租房与买房（月供+房产税+房屋保险），并测算搬家及房屋过户费用的回本周期。',
  combinedTaxBlockTitle: '综合州税负：州所得税 + 房产税（Property Tax）',
  rentVsBuyBlockTitle: '迁入州「租房 vs 买房」对比模拟器',
  breakEvenRelocBlockTitle: '搬迁回本阈值（含搬家与买卖过户交易成本）',
  programmaticTitle: '热门跨州路线：房产税 vs 州所得税对比',
};

const JA_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — 米国州間移住の固定資産税 vs 州所得税・税引後マイホーム維持費シミュレーター',
  metaDescription:
    '州所得税と固定資産税（Property Tax）の合算比較、移住先での賃貸 vs 購入シミュレーション、引越し・売買諸費用を含めた損益分岐期間を算出。',
  navComparator: 'シミュレーター',
  navCombinedTax: '合算税負担',
  navRentVsBuy: '賃貸 vs 購入',
  navBreakEven: '損益分岐',
  navGuide: 'オーナーガイド',
  heroTitle: '米国州間移住の住宅購入者・持ち家向け税制＆住居費シミュレーター',
  heroSubtitle:
    '州所得税と年間Property Taxを合算し、移住先での賃貸と購入（住宅ローン＋固定資産税＋住宅保険）を比較、引越し・諸費用の回収期間を算出します。',
  combinedTaxBlockTitle: '合算税負担：州所得税（Income Tax）＋ 固定資産税（Property Tax）',
  rentVsBuyBlockTitle: '移住先での「賃貸 vs 購入」シミュレーター',
  breakEvenRelocBlockTitle: '移住の損益分岐ライン（引越し費用・不動産諸費用込み）',
  programmaticTitle: '主要州間ルート：固定資産税 vs 州所得税の比較',
};

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  en: EN_BUNDLE,
  es: ES_BUNDLE,
  fr: FR_BUNDLE,
  de: DE_BUNDLE,
  pt: PT_BUNDLE,
  ar: AR_BUNDLE,
  hi: HI_BUNDLE,
  ru: RU_BUNDLE,
  zh: ZH_BUNDLE,
  ja: JA_BUNDLE,
};

export function detectInitialLanguage(): LangCode {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase() as LangCode | undefined;
  if (urlLang && urlLang in TRANSLATIONS) {
    return urlLang;
  }
  try {
    const saved = window.localStorage.getItem('statemovecue_lang_v1') as LangCode | null;
    if (saved && saved in TRANSLATIONS) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  const nav = (window.navigator.language || 'en').slice(0, 2).toLowerCase() as LangCode;
  if (nav in TRANSLATIONS) {
    return nav;
  }
  return 'en';
}
