import { CANONICAL_ORIGIN } from '../utils/stateMoveEngine';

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

export function getCanonicalUrlForLang(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export interface TranslationBundle {
  metaTitle: string;
  metaDescription: string;
  navComparator: string;
  navBreakdown: string;
  navBreakEven: string;
  navGuide: string;
  navFaq: string;
  heroTitle: string;
  heroSubtitle: string;
  heroMetaLine: string;
  presetCaTx: string;
  presetNyFl: string;
  presetCaWa: string;
  presetHighCaTx: string;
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
  monthlyRentMortgageLabel: string;
  propertyTaxModeLabel: string;
  propModePercent: string;
  propModeDirect: string;
  homeValueLabel: string;
  propTaxPctLabel: string;
  monthlyPropTaxLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  kpiNetGainTitle: string;
  kpiDestTakeHomeTitle: string;
  kpiBreakEvenTitle: string;
  kpiPostHousingDeltaTitle: string;
  annualSuffix: string;
  monthlySuffix: string;
  paycheckEqualLabel: string;
  postHousingEqualLabel: string;
  housingDisabledHint: string;
  tableHeading: string;
  colMetric: string;
  colDelta: string;
  rowGrossSalary: string;
  rowPreTax401k: string;
  rowPreTaxHsa: string;
  rowPreTaxMed: string;
  rowFedTax: string;
  rowStateTax: string;
  rowFicaTax: string;
  rowTotalTax: string;
  rowAnnualTakeHome: string;
  rowMonthlyTakeHome: string;
  rowMonthlyRent: string;
  rowMonthlyPropTax: string;
  rowAnnualHousingTotal: string;
  rowMonthlyNetHousing: string;
  rowAnnualNetHousing: string;
  rowBreakEvenPaycheck: string;
  rowBreakEvenHousing: string;
  chartComparisonTitle: string;
  chartComparisonSubtitle: string;
  chartCurveTitle: string;
  chartCurveSubtitle: string;
  legendNetAfterHousing: string;
  legendHousingPropTax: string;
  legendStateTax: string;
  legendFedFicaPreTax: string;
  legendStateATarget: string;
  legendStateBLine: string;
  legendBreakEvenDot: string;
  schemaTitle: string;
  schemaSubtitle: string;
  schemaStep1: string;
  schemaStep2: string;
  schemaStep3: string;
  schemaStep4: string;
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
}

const EN_BUNDLE: TranslationBundle = {
  metaTitle: 'StateMoveCue — Moving from California to Texas Salary, Take-Home & Break-Even Calculator',
  metaDescription:
    'Compare State A vs. State B take-home pay, New York vs. Florida net pay difference, rent or mortgage, property tax, and break-even gross salary in your browser.',
  navComparator: 'Comparator',
  navBreakdown: 'Breakdown',
  navBreakEven: 'Break-Even',
  navGuide: 'Relocation Guide',
  navFaq: 'FAQ',
  heroTitle: 'State-to-State Relocation Paycheck, Housing & Break-Even Salary Comparator',
  heroSubtitle:
    'Compare State A vs. State B take-home pay, state income tax savings, monthly rent or mortgage, local property tax, and the exact break-even gross salary needed to match purchasing power.',
  heroMetaLine: '100% client-side · Zero uploads · Deterministic US tax & housing model',
  presetCaTx: 'CA → TX · $140k Single',
  presetNyFl: 'NY → FL · $165k Married',
  presetCaWa: 'CA → WA · $180k Single',
  presetHighCaTx: 'CA → TX · $250k High Earner',
  presetsLabel: 'Quick presets',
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
  inputsHeading: 'Relocation parameters',
  originStateLabel: 'Origin State (State A)',
  destinationStateLabel: 'Destination State (State B)',
  swapStates: 'Swap A ↔ B',
  annualGrossLabel: 'Annual Gross Salary (State A)',
  customDestSalaryToggle: 'Adjust State B gross offer separately',
  destGrossLabel: 'Offer Gross Salary (State B)',
  filingStatusLabel: 'Federal & State Filing Status',
  filingSingle: 'Single',
  filingMarriedJoint: 'Married Filing Jointly',
  filingHeadHousehold: 'Head of Household',
  preTaxHeading: 'Annual pre-tax payroll deductions',
  preTax401kLabel: '401(k) Contribution',
  preTaxHsaLabel: 'HSA / FSA',
  preTaxMedicalLabel: 'Medical / Dental / Vision',
  housingToggleLabel: 'Include housing & property tax adjustment',
  housingSectionHeading: 'Housing & property tax comparison',
  stateALabel: 'State A',
  stateBLabel: 'State B',
  monthlyRentMortgageLabel: 'Monthly Rent / Mortgage',
  propertyTaxModeLabel: 'Property tax input',
  propModePercent: '% of Home Value',
  propModeDirect: '$/month direct',
  homeValueLabel: 'Home Value',
  propTaxPctLabel: 'Annual Property Tax %',
  monthlyPropTaxLabel: 'Monthly Property Tax',
  notesLabel: 'Relocation notes (saved locally)',
  notesPlaceholder: 'Add offer details, commute notes, or HOA estimates (never enter SSN or bank info)...',
  kpiNetGainTitle: 'Paycheck Net Gain (B vs A)',
  kpiDestTakeHomeTitle: 'State B Take-Home Pay',
  kpiBreakEvenTitle: 'Break-Even Gross in State B',
  kpiPostHousingDeltaTitle: 'Net After Housing Delta',
  annualSuffix: '/yr',
  monthlySuffix: '/mo',
  paycheckEqualLabel: 'Paycheck parity',
  postHousingEqualLabel: 'Post-housing parity',
  housingDisabledHint: 'Housing adjustment off (equal to paycheck gain)',
  tableHeading: 'Side-by-side payroll & housing breakdown',
  colMetric: 'Line item',
  colDelta: 'Difference (B − A)',
  rowGrossSalary: 'Annual Gross Salary',
  rowPreTax401k: 'Pre-Tax 401(k)',
  rowPreTaxHsa: 'Pre-Tax HSA / FSA',
  rowPreTaxMed: 'Pre-Tax Medical',
  rowFedTax: 'Federal Income Tax',
  rowStateTax: 'State Income Tax',
  rowFicaTax: 'FICA (Social Security + Medicare)',
  rowTotalTax: 'Total Taxes',
  rowAnnualTakeHome: 'Annual Take-Home Pay',
  rowMonthlyTakeHome: 'Monthly Take-Home Pay',
  rowMonthlyRent: 'Monthly Rent / Mortgage',
  rowMonthlyPropTax: 'Monthly Property Tax',
  rowAnnualHousingTotal: 'Annual Housing + Property Tax',
  rowMonthlyNetHousing: 'Monthly Net After Housing',
  rowAnnualNetHousing: 'Annual Net After Housing',
  rowBreakEvenPaycheck: 'Break-Even Gross (Paycheck)',
  rowBreakEvenHousing: 'Break-Even Gross (After Housing)',
  chartComparisonTitle: 'Annual allocation: State A vs. State B',
  chartComparisonSubtitle: 'Compares disposable net after housing, housing + property tax, state tax, and federal/FICA/pre-tax.',
  chartCurveTitle: 'Break-even gross salary curve in State B',
  chartCurveSubtitle: 'Shows how gross pay in State B translates to disposable net compared with your State A baseline.',
  legendNetAfterHousing: 'Net After Housing (or Take-Home)',
  legendHousingPropTax: 'Housing + Property Tax',
  legendStateTax: 'State Tax',
  legendFedFicaPreTax: 'Federal + FICA + Pre-Tax',
  legendStateATarget: 'State A Target Net',
  legendStateBLine: 'State B Net Curve',
  legendBreakEvenDot: 'Break-Even Gross',
  schemaTitle: 'Deterministic calculation flow (StateMoveCue)',
  schemaSubtitle: 'How StateMoveCue isolates state tax savings, housing/property tax drag, and break-even salary.',
  schemaStep1: '1. Gross & Pre-Tax',
  schemaStep2: '2. Fed + FICA + State Tax',
  schemaStep3: '3. Housing & Property Tax',
  schemaStep4: '4. Net Delta & Break-Even',
  guideTitle: 'How State Income Tax, Housing & Property Tax Shape Your Real Relocation Pay',
  guideSec1Title: 'Why comparing gross salary alone misleads in a state-to-state move',
  guideSec1Body1:
    'A $150,000 offer in California or New York does not produce the same disposable paycheck as a $150,000 offer in Texas, Florida, or Washington. Federal progressive tax brackets, Social Security (6.2% up to the wage base), Medicare (1.45% plus 0.9% over thresholds), and Section 125 pre-tax deductions remain anchored to federal rules—meaning your state income tax bracket is the primary payroll wedge between State A and State B.',
  guideSec1Body2:
    'Moving from a high progressive-tax state such as California (up to 13.3% including Mental Health surtax plus SDI) or New York to a 0% wage-income-tax state immediately lifts monthly take-home pay. However, evaluating paycheck parity alone misses the second half of household cash flow: local shelter costs and annual property taxes.',
  guideSec2Title: 'The housing and property tax offset: keeping vs. absorbing tax savings',
  guideSec2Body1:
    'States without personal income tax frequently rely on higher property taxes or local fees to fund municipal budgets and schools. For instance, moving from California to Texas can save thousands in state income tax, yet buying a home in Texas with a 1.65%–2.10% effective property tax rate versus California’s ~0.75% Prop 13 baseline can absorb part of that payroll windfall.',
  guideSec2Body2:
    'By separating monthly rent or mortgage payments and annual property tax for both State A and State B, StateMoveCue isolates your Net After Housing. You see instantly whether the move generates true net surplus or if housing and local property taxes neutralize the tax advantage.',
  guideSec3Title: 'Interpreting Break-Even Gross Salary when negotiating an offer or transfer',
  guideSec3Body1:
    'When an employer proposes a cost-of-living salary adjustment—or when you compare a remote transfer against a local offer—you need to know the exact floor where purchasing power stays intact. StateMoveCue solves deterministically for two thresholds: Paycheck Break-Even Gross (matching State A take-home pay) and Post-Housing Break-Even Gross (matching State A disposable income after rent/mortgage and property tax).',
  guideSec3Body2:
    'If your current State A take-home is $100,000 and State B requires only $91,500 gross after housing to yield the same monthly surplus, any offer above $91,500 increases your real savings rate. Conversely, if higher property taxes push your Post-Housing Break-Even above your State A gross salary, you have clear quantitative leverage to negotiate.',
  faqTitle: 'Frequently asked questions on state-to-state relocation pay',
  faqs: [
    {
      q: 'How much take-home pay do you save moving from California to Texas or New York to Florida?',
      a: 'Because Texas and Florida impose 0% state personal income tax on wages, a single filer earning $140,000 moving from California to Texas typically saves roughly $9,000 to $10,500 per year in state income and payroll taxes alone, before accounting for rent, mortgage, or Texas property taxes.',
    },
    {
      q: 'Why does property tax matter in zero-income-tax states?',
      a: 'States like Texas or New Hampshire fund public services largely through property taxes rather than state income taxes. If you buy a home in State B with a higher effective property tax rate, the monthly escrow cost directly reduces your Net After Housing even when your paycheck withholding drops.',
    },
    {
      q: 'What is the difference between Paycheck Break-Even and Post-Housing Break-Even?',
      a: 'Paycheck Break-Even Gross is the salary in State B that matches your State A take-home pay before housing costs. Post-Housing Break-Even Gross includes monthly rent or mortgage and property taxes in both states, showing the gross salary needed to preserve your exact disposable cash flow.',
    },
    {
      q: 'How can I share a relocation scenario with my partner or recruiter?',
      a: 'Click "Copy share link" or "WhatsApp" in the toolbar. StateMoveCue encodes your non-sensitive scenario parameters directly into the URL hash (#m=...) so anyone opening the link sees the exact State A vs. State B comparison locally in their browser.',
    },
  ],
  disclaimerText:
    '100% client-side state-to-state relocation paycheck, housing/property tax & break-even salary comparator (State A vs. State B) modeling annual and monthly take-home pay differences, optional rent/mortgage and property tax adjustments, and break-even gross salary in the destination state. Educational and relocation-planning utility only — tax brackets, local/city taxes, property tax assessments, housing costs, and payroll withholdings vary by jurisdiction, filing status, and annual updates; verify figures with a CPA or local tax/housing sources. Never enter SSNs, bank details, exact home addresses, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  footerPrivacyNote: 'Client-side deterministic calculator · Zero server storage',
  noStateTaxNote: '0% wage income tax',
  pa401kNote: 'PA taxes 401(k) deferrals',
};

const ES_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Comparador de Mudanza entre Estados, Salario Neto, Vivienda y Break-Even',
  metaDescription:
    'Compara el salario neto (take-home pay) entre Estado A y Estado B, impuestos estatales, alquiler o hipoteca, property tax y salario bruto de equivalencia en tu navegador.',
  navComparator: 'Comparador',
  navBreakdown: 'Desglose',
  navBreakEven: 'Equivalencia',
  navGuide: 'Guía Fiscal',
  navFaq: 'Preguntas',
  heroTitle: 'Comparador de Salario Neto, Vivienda, Property Tax y Equivalencia al Mudarse de Estado',
  heroSubtitle:
    'Compara Estado A frente a Estado B manteniendo el mismo salario bruto o ajustándolo, mide el ahorro neto fiscal en nómina, descuenta alquiler/hipoteca y property tax y calcula el salario bruto de equivalencia (Break-Even).',
  heroMetaLine: '100 % en el navegador · Sin subidas · Motor determinista fiscal y de vivienda en EE. UU.',
  presetCaTx: 'CA → TX · $140k Soltero',
  presetNyFl: 'NY → FL · $165k Casado',
  presetCaWa: 'CA → WA · $180k Soltero',
  presetHighCaTx: 'CA → TX · $250k Alto Ingreso',
  presetsLabel: 'Preajustes rápidos',
  copyLink: 'Copiar enlace',
  copied: 'Enlace copiado',
  shareWhatsApp: 'WhatsApp',
  exportCsv: 'Exportar CSV',
  exportJson: 'Exportar JSON',
  importJson: 'Importar JSON',
  printReport: 'Imprimir informe',
  resetDefaults: 'Restablecer',
  importSuccess: 'Escenario importado desde JSON.',
  importError: 'Archivo JSON de escenario no válido.',
  inputsHeading: 'Parámetros de mudanza',
  originStateLabel: 'Estado de Origen (Estado A)',
  destinationStateLabel: 'Estado de Destino (Estado B)',
  swapStates: 'Intercambiar A ↔ B',
  annualGrossLabel: 'Salario Bruto Anual (Estado A)',
  customDestSalaryToggle: 'Ajustar salario bruto ofertado en Estado B',
  destGrossLabel: 'Salario Bruto Ofertado (Estado B)',
  filingStatusLabel: 'Estado Civil Fiscal (Filing Status)',
  filingSingle: 'Soltero (Single)',
  filingMarriedJoint: 'Casado declaración conjunta',
  filingHeadHousehold: 'Cabeza de familia (HoH)',
  preTaxHeading: 'Deducciones anuales pre-impuestos',
  preTax401kLabel: 'Aportación 401(k)',
  preTaxHsaLabel: 'HSA / FSA',
  preTaxMedicalLabel: 'Seguro médico / dental',
  housingToggleLabel: 'Incluir ajuste de vivienda y property tax',
  housingSectionHeading: 'Comparativa de vivienda y property tax',
  stateALabel: 'Estado A',
  stateBLabel: 'Estado B',
  monthlyRentMortgageLabel: 'Alquiler o Hipoteca mensual',
  propertyTaxModeLabel: 'Cálculo de Property Tax',
  propModePercent: '% sobre valor vivienda',
  propModeDirect: '$/mes directo',
  homeValueLabel: 'Valor de la vivienda',
  propTaxPctLabel: 'Property Tax anual %',
  monthlyPropTaxLabel: 'Property Tax mensual',
  notesLabel: 'Notas de mudanza (guardado local)',
  notesPlaceholder: 'Anota detalles de oferta o vivienda (nunca introduzcas SSN ni datos bancarios)...',
  kpiNetGainTitle: 'Ahorro Neto en Nómina (B vs A)',
  kpiDestTakeHomeTitle: 'Take-Home Pay en Estado B',
  kpiBreakEvenTitle: 'Salario Bruto Equivalente (B)',
  kpiPostHousingDeltaTitle: 'Diferencia Neta Tras Vivienda',
  annualSuffix: '/año',
  monthlySuffix: '/mes',
  paycheckEqualLabel: 'Equivalencia de nómina',
  postHousingEqualLabel: 'Equivalencia tras vivienda',
  housingDisabledHint: 'Vivienda desactivada (igual al ahorro en nómina)',
  tableHeading: 'Desglose comparativo Estado A vs. Estado B',
  colMetric: 'Concepto',
  colDelta: 'Diferencia (B − A)',
  rowGrossSalary: 'Salario Bruto Anual',
  rowPreTax401k: '401(k) Pre-Impuestos',
  rowPreTaxHsa: 'HSA / FSA Pre-Impuestos',
  rowPreTaxMed: 'Seguro Médico Pre-Impuestos',
  rowFedTax: 'Impuesto Federal (Federal Tax)',
  rowStateTax: 'Impuesto Estatal (State Tax)',
  rowFicaTax: 'FICA (Seguridad Social + Medicare)',
  rowTotalTax: 'Total Impuestos',
  rowAnnualTakeHome: 'Salario Neto Anual (Take-Home)',
  rowMonthlyTakeHome: 'Salario Neto Mensual',
  rowMonthlyRent: 'Alquiler / Hipoteca Mensual',
  rowMonthlyPropTax: 'Property Tax Mensual',
  rowAnnualHousingTotal: 'Vivienda + Property Tax Anual',
  rowMonthlyNetHousing: 'Neto Mensual Tras Vivienda',
  rowAnnualNetHousing: 'Neto Anual Tras Vivienda',
  rowBreakEvenPaycheck: 'Bruto Break-Even (Nómina)',
  rowBreakEvenHousing: 'Bruto Break-Even (Tras Vivienda)',
  chartComparisonTitle: 'Distribución anual: Estado A frente a Estado B',
  chartComparisonSubtitle: 'Compara neto disponible tras vivienda, coste de vivienda/property tax, impuesto estatal y federal/FICA.',
  chartCurveTitle: 'Curva de salario bruto de equivalencia en Estado B',
  chartCurveSubtitle: 'Muestra cómo escala tu neto disponible en Estado B frente al objetivo del Estado A.',
  legendNetAfterHousing: 'Neto tras vivienda (o Take-Home)',
  legendHousingPropTax: 'Vivienda + Property Tax',
  legendStateTax: 'Impuesto Estatal',
  legendFedFicaPreTax: 'Federal + FICA + Pre-Tax',
  legendStateATarget: 'Objetivo Neto Estado A',
  legendStateBLine: 'Curva Neta Estado B',
  legendBreakEvenDot: 'Bruto Break-Even',
  schemaTitle: 'Flujo determinista de cálculo (StateMoveCue)',
  schemaSubtitle: 'Cómo aislamos el ahorro fiscal estatal, el impacto de vivienda/property tax y el salario break-even.',
  schemaStep1: '1. Bruto y Pre-Tax',
  schemaStep2: '2. Fed + FICA + Estatal',
  schemaStep3: '3. Vivienda y Property Tax',
  schemaStep4: '4. Neto y Break-Even',
  guideTitle: 'Cómo Afectan el Impuesto Estatal, la Vivienda y el Property Tax a tu Mudanza',
  guideSec1Title: 'Por qué comparar solo el salario bruto engaña en una mudanza entre estados',
  guideSec1Body1:
    'Un salario bruto de $150,000 en California o Nueva York genera una nómina neta muy distinta a la de Texas, Florida o Washington. El impuesto federal progresivo, las cotizaciones FICA (6.2 % Seguridad Social hasta el tope salarial y 1.45 %+ Medicare) y las deducciones pre-impuestos siguen reglas federales constantes; la gran brecha en nómina nace en el impuesto estatal sobre la renta.',
  guideSec1Body2:
    'Pasar de tramos progresivos altos en California o Nueva York a un estado con 0 % de impuesto estatal sobre salarios eleva de inmediato el take-home pay anual y mensual. Sin embargo, mirar solo la nómina oculta la segunda mitad de tu presupuesto: el alquiler/hipoteca y el property tax local.',
  guideSec2Title: 'El efecto de la vivienda y el property tax sobre el ahorro en nómina',
  guideSec2Body1:
    'Los estados sin impuesto estatal sobre la renta suelen compensar su recaudación mediante property tax más altos. Por ejemplo, al mudarte de California a Texas puedes ahorrar miles de dólares en state income tax, pero una vivienda en Texas con property tax del 1.68 %–2.0 % frente al ~0.75 % de California puede absorber parte o la totalidad de ese ahorro fiscal si compras propiedad.',
  guideSec2Body2:
    'Al introducir por separado el alquiler o hipoteca mensual y el property tax anual en Estado A y Estado B, StateMoveCue calcula el Neto Disponible Tras Vivienda (Post-Housing Net) para verificar si la ganancia real se mantiene.',
  guideSec3Title: 'Cómo interpretar el umbral de equivalencia (Break-Even Gross Salary) al negociar',
  guideSec3Body1:
    'Si evalúas una oferta de traslado o ajuste geográfico salarial, necesitas saber el salario bruto mínimo en Estado B que iguala tu poder adquisitivo de Estado A. El motor resuelve de forma determinista dos umbrales: Break-Even de Nómina y Break-Even Tras Vivienda.',
  guideSec3Body2:
    'Cualquier oferta en Estado B por encima del Bruto Break-Even Tras Vivienda mejora tu capacidad de ahorro mensual real respecto a permanecer en el Estado A.',
  faqTitle: 'Preguntas frecuentes sobre mudanzas entre estados y salario neto',
  faqs: [
    {
      q: '¿Cuánto neto se ahorra al mudarse de California a Texas o de Nueva York a Florida?',
      a: 'Como Texas y Florida aplican un 0 % de impuesto estatal sobre salarios, una persona soltera con $140,000 brutos que pasa de California a Texas suele ahorrar entre $9,000 y $10,500 anuales solo en impuestos estatales, antes de descontar diferencias de alquiler, hipoteca o property tax.',
    },
    {
      q: '¿Por qué es clave incluir el property tax al comparar estados sin impuesto sobre la renta?',
      a: 'Varios estados sin impuesto estatal financian escuelas y servicios locales mediante tasas de property tax más elevadas. Evaluar el neto tras vivienda evita sobreestimar el ahorro real si planeas comprar casa en destino.',
    },
    {
      q: '¿Qué diferencia hay entre Break-Even de nómina y Break-Even tras vivienda?',
      a: 'El Break-Even de nómina iguala únicamente el take-home pay antes de vivienda; el Break-Even tras vivienda incluye alquiler/hipoteca y property tax en ambos estados para igualar el efectivo libre real.',
    },
    {
      q: '¿Cómo comparto este escenario de mudanza por enlace o WhatsApp?',
      a: 'Usa los botones "Copiar enlace" o "WhatsApp". Todos los parámetros no sensibles se codifican en el fragmento #m= de la URL para abrirse localmente sin servidores ni registros.',
    },
  ],
  disclaimerText:
    'Comparador 100 % client-side de nómina, vivienda/property tax y salario de equivalencia entre estados de EE. UU. (Estado A vs. Estado B). Herramienta educativa y de planificación: los tramos fiscales, impuestos locales/municipales, tasaciones de property tax y retenciones reales varían según jurisdicción y actualizaciones anuales; verifica los datos con un CPA o fuentes oficiales. Nunca introduzcas SSN, datos bancarios, direcciones exactas ni credenciales.',
  footerPrivacyNote: 'Calculadora determinista en el navegador · Cero almacenamiento en servidor',
  noStateTaxNote: '0 % impuesto estatal salarial',
  pa401kNote: 'PA grava aportaciones 401(k)',
};

