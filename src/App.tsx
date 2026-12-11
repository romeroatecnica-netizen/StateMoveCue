import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  MessageCircle,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { EditorialGuide } from './components/EditorialGuide';
import {
  BreakEvenCurveSvg,
  RelocationTimelineSvg,
  StateComparisonChartSvg,
  StateMoveCueSvg,
} from './components/StateCharts';
import {
  detectInitialLanguage,
  getCanonicalUrlForLang,
  LangCode,
  SUPPORTED_LANGS,
  TRANSLATIONS,
} from './i18n/translations';
import {
  buildComparisonCsv,
  calculateMonthlyMortgagePI,
  CANONICAL_ORIGIN,
  compareRelocation,
  computeMonthlyPropertyTax,
  decodeScenarioFromHash,
  DEFAULT_SCENARIO,
  encodeScenarioToHash,
  FilingStatus,
  RELOCATION_PRESETS,
  RelocationScenario,
  sanitizeScenario,
  STATE_LIST,
  STATE_PROFILES,
  StateCode,
  StateHousingInput,
} from './utils/stateMoveEngine';

const STORAGE_SCENARIO_KEY = 'statemovecue_state_v2';
const STORAGE_LANG_KEY = 'statemovecue_lang_v1';

function formatCurrency(val: number, showSign = false): string {
  const rounded = Math.round(val);
  const absFormatted = Math.abs(rounded).toLocaleString('en-US');
  if (rounded < 0) return `-$${absFormatted}`;
  if (showSign && rounded > 0) return `+$${absFormatted}`;
  return `$${absFormatted}`;
}