const FR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Comparateur Salaire Net, Logement & Break-Even entre États US',
  metaDescription:
    'Comparez le salaire net État A vs État B (Californie vs Texas, New York vs Floride), impôt d’État, loyer/hypothèque, taxe foncière et salaire brut d’équilibre.',
  navComparator: 'Comparateur',
  navBreakdown: 'Détail',
  navBreakEven: 'Seuil Équilibre',
  navGuide: 'Guide',
  navFaq: 'FAQ',
  heroTitle: 'Comparateur de Salaire Net, Logement, Taxe Foncière & Équivalence entre États',
  heroSubtitle:
    'Comparez État A et État B : économie d’impôt d’État, impact du loyer ou prêt immobilier, taxe foncière locale et salaire brut d’équilibre (Break-Even) 100 % côté client.',
  heroMetaLine: '100 % navigateur · Zéro envoi · Modèle fiscal et immobilier déterministe',
  presetsLabel: 'Préréglages',
  copyLink: 'Copier le lien',
  copied: 'Lien copié',
  exportCsv: 'Exporter CSV',
  exportJson: 'Exporter JSON',
  importJson: 'Importer JSON',
  printReport: 'Imprimer',
  resetDefaults: 'Réinitialiser',
  inputsHeading: 'Paramètres de déménagement',
  originStateLabel: 'État d’origine (État A)',
  destinationStateLabel: 'État de destination (État B)',
  swapStates: 'Inverser A ↔ B',
  annualGrossLabel: 'Salaire brut annuel (État A)',
  customDestSalaryToggle: 'Ajuster le salaire brut proposé en État B',
  destGrossLabel: 'Salaire brut proposé (État B)',
  filingStatusLabel: 'Statut fiscal',
  filingSingle: 'Célibataire (Single)',
  filingMarriedJoint: 'Marié déclaration conjointe',
  filingHeadHousehold: 'Chef de famille (HoH)',
  preTaxHeading: 'Déductions pré-impôt annuelles',
  housingToggleLabel: 'Inclure logement et taxe foncière (Property Tax)',
  housingSectionHeading: 'Comparaison logement & taxe foncière',
  stateALabel: 'État A',
  stateBLabel: 'État B',
  monthlyRentMortgageLabel: 'Loyer / Hypothèque mensuel',
  propertyTaxModeLabel: 'Mode taxe foncière',
  propModePercent: '% valeur du bien',
  propModeDirect: '$/mois direct',
  homeValueLabel: 'Valeur du bien',
  propTaxPctLabel: 'Taxe foncière annuelle %',
  monthlyPropTaxLabel: 'Taxe foncière mensuelle',
  kpiNetGainTitle: 'Gain Net de Paie (B vs A)',
  kpiDestTakeHomeTitle: 'Salaire Net État B',
  kpiBreakEvenTitle: 'Brut d’Équilibre État B',
  kpiPostHousingDeltaTitle: 'Solde Net Après Logement',
  annualSuffix: '/an',
  monthlySuffix: '/mois',
  tableHeading: 'Détail comparatif État A vs État B',
  guideTitle: 'Comment l’Impôt d’État et le Logement Modifient Votre Salaire Réel',
  faqTitle: 'Questions fréquentes sur la mobilité entre États américains',
  footerPrivacyNote: 'Calculateur déterministe local · Aucune donnée envoyée',
};

const DE_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — US-Bundesstaaten Gehalts-, Wohnkosten- & Break-Even-Rechner',
  metaDescription:
    'Vergleichen Sie Nettogehalt Staat A vs. Staat B (Kalifornien vs. Texas, New York vs. Florida), Miete/Hypothek, Grundsteuer und Break-Even-Bruttogehalt.',
  navComparator: 'Vergleich',
  navBreakdown: 'Aufschlüsselung',
  navBreakEven: 'Break-Even',
  navGuide: 'Leitfaden',
  navFaq: 'FAQ',
  heroTitle: 'US-Umzugsrechner für Nettogehalt, Wohnkosten, Grundsteuer & Break-Even-Gehalt',
  heroSubtitle:
    'Vergleichen Sie Staat A und Staat B: Einkommensteuer-Ersparnis, Miete oder Hypothek, lokale Property Tax und das erforderliche Break-Even-Bruttogehalt direkt im Browser.',
  heroMetaLine: '100 % lokal im Browser · Keine Uploads · Deterministisches US-Steuermodell',
  presetsLabel: 'Schnellwahl',
  copyLink: 'Link kopieren',
  copied: 'Kopiert',
  exportCsv: 'CSV exportieren',
  exportJson: 'JSON exportieren',
  importJson: 'JSON importieren',
  printReport: 'Drucken',
  resetDefaults: 'Zurücksetzen',
  inputsHeading: 'Umzugsparameter',
  originStateLabel: 'Herkunftsstaat (Staat A)',
  destinationStateLabel: 'Zielstaat (Staat B)',
  swapStates: 'Tauschen A ↔ B',
  annualGrossLabel: 'Jährliches Bruttogehalt (Staat A)',
  customDestSalaryToggle: 'Abweichendes Bruttoangebot in Staat B testen',
  destGrossLabel: 'Angebot Bruttogehalt (Staat B)',
  filingStatusLabel: 'Steuerlicher Status',
  filingSingle: 'Alleinstehend (Single)',
  filingMarriedJoint: 'Zusammen veranlagt',
  filingHeadHousehold: 'Haushaltsvorstand',
  preTaxHeading: 'Jährliche Vorsteuerabzüge',
  housingToggleLabel: 'Wohnkosten & Property Tax einbeziehen',
  housingSectionHeading: 'Wohnkosten- & Grundsteuervergleich',
  stateALabel: 'Staat A',
  stateBLabel: 'Staat B',
  monthlyRentMortgageLabel: 'Monatliche Miete / Hypothek',
  propertyTaxModeLabel: 'Grundsteuer-Eingabe',
  propModePercent: '% vom Immobilienwert',
  propModeDirect: '$/Monat direkt',
  homeValueLabel: 'Immobilienwert',
  propTaxPctLabel: 'Jährliche Grundsteuer %',
  monthlyPropTaxLabel: 'Monatliche Grundsteuer',
  kpiNetGainTitle: 'Netto-Gehaltsvorteil (B vs A)',
  kpiDestTakeHomeTitle: 'Nettogehalt Staat B',
  kpiBreakEvenTitle: 'Break-Even-Brutto Staat B',
  kpiPostHousingDeltaTitle: 'Netto nach Wohnen (Delta)',
  annualSuffix: '/Jahr',
  monthlySuffix: '/Monat',
  tableHeading: 'Detaillierter Vergleich Staat A vs. Staat B',
  guideTitle: 'Wie Einkommensteuer und Wohnkosten Ihr reales Umzugseinkommen prägen',
  faqTitle: 'Häufige Fragen zum Bundesstaaten-Gehaltsvergleich',
  footerPrivacyNote: 'Clientseitiger deterministischer Rechner · Keine Server-Speicherung',
};