function formatPct(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

function loadInitialScenario(): RelocationScenario {
  if (typeof window === 'undefined') return DEFAULT_SCENARIO;
  const fromHash = decodeScenarioFromHash(window.location.hash);
  if (fromHash) return fromHash;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_SCENARIO_KEY) ??
      window.localStorage.getItem('statemovecue_state_v1');
    if (raw) {
      const parsed = sanitizeScenario(JSON.parse(raw));
      if (parsed) return parsed;
    }
  } catch {
    // ignore corrupted local storage
  }
  return DEFAULT_SCENARIO;
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage());
  const [scenario, setScenario] = useState<RelocationScenario>(() => loadInitialScenario());
  const [copiedLink, setCopiedLink] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const t = TRANSLATIONS[lang];
  const langMeta = SUPPORTED_LANGS.find((l) => l.code === lang) ?? SUPPORTED_LANGS[0];

  const comparison = useMemo(() => compareRelocation(scenario), [scenario]);

  const profileA = STATE_PROFILES[scenario.originState];
  const profileB = STATE_PROFILES[scenario.destinationState];

  // Persist scenario & update URL hash
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SCENARIO_KEY, JSON.stringify(scenario));
    } catch {
      // ignore storage quota errors
    }
    const nextHash = encodeScenarioToHash(scenario);
    if (nextHash && window.location.hash !== nextHash) {
      try {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}${nextHash}`
        );
      } catch {
        // ignore history API errors
      }
    }
  }, [scenario]);

  // Persist language & sync programmatic SEO metadata / JSON-LD / dir="rtl|ltr"
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }

    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;

    const programmaticTitle =
      lang === 'en'
        ? `Property Tax vs. State Income Tax: ${profileA.name} vs. ${profileB.name} | StateMoveCue`
        : t.metaTitle;
    const programmaticDesc =
      lang === 'en'
        ? `Compare property tax vs. state income tax moving from ${profileA.name} to ${profileB.name}, rent vs. buy in ${profileB.name}, cost of owning a home after taxes, and relocation break-even.`
        : t.metaDescription;

    document.title = programmaticTitle;

    const canonicalUrl = getCanonicalUrlForLang(lang);

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', programmaticDesc);
    setMeta('meta[property="og:title"]', programmaticTitle);
    setMeta('meta[property="og:description"]', programmaticDesc);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', programmaticTitle);
    setMeta('meta[name="twitter:description"]', programmaticDesc);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const jsonLdEl = document.getElementById('statemovecue-jsonld');
    if (jsonLdEl) {
      const schemaGraph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            '@id': `${canonicalUrl}#webapp`,
            name: 'StateMoveCue',
            url: canonicalUrl,
            mainEntityOfPage: canonicalUrl,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            inLanguage: lang,
            description: programmaticDesc,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'HowTo',
            '@id': `${canonicalUrl}#howto`,
            mainEntityOfPage: canonicalUrl,
            name: t.heroTitle,
            description: programmaticDesc,
            step: [
              { '@type': 'HowToStep', name: t.schemaStep1, text: t.originStateLabel },
              { '@type': 'HowToStep', name: t.schemaStep2, text: t.combinedTaxBlockTitle },
              { '@type': 'HowToStep', name: t.schemaStep3, text: t.rentVsBuyBlockTitle },
              { '@type': 'HowToStep', name: t.schemaStep4, text: t.breakEvenRelocBlockTitle },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          },
        ],
      };
      jsonLdEl.textContent = JSON.stringify(schemaGraph);
    }
  }, [lang, langMeta.dir, profileA.name, profileB.name, t]);

  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    try {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', `${url.pathname}${url.search}${window.location.hash}`);
    } catch {
      // ignore URL update issues
    }
  };

  const handleStateAChange = (nextCode: StateCode) => {
    const p = STATE_PROFILES[nextCode];
    setScenario((prev) => ({
      ...prev,
      originState: nextCode,
      housingA: {
        ...prev.housingA,
        homeValue: p.typicalHomeValue,
        monthlyRent: p.typicalMonthlyRent,
        propertyTaxAnnualPct: p.typicalPropertyTaxPct,
        monthlyPropertyTaxDirect: Math.round((p.typicalHomeValue * (p.typicalPropertyTaxPct / 100)) / 12),
        annualHomeInsurance: Math.round(p.typicalHomeValue * (p.typicalInsurancePct / 100)),
      },
    }));
  };

  const handleStateBChange = (nextCode: StateCode) => {
    const p = STATE_PROFILES[nextCode];
    setScenario((prev) => ({
      ...prev,
      destinationState: nextCode,
      destComparableMonthlyRent: p.typicalMonthlyRent,
      housingB: {
        ...prev.housingB,
        homeValue: p.typicalHomeValue,
        monthlyRent: p.typicalMonthlyRent,
        propertyTaxAnnualPct: p.typicalPropertyTaxPct,
        monthlyPropertyTaxDirect: Math.round((p.typicalHomeValue * (p.typicalPropertyTaxPct / 100)) / 12),
        annualHomeInsurance: Math.round(p.typicalHomeValue * (p.typicalInsurancePct / 100)),
      },
    }));
  };

  const handleSwapStates = () => {
    setScenario((prev) => ({
      ...prev,
      originState: prev.destinationState,
      destinationState: prev.originState,
      housingA: { ...prev.housingB },
      housingB: { ...prev.housingA },
      destComparableMonthlyRent: prev.housingA.monthlyRent,
    }));
  };

  const updateHousing = (side: 'housingA' | 'housingB', patch: Partial<StateHousingInput>) => {
    setScenario((prev) => ({
      ...prev,
      [side]: { ...prev[side], ...patch },
    }));
  };

  const canonicalShareUrl = useMemo(() => {
    const hash = encodeScenarioToHash(scenario);
    const base = lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
    return `${base}${hash}`;
  }, [scenario, lang]);

  const whatsappHref = useMemo(() => {
    const {
      stateA,
      stateB,
      combinedStateAndPropertyTaxDelta,
      annualNetAfterHousingDelta,
      breakEvenMonths,
    } = comparison;
    const lines = [
      `StateMoveCue (${stateA.stateCode} -> ${stateB.stateCode})`,
      `${t.kpiCombinedTaxTitle}: ${formatCurrency(combinedStateAndPropertyTaxDelta, true)}${t.annualSuffix}`,
      `${t.kpiNetRelocationTitle}: ${formatCurrency(annualNetAfterHousingDelta, true)}${t.annualSuffix}`,
      `${t.kpiBreakEvenMonthsTitle}: ${
        breakEvenMonths !== null ? `${breakEvenMonths} ${t.monthsUnit}` : t.neverBreaksEven
      }`,
      canonicalShareUrl,
    ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [comparison, t, canonicalShareUrl]);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalShareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = canonicalShareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleExportCsv = () => {
    const csv = buildComparisonCsv(scenario, comparison);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `statemovecue-${scenario.originState}-to-${scenario.destinationState}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        app: 'StateMoveCue',
        canonicalOrigin: CANONICAL_ORIGIN,
        exportedAt: new Date().toISOString(),
        scenario,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `statemovecue-${scenario.originState}-to-${scenario.destinationState}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawScenario =
        parsed && typeof parsed === 'object' && 'scenario' in parsed ? parsed.scenario : parsed;
      const sanitized = sanitizeScenario(rawScenario);
      if (!sanitized) {
        setImportFeedback({ type: 'error', message: t.importError });
      } else {
        setScenario(sanitized);
        setImportFeedback({ type: 'success', message: t.importSuccess });
      }
    } catch {
      setImportFeedback({ type: 'error', message: t.importError });
    }
    window.setTimeout(() => setImportFeedback(null), 3500);
  };

  const { stateA, stateB, destRentVsBuy } = comparison;
  const combinedTaxSavesMoney = comparison.combinedStateAndPropertyTaxDelta <= 0;
  const netCashFlowPositive = comparison.annualNetAfterHousingDelta >= 0;

  const renderHousingInputsCard = (
    side: 'housingA' | 'housingB',
    stateCode: StateCode,
    label: string,
    housing: StateHousingInput
  ) => {
    const estPI = housing.overrideMortgagePI
      ? housing.monthlyMortgageDirect
      : calculateMonthlyMortgagePI(
          housing.homeValue,
          housing.downPaymentPct,
          housing.mortgageRatePct,
          housing.loanTermYears
        );
    const estPropTax = computeMonthlyPropertyTax(housing);

    return (
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-900">
            {label} ({stateCode})
          </span>
          <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-md">
            <button
              type="button"
              onClick={() => updateHousing(side, { tenureMode: 'own' })}
              className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                housing.tenureMode === 'own' ? 'bg-white text-slate-900' : 'text-slate-600'
              }`}
            >
              {t.tenureOwnLabel}
            </button>
            <button
              type="button"
              onClick={() => updateHousing(side, { tenureMode: 'rent' })}
              className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                housing.tenureMode === 'rent' ? 'bg-white text-slate-900' : 'text-slate-600'
              }`}
            >
              {t.tenureRentLabel}
            </button>
          </div>
        </div>

        {housing.tenureMode === 'rent' ? (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor={`${side}-rent`} className="block text-[11px] text-slate-600 mb-1">
                {t.monthlyRentLabel}
              </label>
              <input
                id={`${side}-rent`}
                type="number"
                min={0}
                step={50}
                value={housing.monthlyRent}
                onChange={(e) =>
                  updateHousing(side, { monthlyRent: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor={`${side}-rins`} className="block text-[11px] text-slate-600 mb-1">
                {t.rentersInsuranceLabel}
              </label>
              <input
                id={`${side}-rins`}
                type="number"
                min={0}
                step={5}
                value={housing.monthlyRentersInsurance}
                onChange={(e) =>
                  updateHousing(side, {
                    monthlyRentersInsurance: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor={`${side}-hval`} className="block text-[11px] text-slate-600 mb-1">
                  {t.homeValueLabel}
                </label>
                <input
                  id={`${side}-hval`}
                  type="number"
                  min={0}
                  step={10000}
                  value={housing.homeValue}
                  onChange={(e) =>
                    updateHousing(side, { homeValue: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                />
              </div>
              <div>
                <label htmlFor={`${side}-down`} className="block text-[11px] text-slate-600 mb-1">
                  {t.downPaymentPctLabel}
                </label>
                <input
                  id={`${side}-down`}
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={housing.downPaymentPct}
                  onChange={(e) =>
                    updateHousing(side, {
                      downPaymentPct: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                    })
                  }
                  className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor={`${side}-rate`} className="block text-[11px] text-slate-600 mb-1">
                  {t.mortgageRatePctLabel}
                </label>
                <input
                  id={`${side}-rate`}
                  type="number"
                  min={0}
                  max={20}
                  step={0.125}
                  disabled={housing.overrideMortgagePI}
                  value={housing.mortgageRatePct}
                  onChange={(e) =>
                    updateHousing(side, {
                      mortgageRatePct: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor={`${side}-term`} className="block text-[11px] text-slate-600 mb-1">
                  {t.loanTermYearsLabel}
                </label>
                <select
                  id={`${side}-term`}
                  disabled={housing.overrideMortgagePI}
                  value={housing.loanTermYears}
                  onChange={(e) => updateHousing(side, { loanTermYears: Number(e.target.value) })}
                  className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums disabled:opacity-50"
                >
                  <option value={30}>30</option>
                  <option value={20}>20</option>
                  <option value={15}>15</option>
                </select>
              </div>
            </div>

            <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={housing.overrideMortgagePI}
                onChange={(e) => updateHousing(side, { overrideMortgagePI: e.target.checked })}
                className="rounded border-slate-300 text-[#1E40AF]"
              />
              <span>{t.overrideMortgageLabel}</span>
            </label>

            {housing.overrideMortgagePI && (
              <div>
                <label htmlFor={`${side}-mpid`} className="block text-[11px] text-slate-600 mb-1">
                  {t.monthlyMortgageDirectLabel}
                </label>
                <input
                  id={`${side}-mpid`}
                  type="number"
                  min={0}
                  step={50}
                  value={housing.monthlyMortgageDirect}
                  onChange={(e) =>
                    updateHousing(side, {
                      monthlyMortgageDirect: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                />
              </div>
            )}

            <div className="pt-1 border-t border-slate-200/70 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-600">{t.propertyTaxModeLabel}</span>
                <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-md">
                  <button
                    type="button"
                    onClick={() => updateHousing(side, { propertyTaxMode: 'percent' })}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium cursor-pointer ${
                      housing.propertyTaxMode === 'percent'
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600'
                    }`}
                  >
                    {t.propModePercent}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateHousing(side, { propertyTaxMode: 'direct' })}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium cursor-pointer ${
                      housing.propertyTaxMode === 'direct'
                        ? 'bg-white text-slate-900'
                        : 'text-slate-600'
                    }`}
                  >
                    {t.propModeDirect}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {housing.propertyTaxMode === 'percent' ? (
                  <div>
                    <label htmlFor={`${side}-ptaxp`} className="block text-[10px] text-slate-600 mb-1">
                      {t.propTaxPctLabel}
                    </label>
                    <input
                      id={`${side}-ptaxp`}
                      type="number"
                      min={0}
                      max={10}
                      step={0.05}
                      value={housing.propertyTaxAnnualPct}
                      onChange={(e) =>
                        updateHousing(side, {
                          propertyTaxAnnualPct: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor={`${side}-ptaxd`} className="block text-[10px] text-slate-600 mb-1">
                      {t.monthlyPropTaxLabel}
                    </label>
                    <input
                      id={`${side}-ptaxd`}
                      type="number"
                      min={0}
                      step={25}
                      value={housing.monthlyPropertyTaxDirect}
                      onChange={(e) =>
                        updateHousing(side, {
                          monthlyPropertyTaxDirect: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor={`${side}-ins`} className="block text-[10px] text-slate-600 mb-1">
                    {t.annualInsuranceLabel}
                  </label>
                  <input
                    id={`${side}-ins`}
                    type="number"
                    min={0}
                    step={100}
                    value={housing.annualHomeInsurance}
                    onChange={(e) =>
                      updateHousing(side, {
                        annualHomeInsurance: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor={`${side}-hoa`} className="block text-[10px] text-slate-600 mb-1">
                    {t.monthlyHoaLabel}
                  </label>
                  <input
                    id={`${side}-hoa`}
                    type="number"
                    min={0}
                    step={25}
                    value={housing.monthlyHoa}
                    onChange={(e) =>
                      updateHousing(side, { monthlyHoa: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="text-[11px] text-slate-600 font-mono tabular-nums pt-1 border-t border-slate-200/70 flex flex-wrap justify-between gap-2">
              <span>
                {t.estimatedMortgagePILabel}: {formatCurrency(estPI)}
                {t.monthlySuffix}
              </span>
              <span>
                Prop Tax: {formatCurrency(estPropTax)}
                {t.monthlySuffix}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="bg-white border-b border-[#E2E8F0] no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#comparator"
            className="text-lg font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            StateMoveCue
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#comparator"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navComparator}
            </a>
            <a
              href="#combined-tax"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navCombinedTax}
            </a>
            <a
              href="#rent-vs-buy"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navRentVsBuy}
            </a>
            <a
              href="#break-even"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navBreakEven}
            </a>
            <a
              href="#guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navGuide}
            </a>
          </nav>

          <div className="shrink-0">
            <label htmlFor="lang-switcher" className="sr-only">
              Language
            </label>
            <select
              id="lang-switcher"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
              className="h-9 px-3 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF] cursor-pointer"
            >
              {SUPPORTED_LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Hero Section */}
        <section id="comparator" className="space-y-5">
          <div className="max-w-4xl space-y-2.5">
            <p className="text-xs font-medium text-slate-500">
              {t.heroMetaLine} · {profileA.name} ({stateA.stateCode}) → {profileB.name} ({stateB.stateCode})
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance] leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-[75ch]">
              {t.heroSubtitle}
            </p>
          </div>

          {/* Presets & Action Toolbar */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 no-print">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 me-1 whitespace-nowrap">
                {t.presetsLabel}:
              </span>
              {RELOCATION_PRESETS.map((preset) => {
                const isActive =
                  scenario.originState === preset.scenario.originState &&
                  scenario.destinationState === preset.scenario.destinationState &&
                  scenario.annualGrossSalary === preset.scenario.annualGrossSalary;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setScenario({ ...preset.scenario })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isActive
                        ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                        : 'bg-[#F8FAFC] text-slate-700 border-[#E2E8F0] hover:bg-slate-100'
                    }`}
                  >
                    {t[preset.labelKey]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  copiedLink
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white text-slate-700 border-[#E2E8F0] hover:bg-slate-50'
                }`}
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? t.copied : t.copyLink}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-amber-200 bg-amber-50 text-[#B45309] hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.shareWhatsApp}</span>
              </a>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{t.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportJsonFile}
                className="hidden"
                aria-label={t.importJson}
              />

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t.printReport}</span>
              </button>

              <button
                type="button"
                onClick={() => setScenario({ ...DEFAULT_SCENARIO })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetDefaults}</span>
              </button>
            </div>
          </div>

          {importFeedback && (
            <div
              role="status"
              className={`rounded-lg px-4 py-2.5 text-xs font-medium border ${
                importFeedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
                  : 'bg-amber-50 border-amber-200 text-[#D97706]'
              }`}
            >
              {importFeedback.message}
            </div>
          )}
        </section>

        {/* Print Summary Header */}
        <div className="hidden print:block mb-6 pb-4 border-b border-slate-300">
          <div className="text-lg font-bold text-slate-900">
            StateMoveCue — {stateA.stateCode} ({profileA.name}) → {stateB.stateCode} ({profileB.name})
          </div>
          <div className="text-xs text-slate-600 mt-1 tabular-nums">
            {t.rowGrossSalary}: {formatCurrency(stateA.annualGross)} · {t.filingStatusLabel}:{' '}
            {scenario.filingStatus} · {canonicalShareUrl}
          </div>
        </div>

        {/* Main Two-Column Workspace */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Inputs Column */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-5 no-print">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900">{t.inputsHeading}</h2>
              <button
                type="button"
                onClick={handleSwapStates}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] text-[#1E40AF] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>{t.swapStates}</span>
              </button>
            </div>

            {/* State A & State B Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="origin-state"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.originStateLabel}
                </label>
                <select
                  id="origin-state"
                  value={scenario.originState}
                  onChange={(e) => handleStateAChange(e.target.value as StateCode)}
                  className="w-full h-10 px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                >
                  {STATE_LIST.map((code) => (
                    <option key={code} value={code}>
                      {code} — {STATE_PROFILES[code].name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                  {profileA.taxType === 'none'
                    ? t.noStateTaxNote
                    : `Income ${(profileA.topMarginalRate * 100).toFixed(1)}%`}{' '}
                  · Prop ~{profileA.typicalPropertyTaxPct.toFixed(2)}%
                </p>
              </div>

              <div>
                <label
                  htmlFor="dest-state"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.destinationStateLabel}
                </label>
                <select
                  id="dest-state"
                  value={scenario.destinationState}
                  onChange={(e) => handleStateBChange(e.target.value as StateCode)}
                  className="w-full h-10 px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                >
                  {STATE_LIST.map((code) => (
                    <option key={code} value={code}>
                      {code} — {STATE_PROFILES[code].name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                  {profileB.taxType === 'none'
                    ? t.noStateTaxNote
                    : `Income ${(profileB.topMarginalRate * 100).toFixed(1)}%`}{' '}
                  · Prop ~{profileB.typicalPropertyTaxPct.toFixed(2)}%
                  {scenario.destinationState === 'PA' ? ` · ${t.pa401kNote}` : ''}
                </p>
              </div>
            </div>

            {/* Gross Salary */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="gross-salary" className="text-xs font-medium text-slate-700">
                    {t.annualGrossLabel}
                  </label>
                  <span className="text-xs font-mono font-semibold text-[#1E40AF] tabular-nums">
                    {formatCurrency(scenario.annualGrossSalary)}
                  </span>
                </div>
                <input
                  id="gross-salary"
                  type="number"
                  min={0}
                  max={5000000}
                  step={1000}
                  value={scenario.annualGrossSalary}
                  onChange={(e) => {
                    const val = Math.max(0, Number(e.target.value) || 0);
                    setScenario((prev) => ({
                      ...prev,
                      annualGrossSalary: val,
                      destinationGrossSalary: prev.useCustomDestSalary
                        ? prev.destinationGrossSalary
                        : val,
                    }));
                  }}
                  className="w-full h-10 px-3 rounded-lg border border-[#E2E8F0] text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                />
                <input
                  type="range"
                  min={50000}
                  max={450000}
                  step={5000}
                  value={Math.min(450000, Math.max(50000, scenario.annualGrossSalary))}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setScenario((prev) => ({
                      ...prev,
                      annualGrossSalary: val,
                      destinationGrossSalary: prev.useCustomDestSalary
                        ? prev.destinationGrossSalary
                        : val,
                    }));
                  }}
                  aria-label={t.annualGrossLabel}
                  className="w-full mt-2 accent-[#1E40AF] cursor-pointer"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={scenario.useCustomDestSalary}
                  onChange={(e) =>
                    setScenario((prev) => ({
                      ...prev,
                      useCustomDestSalary: e.target.checked,
                      destinationGrossSalary: e.target.checked
                        ? prev.destinationGrossSalary
                        : prev.annualGrossSalary,
                    }))
                  }
                  className="rounded border-slate-300 text-[#1E40AF]"
                />
                <span>{t.customDestSalaryToggle}</span>
              </label>

              {scenario.useCustomDestSalary && (
                <div>
                  <label
                    htmlFor="dest-gross-salary"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {t.destGrossLabel}
                  </label>
                  <input
                    id="dest-gross-salary"
                    type="number"
                    min={0}
                    max={5000000}
                    step={1000}
                    value={scenario.destinationGrossSalary}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        destinationGrossSalary: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-[#E2E8F0] text-sm font-mono tabular-nums text-slate-900"
                  />
                </div>
              )}
            </div>

            {/* Filing Status & Pre-Tax */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div>
                <span className="block text-xs font-medium text-slate-700 mb-1.5">
                  {t.filingStatusLabel}
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      ['single', t.filingSingle],
                      ['married_joint', t.filingMarriedJoint],
                      ['head_of_household', t.filingHeadHousehold],
                    ] as Array<[FilingStatus, string]>
                  ).map(([status, label]) => {
                    const active = scenario.filingStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setScenario((prev) => ({ ...prev, filingStatus: status }))}
                        className={`px-2 py-1.5 rounded-md text-xs font-medium transition-colors truncate cursor-pointer ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="pretax-401k" className="block text-[11px] text-slate-600 mb-1">
                    {t.preTax401kLabel}
                  </label>
                  <input
                    id="pretax-401k"
                    type="number"
                    min={0}
                    step={500}
                    value={scenario.preTax401k}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTax401k: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="pretax-hsa" className="block text-[11px] text-slate-600 mb-1">
                    {t.preTaxHsaLabel}
                  </label>
                  <input
                    id="pretax-hsa"
                    type="number"
                    min={0}
                    step={250}
                    value={scenario.preTaxHsaFsa}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTaxHsaFsa: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="pretax-med" className="block text-[11px] text-slate-600 mb-1">
                    {t.preTaxMedicalLabel}
                  </label>
                  <input
                    id="pretax-med"
                    type="number"
                    min={0}
                    step={200}
                    value={scenario.preTaxMedical}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTaxMedical: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Homeownership / Housing Inputs for State A & State B */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-800">{t.housingSectionHeading}</h3>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scenario.housingEnabled}
                    onChange={(e) =>
                      setScenario((prev) => ({ ...prev, housingEnabled: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-[#1E40AF]"
                  />
                  <span>{t.housingToggleLabel}</span>
                </label>
              </div>

              {scenario.housingEnabled && (
                <div className="space-y-3">
                  {renderHousingInputsCard(
                    'housingA',
                    scenario.originState,
                    t.stateALabel,
                    scenario.housingA
                  )}
                  {renderHousingInputsCard(
                    'housingB',
                    scenario.destinationState,
                    t.stateBLabel,
                    scenario.housingB
                  )}
                </div>
              )}
            </div>

            {/* Comparable Rent in State B & One-Time Moving/Closing Costs */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-semibold text-slate-800">{t.relocationCostsHeading}</h3>
              <div>
                <label htmlFor="comp-rent-b" className="block text-[11px] text-slate-600 mb-1">
                  {t.destComparableRentLabel}
                </label>
                <input
                  id="comp-rent-b"
                  type="number"
                  min={0}
                  step={50}
                  value={scenario.destComparableMonthlyRent}
                  onChange={(e) =>
                    setScenario((prev) => ({
                      ...prev,
                      destComparableMonthlyRent: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="moving-cost" className="block text-[11px] text-slate-600 mb-1">
                    {t.movingCostsLabel}
                  </label>
                  <input
                    id="moving-cost"
                    type="number"
                    min={0}
                    step={500}
                    value={scenario.oneTimeMovingCosts}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        oneTimeMovingCosts: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="closing-cost" className="block text-[11px] text-slate-600 mb-1">
                    {t.closingCostsLabel}
                  </label>
                  <input
                    id="closing-cost"
                    type="number"
                    min={0}
                    step={500}
                    value={scenario.oneTimeClosingCosts}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        oneTimeClosingCosts: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="pt-4 border-t border-slate-100">
              <label htmlFor="reloc-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.notesLabel}
              </label>
              <textarea
                id="reloc-notes"
                rows={2}
                maxLength={1000}
                value={scenario.notes}
                onChange={(e) => setScenario((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder={t.notesPlaceholder}
                className="w-full p-2.5 rounded-lg border border-[#E2E8F0] text-xs text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Right Outputs Column */}
          <div className="lg:col-span-7 space-y-6 print-full-width">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* KPI 1: Combined State + Property Tax Delta */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">{t.kpiCombinedTaxTitle}</div>
                <div
                  className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    combinedTaxSavesMoney ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {formatCurrency(comparison.combinedStateAndPropertyTaxDelta, true)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.annualSuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {t.rowStateTax}: {formatCurrency(comparison.annualStateTaxDelta, true)} · Prop Tax:{' '}
                  {formatCurrency(comparison.annualPropertyTaxDelta, true)}
                </div>
              </div>

              {/* KPI 2: Net Annual Cash Flow Delta */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">{t.kpiNetRelocationTitle}</div>
                <div
                  className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    netCashFlowPositive ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {formatCurrency(comparison.annualNetAfterHousingDelta, true)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.annualSuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {formatCurrency(comparison.monthlyNetAfterHousingDelta, true)}
                  {t.monthlySuffix} · Take-Home {formatCurrency(comparison.annualTakeHomeDelta, true)}
                </div>
              </div>

              {/* KPI 3: Relocation Payback Horizon */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">{t.kpiBreakEvenMonthsTitle}</div>
                <div
                  className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    comparison.breakEvenMonths !== null ? 'text-[#1E40AF]' : 'text-[#D97706]'
                  }`}
                >
                  {comparison.breakEvenMonths !== null
                    ? `${comparison.breakEvenMonths} ${t.monthsUnit}`
                    : t.neverBreaksEven}
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {comparison.breakEvenMonths !== null
                    ? `${(comparison.breakEvenMonths / 12).toFixed(1)} ${t.yearsUnit} · `
                    : ''}
                  Costs: {formatCurrency(comparison.totalOneTimeRelocationCost)}
                </div>
              </div>

              {/* KPI 4: Buy vs Rent in State B */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiDestRentVsBuyTitle} ({stateB.stateCode})
                </div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight text-slate-900">
                  {formatCurrency(destRentVsBuy.buyVsRentMonthlyDelta, true)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.monthlySuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  Buy {formatCurrency(destRentVsBuy.buyMonthlyTotal)}
                  {t.monthlySuffix} vs Rent {formatCurrency(destRentVsBuy.rentMonthlyTotal)}
                  {t.monthlySuffix}
                </div>
              </div>
            </div>

            {/* 1. Combined Tax Block: State Income Tax + Property Tax */}
            <div
              id="combined-tax"
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden print-break-inside-avoid"
            >
              <div className="px-5 py-4 border-b border-[#E2E8F0]">
                <h2 className="text-base font-semibold text-slate-900">{t.combinedTaxBlockTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.combinedTaxBlockSubtitle}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-[13px] border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-4 text-start">{t.colMetric}</th>
                      <th className="py-2.5 px-4 text-end font-mono">
                        {t.stateALabel} ({stateA.stateCode})
                      </th>
                      <th className="py-2.5 px-4 text-end font-mono">
                        {t.stateBLabel} ({stateB.stateCode})
                      </th>
                      <th className="py-2.5 px-4 text-end font-mono">{t.colDelta}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2.5 px-4 text-slate-800">{t.colStateIncomeTax}</td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-700">
                        {formatCurrency(stateA.stateIncomeTax)}
                      </td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-700">
                        {formatCurrency(stateB.stateIncomeTax)}
                      </td>
                      <td
                        className={`py-2.5 px-4 text-end font-mono tabular-nums font-medium ${
                          comparison.annualStateTaxDelta <= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                        }`}
                      >
                        {formatCurrency(comparison.annualStateTaxDelta, true)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-slate-800">{t.colAnnualPropertyTax}</td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-700">
                        {formatCurrency(stateA.housing.annualPropertyTax)}
                      </td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-700">
                        {formatCurrency(stateB.housing.annualPropertyTax)}
                      </td>
                      <td
                        className={`py-2.5 px-4 text-end font-mono tabular-nums font-medium ${
                          comparison.annualPropertyTaxDelta <= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                        }`}
                      >
                        {formatCurrency(comparison.annualPropertyTaxDelta, true)}
                      </td>
                    </tr>
                    <tr className="bg-slate-50/90 font-semibold">
                      <td className="py-2.5 px-4 text-slate-900">{t.colCombinedTax}</td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-900">
                        {formatCurrency(stateA.combinedStateAndPropertyTax)}
                      </td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-900">
                        {formatCurrency(stateB.combinedStateAndPropertyTax)}
                      </td>
                      <td
                        className={`py-2.5 px-4 text-end font-mono tabular-nums ${
                          combinedTaxSavesMoney ? 'text-[#059669]' : 'text-[#D97706]'
                        }`}
                      >
                        {formatCurrency(comparison.combinedStateAndPropertyTaxDelta, true)}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 text-slate-600">{t.colCombinedPctGross}</td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-600">
                        {formatPct(stateA.combinedTaxPctOfGross)}
                      </td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-600">
                        {formatPct(stateB.combinedTaxPctOfGross)}
                      </td>
                      <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-600">
                        {`${((stateB.combinedTaxPctOfGross - stateA.combinedTaxPctOfGross) * 100).toFixed(1)} pp`}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. Destination State Rent vs. Buy Simulator */}
            <div
              id="rent-vs-buy"
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4 print-break-inside-avoid"
            >
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {t.rentVsBuyBlockTitle} ({stateB.stateCode})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.rentVsBuyBlockSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Buy Option Card */}
                <div
                  className={`border rounded-lg p-4 space-y-2.5 ${
                    scenario.housingB.tenureMode === 'own'
                      ? 'border-[#1E40AF] bg-slate-50/70'
                      : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {t.buyOptionTitle} ({stateB.stateCode})
                    </span>
                    <button
                      type="button"
                      onClick={() => updateHousing('housingB', { tenureMode: 'own' })}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer border ${
                        scenario.housingB.tenureMode === 'own'
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-[#E2E8F0] hover:bg-slate-50'
                      }`}
                    >
                      {t.tenureOwnLabel}
                    </button>
                  </div>

                  <div className="text-xl font-bold font-mono tabular-nums text-slate-900">
                    {formatCurrency(destRentVsBuy.buyMonthlyTotal)}
                    <span className="text-xs font-normal text-slate-500 ms-1">{t.monthlySuffix}</span>
                  </div>

                  <dl className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-200/70 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <dt className="font-sans">{t.mortgagePILabel}</dt>
                      <dd>{formatCurrency(destRentVsBuy.buyMonthlyPI)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-sans">{t.rowMonthlyPropTax}</dt>
                      <dd>{formatCurrency(destRentVsBuy.buyMonthlyPropertyTax)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-sans">
                        {t.homeInsuranceLabel} + {t.hoaLabel}
                      </dt>
                      <dd>{formatCurrency(destRentVsBuy.buyMonthlyInsurance + destRentVsBuy.buyMonthlyHoa)}</dd>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-slate-200/70 font-semibold text-slate-900">
                      <dt className="font-sans">{t.netAfterHousingLabel}</dt>
                      <dd>{formatCurrency(destRentVsBuy.destNetAfterBuyAnnual)}</dd>
                    </div>
                  </dl>
                </div>

                {/* Rent Option Card */}
                <div
                  className={`border rounded-lg p-4 space-y-2.5 ${
                    scenario.housingB.tenureMode === 'rent'
                      ? 'border-[#1E40AF] bg-slate-50/70'
                      : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {t.rentOptionTitle} ({stateB.stateCode})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setScenario((prev) => ({
                          ...prev,
                          housingB: {
                            ...prev.housingB,
                            tenureMode: 'rent',
                            monthlyRent: prev.destComparableMonthlyRent,
                          },
                        }))
                      }
                      className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer border ${
                        scenario.housingB.tenureMode === 'rent'
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-[#E2E8F0] hover:bg-slate-50'
                      }`}
                    >
                      {t.tenureRentLabel}
                    </button>
                  </div>

                  <div className="text-xl font-bold font-mono tabular-nums text-slate-900">
                    {formatCurrency(destRentVsBuy.rentMonthlyTotal)}
                    <span className="text-xs font-normal text-slate-500 ms-1">{t.monthlySuffix}</span>
                  </div>

                  <dl className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-200/70 font-mono tabular-nums">
                    <div className="flex justify-between">
                      <dt className="font-sans">{t.rentAndInsLabel}</dt>
                      <dd>{formatCurrency(destRentVsBuy.rentMonthlyTotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-sans">{t.rowMonthlyPropTax}</dt>
                      <dd>$0</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="font-sans">{t.incomeTaxSavingsNote}</dt>
                      <dd className="text-[#059669]">
                        {formatCurrency(comparison.annualStateTaxSavings, true)}
                        {t.annualSuffix}
                      </dd>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-slate-200/70 font-semibold text-slate-900">
                      <dt className="font-sans">{t.netAfterHousingLabel}</dt>
                      <dd>{formatCurrency(destRentVsBuy.destNetAfterRentAnnual)}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600">{t.taxSavingsVsOwnershipLabel}:</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatCurrency(comparison.annualStateTaxSavings, true)} tax savings −{' '}
                  {formatCurrency(destRentVsBuy.buyAnnualTotal)} ownership ={' '}
                  <span
                    className={
                      destRentVsBuy.incomeTaxSavingsVsBuyCostAnnual >= 0
                        ? 'text-[#059669]'
                        : 'text-[#D97706]'
                    }
                  >
                    {formatCurrency(destRentVsBuy.incomeTaxSavingsVsBuyCostAnnual, true)}
                    {t.annualSuffix}
                  </span>
                </span>
              </div>
            </div>

            {/* 3. Relocation Break-Even Threshold */}
            <div
              id="break-even"
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4 print-break-inside-avoid"
            >
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {t.breakEvenRelocBlockTitle}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.breakEvenRelocSubtitle}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                  <div className="text-[11px] text-slate-500">{t.oneTimeCostsTotalLabel}</div>
                  <div className="mt-1 text-base font-bold font-mono tabular-nums text-[#D97706]">
                    {formatCurrency(comparison.totalOneTimeRelocationCost)}
                  </div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                  <div className="text-[11px] text-slate-500">{t.paybackPeriodLabel}</div>
                  <div className="mt-1 text-base font-bold font-mono tabular-nums text-[#1E40AF]">
                    {comparison.breakEvenMonths !== null
                      ? `${comparison.breakEvenMonths} ${t.monthsUnit}`
                      : '—'}
                  </div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                  <div className="text-[11px] text-slate-500">{t.threeYearPositionLabel}</div>
                  <div
                    className={`mt-1 text-base font-bold font-mono tabular-nums ${
                      comparison.threeYearNetPosition >= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                    }`}
                  >
                    {formatCurrency(comparison.threeYearNetPosition, true)}
                  </div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                  <div className="text-[11px] text-slate-500">{t.fiveYearPositionLabel}</div>
                  <div
                    className={`mt-1 text-base font-bold font-mono tabular-nums ${
                      comparison.fiveYearNetPosition >= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                    }`}
                  >
                    {formatCurrency(comparison.fiveYearNetPosition, true)}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-600">{t.breakEvenSalaryNote}:</span>
                <span className="font-mono font-semibold tabular-nums text-[#D97706]">
                  {formatCurrency(comparison.breakEvenPostHousingGross)} ({formatCurrency(comparison.breakEvenPostHousingDelta, true)})
                </span>
              </div>
            </div>

            {/* Full Side-by-Side Breakdown Table */}
            <div
              id="breakdown"
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden print-break-inside-avoid"
            >
              <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-slate-900">{t.tableHeading}</h2>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {stateA.stateCode} → {stateB.stateCode}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-4 text-start">{t.colMetric}</th>
                      <th className="py-2.5 px-4 text-end font-mono">
                        {t.stateALabel} ({stateA.stateCode})
                      </th>
                      <th className="py-2.5 px-4 text-end font-mono">
                        {t.stateBLabel} ({stateB.stateCode})
                      </th>
                      <th className="py-2.5 px-4 text-end font-mono">{t.colDelta}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                    {[
                      {
                        label: t.rowGrossSalary,
                        a: stateA.annualGross,
                        b: stateB.annualGross,
                        delta: stateB.annualGross - stateA.annualGross,
                        bold: true,
                      },
                      {
                        label: t.rowPreTaxTotal,
                        a: -stateA.totalPreTax,
                        b: -stateB.totalPreTax,
                        delta: -(stateB.totalPreTax - stateA.totalPreTax),
                      },
                      {
                        label: t.rowFedTax,
                        a: -stateA.federalIncomeTax,
                        b: -stateB.federalIncomeTax,
                        delta: -(stateB.federalIncomeTax - stateA.federalIncomeTax),
                      },
                      {
                        label: t.rowStateTax,
                        a: -stateA.stateIncomeTax,
                        b: -stateB.stateIncomeTax,
                        delta: -comparison.annualStateTaxDelta,
                        accent: comparison.annualStateTaxDelta < 0 ? ('emerald' as const) : undefined,
                      },
                      {
                        label: t.rowFicaTax,
                        a: -stateA.totalFicaTax,
                        b: -stateB.totalFicaTax,
                        delta: -(stateB.totalFicaTax - stateA.totalFicaTax),
                      },
                      {
                        label: t.rowAnnualTakeHome,
                        a: stateA.annualTakeHome,
                        b: stateB.annualTakeHome,
                        delta: comparison.annualTakeHomeDelta,
                        bold: true,
                        highlightRow: true,
                        accent:
                          comparison.annualTakeHomeDelta >= 0
                            ? ('emerald' as const)
                            : ('amber' as const),
                      },
                      ...(scenario.housingEnabled
                        ? [
                            {
                              label: t.rowMonthlyMortgageOrRent,
                              a: -(stateA.housing.tenureMode === 'own'
                                ? stateA.housing.monthlyMortgagePI
                                : stateA.housing.monthlyRent),
                              b: -(stateB.housing.tenureMode === 'own'
                                ? stateB.housing.monthlyMortgagePI
                                : stateB.housing.monthlyRent),
                              delta: -(
                                (stateB.housing.tenureMode === 'own'
                                  ? stateB.housing.monthlyMortgagePI
                                  : stateB.housing.monthlyRent) -
                                (stateA.housing.tenureMode === 'own'
                                  ? stateA.housing.monthlyMortgagePI
                                  : stateA.housing.monthlyRent)
                              ),
                            },
                            {
                              label: t.rowMonthlyPropTax,
                              a: -stateA.housing.monthlyPropertyTax,
                              b: -stateB.housing.monthlyPropertyTax,
                              delta: -(
                                stateB.housing.monthlyPropertyTax - stateA.housing.monthlyPropertyTax
                              ),
                            },
                            {
                              label: t.rowMonthlyInsuranceHoa,
                              a: -(stateA.housing.monthlyHomeInsurance + stateA.housing.monthlyHoa),
                              b: -(stateB.housing.monthlyHomeInsurance + stateB.housing.monthlyHoa),
                              delta: -(
                                stateB.housing.monthlyHomeInsurance +
                                stateB.housing.monthlyHoa -
                                (stateA.housing.monthlyHomeInsurance + stateA.housing.monthlyHoa)
                              ),
                            },
                            {
                              label: t.rowCombinedStatePropTax,
                              a: stateA.combinedStateAndPropertyTax,
                              b: stateB.combinedStateAndPropertyTax,
                              delta: comparison.combinedStateAndPropertyTaxDelta,
                              bold: true,
                              accent:
                                comparison.combinedStateAndPropertyTaxDelta <= 0
                                  ? ('emerald' as const)
                                  : ('amber' as const),
                            },
                            {
                              label: t.rowAnnualHousingTotal,
                              a: -stateA.housing.annualHousingTotal,
                              b: -stateB.housing.annualHousingTotal,
                              delta: -comparison.annualHousingDelta,
                            },
                            {
                              label: t.rowMonthlyNetHousing,
                              a: stateA.monthlyNetAfterHousing,
                              b: stateB.monthlyNetAfterHousing,
                              delta: comparison.monthlyNetAfterHousingDelta,
                              bold: true,
                              highlightRow: true,
                              accent:
                                comparison.monthlyNetAfterHousingDelta >= 0
                                  ? ('emerald' as const)
                                  : ('amber' as const),
                            },
                            {
                              label: t.rowAnnualNetHousing,
                              a: stateA.annualNetAfterHousing,
                              b: stateB.annualNetAfterHousing,
                              delta: comparison.annualNetAfterHousingDelta,
                              bold: true,
                              accent:
                                comparison.annualNetAfterHousingDelta >= 0
                                  ? ('emerald' as const)
                                  : ('amber' as const),
                            },
                          ]
                        : []),
                      {
                        label: t.rowBreakEvenHousingSalary,
                        a: stateA.annualGross,
                        b: comparison.breakEvenPostHousingGross,
                        delta: comparison.breakEvenPostHousingDelta,
                        bold: true,
                        accent: 'amber' as const,
                      },
                    ].map((row) => (
                      <tr
                        key={row.label}
                        className={`${
                          row.highlightRow ? 'bg-slate-50/90' : 'hover:bg-slate-50/60'
                        }`}
                      >
                        <td
                          className={`py-2.5 px-4 text-slate-800 ${
                            row.bold ? 'font-semibold text-slate-900' : ''
                          }`}
                        >
                          {row.label}
                        </td>
                        <td className="py-2.5 px-4 text-end font-mono tabular-nums text-slate-700">
                          {formatCurrency(row.a)}
                        </td>
                        <td
                          className={`py-2.5 px-4 text-end font-mono tabular-nums ${
                            row.bold ? 'font-semibold text-slate-900' : 'text-slate-700'
                          }`}
                        >
                          {formatCurrency(row.b)}
                        </td>
                        <td
                          className={`py-2.5 px-4 text-end font-mono tabular-nums font-medium ${
                            row.accent === 'emerald'
                              ? 'text-[#059669]'
                              : row.accent === 'amber'
                                ? 'text-[#D97706]'
                                : 'text-slate-600'
                          }`}
                        >
                          {formatCurrency(row.delta, true)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Charts */}
            <RelocationTimelineSvg
              comparison={comparison}
              housingEnabled={scenario.housingEnabled}
              t={t}
            />

            <StateComparisonChartSvg
              comparison={comparison}
              housingEnabled={scenario.housingEnabled}
              t={t}
            />

            <BreakEvenCurveSvg
              comparison={comparison}
              housingEnabled={scenario.housingEnabled}
              t={t}
            />
          </div>
        </section>

        {/* Full-Width Static Architectural Diagram */}
        <section className="mt-6">
          <StateMoveCueSvg
            comparison={comparison}
            housingEnabled={scenario.housingEnabled}
            t={t}
          />
        </section>

        {/* Notes readout in print mode */}
        {scenario.notes.trim().length > 0 && (
          <section className="hidden print:block mt-4 border border-slate-300 rounded-lg p-4">
            <div className="text-xs font-semibold text-slate-800 mb-1">{t.notesLabel}</div>
            <div className="text-xs text-slate-700 whitespace-pre-wrap">{scenario.notes}</div>
          </section>
        )}

        {/* Programmatic SEO Corridors, Editorial Guide & FAQ */}
        <EditorialGuide
          t={t}
          onSelectCorridor={(patch) => setScenario((prev) => ({ ...prev, ...patch }))}
        />
      </main>

      <footer className="bg-white border-t border-[#E2E8F0] mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>StateMoveCue · {CANONICAL_ORIGIN.replace('https://', '')}</span>
          <span>{t.footerPrivacyNote}</span>
        </div>
      </footer>
    </div>
  );
}