const PT_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Comparador de Salário Líquido, Habitação e Break-Even entre Estados',
  metaDescription:
    'Compare salário líquido Estado A vs. Estado B (Califórnia vs. Texas, Nova Iorque vs. Flórida), renda/hipoteca, property tax e salário bruto de equivalência.',
  navComparator: 'Comparador',
  navBreakdown: 'Detalhe',
  navBreakEven: 'Break-Even',
  navGuide: 'Guia',
  navFaq: 'FAQ',
  heroTitle: 'Comparador de Salário Líquido, Habitação, Property Tax e Break-Even entre Estados',
  heroSubtitle:
    'Compare Estado A vs. Estado B: poupança fiscal estadual no salário, impacto mensal de renda ou hipoteca, property tax local e salário bruto de equivalência.',
  heroMetaLine: '100% no navegador · Sem envios · Modelo determinista fiscal e habitacional',
  presetsLabel: 'Predefinições',
  copyLink: 'Copiar link',
  copied: 'Link copiado',
  exportCsv: 'Exportar CSV',
  exportJson: 'Exportar JSON',
  importJson: 'Importar JSON',
  printReport: 'Imprimir',
  resetDefaults: 'Repor',
  inputsHeading: 'Parâmetros de mudança',
  originStateLabel: 'Estado de Origem (Estado A)',
  destinationStateLabel: 'Estado de Destino (Estado B)',
  swapStates: 'Trocar A ↔ B',
  annualGrossLabel: 'Salário Bruto Anual (Estado A)',
  customDestSalaryToggle: 'Ajustar salário bruto no Estado B',
  destGrossLabel: 'Salário Bruto Oferecido (Estado B)',
  filingStatusLabel: 'Estado Civil Fiscal',
  filingSingle: 'Solteiro (Single)',
  filingMarriedJoint: 'Casado declaração conjunta',
  filingHeadHousehold: 'Chefe de família',
  preTaxHeading: 'Deduções anuais pré-imposto',
  housingToggleLabel: 'Incluir habitação e property tax',
  housingSectionHeading: 'Habitação e property tax',
  stateALabel: 'Estado A',
  stateBLabel: 'Estado B',
  monthlyRentMortgageLabel: 'Renda / Hipoteca Mensal',
  propertyTaxModeLabel: 'Cálculo de Property Tax',
  propModePercent: '% do valor do imóvel',
  propModeDirect: '$/mês direto',
  homeValueLabel: 'Valor do Imóvel',
  propTaxPctLabel: 'Property Tax anual %',
  monthlyPropTaxLabel: 'Property Tax mensal',
  kpiNetGainTitle: 'Ganho Líquido Salarial (B vs A)',
  kpiDestTakeHomeTitle: 'Salário Líquido Estado B',
  kpiBreakEvenTitle: 'Bruto Break-Even Estado B',
  kpiPostHousingDeltaTitle: 'Diferença Líquida Após Casa',
  annualSuffix: '/ano',
  monthlySuffix: '/mês',
  tableHeading: 'Detalhamento Estado A vs. Estado B',
  guideTitle: 'Como o Imposto Estadual e o Property Tax Afetam o Salário na Mudança',
  faqTitle: 'Perguntas frequentes sobre mudança entre estados',
  footerPrivacyNote: 'Calculadora determinista local · Sem armazenamento em servidor',
};

const AR_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — حاسبة صافي الراتب والسكن ونقطة التعادل عند الانتقال بين الولايات الأمريكية',
  metaDescription:
    'قارن صافي الراتب بين الولاية أ والولاية ب (كاليفورنيا مقابل تكساس، نيويورك مقابل فلوريدا) مع الإيجار أو الرهن العقاري وضريبة العقار وراتب التعادل.',
  navComparator: 'المقارن',
  navBreakdown: 'التفاصيل',
  navBreakEven: 'نقطة التعادل',
  navGuide: 'الدليل',
  navFaq: 'الأسئلة الشائعة',
  heroTitle: 'مقارن صافي الراتب وتكلفة السكن وضريبة العقار وراتب التعادل بين الولايات',
  heroSubtitle:
    'قارن الولاية أ مقابل الولاية ب: الوفر الضريبي للولاية، الإيجار أو القسط العقاري الشهري، ضريبة العقار المحلية، والراتب الإجمالي المطلوب لتحقيق التعادل في المتصفح بالكامل.',
  heroMetaLine: '100% في المتصفح · بدون رفع بيانات · نموذج ضريبي وعقاري حتمي',
  presetsLabel: 'إعدادات سريعة',
  copyLink: 'نسخ رابط المشاركة',
  copied: 'تم النسخ',
  exportCsv: 'تصدير CSV',
  exportJson: 'تصدير JSON',
  importJson: 'استيراد JSON',
  printReport: 'طباعة التقرير',
  resetDefaults: 'إعادة ضبط',
  inputsHeading: 'معايير الانتقال',
  originStateLabel: 'ولاية الأصل (الولاية أ)',
  destinationStateLabel: 'ولاية الوجهة (الولاية ب)',
  swapStates: 'تبديل أ ↔ ب',
  annualGrossLabel: 'الراتب الإجمالي السنوي (الولاية أ)',
  customDestSalaryToggle: 'تعديل عرض الراتب في الولاية ب',
  destGrossLabel: 'الراتب الإجمالي المعروض (الولاية ب)',
  filingStatusLabel: 'الحالة الضريبية',
  filingSingle: 'أعزب',
  filingMarriedJoint: 'متزوج إقرار مشترك',
  filingHeadHousehold: 'رب أسرة',
  preTaxHeading: 'الاستقطاعات السنوية قبل الضريبة',
  housingToggleLabel: 'تضمين تعديل السكن وضريبة العقار',
  housingSectionHeading: 'مقارنة السكن وضريبة العقار',
  stateALabel: 'الولاية أ',
  stateBLabel: 'الولاية ب',
  monthlyRentMortgageLabel: 'الإيجار / الرهن الشهري',
  propertyTaxModeLabel: 'إدخال ضريبة العقار',
  propModePercent: '% من قيمة العقار',
  propModeDirect: '$/شهر مباشر',
  homeValueLabel: 'قيمة المنزل',
  propTaxPctLabel: 'نسبة ضريبة العقار السنوية %',
  monthlyPropTaxLabel: 'ضريبة العقار الشهرية',
  kpiNetGainTitle: 'صافي الربح في الراتب (ب مقابل أ)',
  kpiDestTakeHomeTitle: 'صافي الراتب في الولاية ب',
  kpiBreakEvenTitle: 'راتب التعادل الإجمالي (ب)',
  kpiPostHousingDeltaTitle: 'الفرق الصافي بعد السكن',
  annualSuffix: '/سنة',
  monthlySuffix: '/شهر',
  tableHeading: 'التفصيل المقارن: الولاية أ مقابل الولاية ب',
  guideTitle: 'كيف تؤثر ضريبة الولاية والسكن وضريبة العقار على دخلك الحقيقي',
  faqTitle: 'الأسئلة الشائعة حول مقارنة الرواتب بين الولايات',
  footerPrivacyNote: 'حاسبة محلية بالكامل في المتصفح · بدون خوادم',
};

const HI_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — अमेरिकी राज्यों के बीच वेतन, आवास कर और ब्रेक-ईवन सैलरी कैलकुलेटर',
  metaDescription:
    'राज्य A बनाम राज्य B (कैलिफ़ोर्निया बनाम टेक्सास, न्यूयॉर्क बनाम फ्लोरिडा) के टेक-होम वेतन, किराया/बंधक, प्रॉपर्टी टैक्स और ब्रेक-ईवन सैलरी की तुलना करें।',
  navComparator: 'तुलना',
  navBreakdown: 'विवरण',
  navBreakEven: 'ब्रेक-ईवन',
  navGuide: 'गाइड',
  navFaq: 'सवाल-जवाब',
  heroTitle: 'राज्य-दर-राज्य वेतन, आवास, प्रॉपर्टी टैक्स और ब्रेक-ईवन सैलरी तुलनात्मक टूल',
  heroSubtitle:
    'राज्य A बनाम राज्य B में टेक-होम पे अंतर, मासिक किराया या मॉर्गेज, प्रॉपर्टी टैक्स और क्रय शक्ति बराबर रखने के लिए आवश्यक ब्रेक-ईवन सकल वेतन की सीधे ब्राउज़र में गणना करें।',
  heroMetaLine: '100% ब्राउज़र में · शून्य अपलोड · सटीक अमेरिकी कर और आवास मॉडल',
  presetsLabel: 'त्वरित प्रीसेट',
  copyLink: 'लिंक कॉपी करें',
  copied: 'कॉपी हो गया',
  exportCsv: 'CSV निर्यात',
  exportJson: 'JSON निर्यात',
  importJson: 'JSON आयात',
  printReport: 'रिपोर्ट प्रिंट',
  resetDefaults: 'रीसेट',
  inputsHeading: 'स्थानांतरण विवरण',
  originStateLabel: 'मूल राज्य (राज्य A)',
  destinationStateLabel: 'गंतव्य राज्य (राज्य B)',
  swapStates: 'बदलें A ↔ B',
  annualGrossLabel: 'वार्षिक सकल वेतन (राज्य A)',
  filingStatusLabel: 'टैक्स फाइलिंग स्थिति',
  kpiNetGainTitle: 'नेट वेतन बचत (B बनाम A)',
  kpiDestTakeHomeTitle: 'राज्य B टेक-होम पे',
  kpiBreakEvenTitle: 'राज्य B ब्रेक-ईवन ग्रॉस',
  kpiPostHousingDeltaTitle: 'आवास के बाद शुद्ध अंतर',
  annualSuffix: '/वर्ष',
  monthlySuffix: '/माह',
  tableHeading: 'राज्य A बनाम राज्य B विस्तृत तुलना',
  guideTitle: 'राज्य कर, आवास और प्रॉपर्टी टैक्स आपकी वास्तविक बचत को कैसे प्रभावित करते हैं',
  faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
  footerPrivacyNote: '100% क्लाइंट-साइड कैलकुलेटर · कोई सर्वर स्टोरेज नहीं',
};

const RU_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — Калькулятор зарплаты, жилья, налога на недвижимость и Break-Even в США',
  metaDescription:
    'Сравните чистый доход (take-home pay) между штатами США (Калифорния vs Техас, Нью-Йорк vs Флорида), аренду/ипотеку, налог на недвижимость и точку безубыточности.',
  navComparator: 'Сравнение',
  navBreakdown: 'Детализация',
  navBreakEven: 'Break-Even',
  navGuide: 'Руководство',
  navFaq: 'Вопросы',
  heroTitle: 'Сравнение чистой зарплаты, жилья, налога на недвижимость и Break-Even при переезде по США',
  heroSubtitle:
    'Сравните Штат A и Штат B: налоговую экономию, аренду или ипотеку, налог на недвижимость и точный брутто-доход (Break-Even) для сохранения покупательной способности.',
  heroMetaLine: '100% в браузере · Без загрузки данных · Детерминированная налоговая модель',
  presetsLabel: 'Пресеты',
  copyLink: 'Копировать ссылку',
  copied: 'Скопировано',
  exportCsv: 'Экспорт CSV',
  exportJson: 'Экспорт JSON',
  importJson: 'Импорт JSON',
  printReport: 'Печать отчёта',
  resetDefaults: 'Сброс',
  inputsHeading: 'Параметры переезда',
  originStateLabel: 'Исходный штат (Штат A)',
  destinationStateLabel: 'Целевой штат (Штат B)',
  swapStates: 'Поменять A ↔ B',
  annualGrossLabel: 'Годовая брутто-зарплата (Штат A)',
  customDestSalaryToggle: 'Задать другой оффер в Штате B',
  destGrossLabel: 'Брутто-зарплата (Штат B)',
  filingStatusLabel: 'Налоговый статус',
  housingToggleLabel: 'Учитывать жильё и налог на недвижимость',
  housingSectionHeading: 'Сравнение жилья и налога на недвижимость',
  stateALabel: 'Штат A',
  stateBLabel: 'Штат B',
  kpiNetGainTitle: 'Чистая выгода в зарплате (B vs A)',
  kpiDestTakeHomeTitle: 'Чистый доход в Штате B',
  kpiBreakEvenTitle: 'Break-Even брутто в Штате B',
  kpiPostHousingDeltaTitle: 'Чистая разница после жилья',
  annualSuffix: '/год',
  monthlySuffix: '/мес',
  tableHeading: 'Сравнительная таблица: Штат A и Штат B',
  guideTitle: 'Как налоги штата, жильё и property tax влияют на реальный доход',
  faqTitle: 'Часто задаваемые вопросы о переезде между штатами',
  footerPrivacyNote: 'Локальный расчёт в браузере · Без передачи на сервер',
};

const ZH_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — 美国跨州搬迁税后工资、住房房产税与盈亏平衡薪资对比器',
  metaDescription:
    '纯浏览器端对比美国 A 州与 B 州税后实得工资（如加州对比德州、纽约对比佛州）、房租房贷、房产税及盈亏平衡税前薪资。',
  navComparator: '薪资对比',
  navBreakdown: '明细表',
  navBreakEven: '平衡曲线',
  navGuide: '搬迁指南',
  navFaq: '常见问题',
  heroTitle: '美国跨州搬迁税后工资、住房房产税与盈亏平衡薪资对比器',
  heroSubtitle:
    '直接对比迁出州（A 州）与迁入州（B 州）的税后实得工资差异、州所得税节省、每月房租/房贷与房产税影响，并精确反推等效税前薪资（Break-Even Gross Salary）。',
  heroMetaLine: '100% 浏览器本地计算 · 零数据上传 · 确定性税务与住房模型',
  presetsLabel: '快速预设',
  copyLink: '复制分享链接',
  copied: '已复制链接',
  exportCsv: '导出 CSV',
  exportJson: '导出 JSON',
  importJson: '导入 JSON',
  printReport: '打印报告',
  resetDefaults: '重置',
  inputsHeading: '搬迁参数设置',
  originStateLabel: '迁出州（A 州）',
  destinationStateLabel: '迁入州（B 州）',
  swapStates: '互换 A ↔ B',
  annualGrossLabel: '税前年薪（A 州）',
  customDestSalaryToggle: '单独调整 B 州税前报价',
  destGrossLabel: 'B 州税前年薪报价',
  filingStatusLabel: '报税身份（Filing Status）',
  filingSingle: '单身（Single）',
  filingMarriedJoint: '已婚联合报税',
  filingHeadHousehold: '户主（Head of Household）',
  preTaxHeading: '年度税前扣除项',
  housingToggleLabel: '纳入住房与房产税（Property Tax）调整',
  housingSectionHeading: '住房与房产税对比',
  stateALabel: 'A 州',
  stateBLabel: 'B 州',
  monthlyRentMortgageLabel: '每月房租 / 房贷',
  propertyTaxModeLabel: '房产税计算方式',
  propModePercent: '按房价百分比',
  propModeDirect: '直接输入每月金额',
  homeValueLabel: '房屋估值',
  propTaxPctLabel: '年房产税率 %',
  monthlyPropTaxLabel: '每月房产税',
  kpiNetGainTitle: '税后实得净增（B 对比 A）',
  kpiDestTakeHomeTitle: 'B 州税后实得工资',
  kpiBreakEvenTitle: 'B 州盈亏平衡税前薪资',
  kpiPostHousingDeltaTitle: '扣除住房后净差额',
  annualSuffix: '/年',
  monthlySuffix: '/月',
  tableHeading: 'A 州 vs B 州薪资与住房对比明细',
  guideTitle: '州所得税、房租房贷与房产税如何决定你的真实搬迁购买力',
  faqTitle: '跨州搬迁薪资对比常见问题',
  footerPrivacyNote: '纯浏览器本地确定性计算 · 不存储个人隐私数据',
};

const JA_BUNDLE: TranslationBundle = {
  ...EN_BUNDLE,
  metaTitle: 'StateMoveCue — 米国州間移住の手取り給与・住宅・固定資産税・損益分岐年収比較ツール',
  metaDescription:
    'カリフォルニア州からテキサス州、ニューヨーク州からフロリダ州など、州Aと州Bの手取り給与差・家賃/住宅ローン・Property Tax・損益分岐年収をブラウザ上で比較。',
  navComparator: '比較ツール',
  navBreakdown: '内訳表',
  navBreakEven: '損益分岐',
  navGuide: '解説ガイド',
  navFaq: 'FAQ',
  heroTitle: '米国州間移住の手取り給与・住宅・固定資産税・損益分岐年収シミュレーター',
  heroSubtitle:
    '移住元（州A）と移住先（州B）の手取り給与差、州所得税の節税効果、家賃・住宅ローン・Property Taxを考慮した住宅控除後手取り、および購買力が等しくなる損益分岐年収（Break-Even）を即時算出します。',
  heroMetaLine: '100% クライアント側計算 · データ送信なし · 決定論的税制・住宅モデル',
  presetsLabel: 'クイック設定',
  copyLink: '共有リンクをコピー',
  copied: 'コピー完了',
  exportCsv: 'CSV出力',
  exportJson: 'JSON出力',
  importJson: 'JSON読込',
  printReport: '印刷用レポート',
  resetDefaults: 'リセット',
  inputsHeading: '移住シミュレーション条件',
  originStateLabel: '移住元の州（州A）',
  destinationStateLabel: '移住先の州（州B）',
  swapStates: 'A ↔ B 入替',
  annualGrossLabel: '額面年収（州A）',
  customDestSalaryToggle: '州Bの額面オファーを個別に調整',
  destGrossLabel: '州Bの提示額面年収',
  filingStatusLabel: '税務申告区分',
  filingSingle: '独身（Single）',
  filingMarriedJoint: '夫婦合算申告',
  filingHeadHousehold: '世帯主（HoH）',
  preTaxHeading: '年間税引前控除',
  housingToggleLabel: '住居費・固定資産税（Property Tax）を含める',
  housingSectionHeading: '住居費・Property Tax 比較',
  stateALabel: '州A',
  stateBLabel: '州B',
  monthlyRentMortgageLabel: '月額家賃 / 住宅ローン',
  propertyTaxModeLabel: '固定資産税の入力方法',
  propModePercent: '物件価格に対する年率%',
  propModeDirect: '月額を直接入力',
  homeValueLabel: '住宅評価額',
  propTaxPctLabel: '年間固定資産税率 %',
  monthlyPropTaxLabel: '月額固定資産税',
  kpiNetGainTitle: '手取り給与増加額（B − A）',
  kpiDestTakeHomeTitle: '州Bの手取り給与',
  kpiBreakEvenTitle: '州Bの損益分岐額面年収',
  kpiPostHousingDeltaTitle: '住居費控除後の純増減',
  annualSuffix: '/年',
  monthlySuffix: '/月',
  tableHeading: '州A vs 州B 詳細比較表',
  guideTitle: '州所得税・家賃・Property Taxが移住後の実質可処分所得に与える影響',
  faqTitle: '米国州間移住と給与比較に関するよくある質問',
  footerPrivacyNote: 'ブラウザ完結型シミュレーター · サーバー保存なし',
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
