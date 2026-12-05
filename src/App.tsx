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
} from './utils/stateMoveEngine';

const STORAGE_SCENARIO_KEY = 'statemovecue_state_v1';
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
    const raw = window.localStorage.getItem(STORAGE_SCENARIO_KEY);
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

  // Persist language & sync SEO metadata / JSON-LD / dir="rtl|ltr"
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }

    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.metaTitle;

    const canonicalUrl = getCanonicalUrlForLang(lang);

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', t.metaDescription);
    setMeta('meta[property="og:title"]', t.metaTitle);
    setMeta('meta[property="og:description"]', t.metaDescription);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', t.metaTitle);
    setMeta('meta[name="twitter:description"]', t.metaDescription);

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
            name: 'StateMoveCue',
            url: canonicalUrl,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            inLanguage: lang,
            description: t.metaDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'HowTo',
            name: t.heroTitle,
            description: t.heroSubtitle,
            step: [
              { '@type': 'HowToStep', name: t.schemaStep1, text: t.originStateLabel },
              { '@type': 'HowToStep', name: t.schemaStep2, text: t.filingStatusLabel },
              { '@type': 'HowToStep', name: t.schemaStep3, text: t.housingSectionHeading },
              { '@type': 'HowToStep', name: t.schemaStep4, text: t.kpiBreakEvenTitle },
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
  }, [lang, langMeta.dir, t]);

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
    setScenario((prev) => ({
      ...prev,
      originState: nextCode,
      housingA: {
        ...prev.housingA,
        propertyTaxAnnualPct: STATE_PROFILES[nextCode].typicalPropertyTaxPct,
      },
    }));
  };

  const handleStateBChange = (nextCode: StateCode) => {
    setScenario((prev) => ({
      ...prev,
      destinationState: nextCode,
      housingB: {
        ...prev.housingB,
        propertyTaxAnnualPct: STATE_PROFILES[nextCode].typicalPropertyTaxPct,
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
    }));
  };

  const canonicalShareUrl = useMemo(() => {
    const hash = encodeScenarioToHash(scenario);
    const base = lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
    return `${base}${hash}`;
  }, [scenario, lang]);

  const whatsappHref = useMemo(() => {
    const { stateA, stateB, annualTakeHomeDelta, monthlyNetAfterHousingDelta, breakEvenPostHousingGross, breakEvenPaycheckGross } =
      comparison;
    const beGross = scenario.housingEnabled ? breakEvenPostHousingGross : breakEvenPaycheckGross;
    const lines = [
      `StateMoveCue (${stateA.stateCode} -> ${stateB.stateCode})`,
      `${t.rowGrossSalary}: ${formatCurrency(stateA.annualGross)}`,
      `${t.kpiNetGainTitle}: ${formatCurrency(annualTakeHomeDelta, true)}${t.annualSuffix}`,
      scenario.housingEnabled
        ? `${t.kpiPostHousingDeltaTitle}: ${formatCurrency(monthlyNetAfterHousingDelta, true)}${t.monthlySuffix}`
        : null,
      `${t.kpiBreakEvenTitle}: ${formatCurrency(beGross)}`,
      canonicalShareUrl,
    ].filter(Boolean);
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [comparison, scenario.housingEnabled, t, canonicalShareUrl]);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalShareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback selection copy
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
      const rawScenario = parsed && typeof parsed === 'object' && 'scenario' in parsed ? parsed.scenario : parsed;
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

  const { stateA, stateB } = comparison;
  const profileA = STATE_PROFILES[scenario.originState];
  const profileB = STATE_PROFILES[scenario.destinationState];
  const monthlyPropTaxA = computeMonthlyPropertyTax(scenario.housingA);
  const monthlyPropTaxB = computeMonthlyPropertyTax(scenario.housingB);

  const activeBreakEvenGross = scenario.housingEnabled
    ? comparison.breakEvenPostHousingGross
    : comparison.breakEvenPaycheckGross;
  const activeBreakEvenDelta = scenario.housingEnabled
    ? comparison.breakEvenPostHousingDelta
    : comparison.breakEvenPaycheckDelta;

  const isNetGainPositive = comparison.annualTakeHomeDelta >= 0;
  const isPostHousingPositive = comparison.annualNetAfterHousingDelta >= 0;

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
              href="#breakdown"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navBreakdown}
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
            <a
              href="#faq"
              className="hover:text-slate-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.navFaq}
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
            <p className="text-xs font-medium text-slate-500">{t.heroMetaLine}</p>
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
                  scenario.annualGrossSalary === preset.scenario.annualGrossSalary &&
                  scenario.filingStatus === preset.scenario.filingStatus;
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

        {/* Print Summary Header (visible only when printing) */}
        <div className="hidden print:block mb-6 pb-4 border-b border-slate-300">
          <div className="text-lg font-bold text-slate-900">
            StateMoveCue — {stateA.stateCode} ({profileA.name}) → {stateB.stateCode} ({profileB.name})
          </div>
          <div className="text-xs text-slate-600 mt-1 tabular-nums">
            {t.rowGrossSalary}: {formatCurrency(stateA.annualGross)} · {t.filingStatusLabel}: {scenario.filingStatus} · {canonicalShareUrl}
          </div>
        </div>

        {/* Main Two-Column Workspace */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Inputs Column */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-6 no-print">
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
                <p className="text-[11px] text-slate-500 mt-1">
                  {profileA.taxType === 'none'
                    ? t.noStateTaxNote
                    : `Top marginal: ${(profileA.topMarginalRate * 100).toFixed(2)}%`}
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
                <p className="text-[11px] text-slate-500 mt-1">
                  {profileB.taxType === 'none'
                    ? t.noStateTaxNote
                    : `Top marginal: ${(profileB.topMarginalRate * 100).toFixed(2)}%`}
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
                  min={40000}
                  max={450000}
                  step={5000}
                  value={Math.min(450000, Math.max(40000, scenario.annualGrossSalary))}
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
                  className="rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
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
                    className="w-full h-10 px-3 rounded-lg border border-[#E2E8F0] text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
                  />
                </div>
              )}
            </div>

            {/* Filing Status */}
            <div className="pt-4 border-t border-slate-100">
              <span className="block text-xs font-medium text-slate-700 mb-2">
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
                      className={`px-2 py-2 rounded-md text-xs font-medium transition-colors truncate cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                      title={label}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pre-Tax Deductions */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-semibold text-slate-800">{t.preTaxHeading}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="pretax-401k" className="block text-[11px] font-medium text-slate-600 mb-1">
                    {t.preTax401kLabel}
                  </label>
                  <input
                    id="pretax-401k"
                    type="number"
                    min={0}
                    max={70000}
                    step={500}
                    value={scenario.preTax401k}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTax401k: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums text-slate-900 focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="pretax-hsa" className="block text-[11px] font-medium text-slate-600 mb-1">
                    {t.preTaxHsaLabel}
                  </label>
                  <input
                    id="pretax-hsa"
                    type="number"
                    min={0}
                    max={20000}
                    step={250}
                    value={scenario.preTaxHsaFsa}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTaxHsaFsa: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums text-slate-900 focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
                <div>
                  <label htmlFor="pretax-med" className="block text-[11px] font-medium text-slate-600 mb-1">
                    {t.preTaxMedicalLabel}
                  </label>
                  <input
                    id="pretax-med"
                    type="number"
                    min={0}
                    max={50000}
                    step={200}
                    value={scenario.preTaxMedical}
                    onChange={(e) =>
                      setScenario((prev) => ({
                        ...prev,
                        preTaxMedical: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono tabular-nums text-slate-900 focus:outline-none focus:border-[#1E40AF]"
                  />
                </div>
              </div>
            </div>

            {/* Housing & Property Tax Adjustment */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-800">{t.housingSectionHeading}</h3>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scenario.housingEnabled}
                    onChange={(e) =>
                      setScenario((prev) => ({ ...prev, housingEnabled: e.target.checked }))
                    }
                    className="rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                  />
                  <span>{t.housingToggleLabel}</span>
                </label>
              </div>

              {scenario.housingEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* State A Housing */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                    <div className="text-xs font-semibold text-slate-900">
                      {t.stateALabel} ({scenario.originState})
                    </div>
                    <div>
                      <label htmlFor="rent-a" className="block text-[11px] text-slate-600 mb-1">
                        {t.monthlyRentMortgageLabel}
                      </label>
                      <input
                        id="rent-a"
                        type="number"
                        min={0}
                        step={50}
                        value={scenario.housingA.monthlyRentOrMortgage}
                        onChange={(e) =>
                          setScenario((prev) => ({
                            ...prev,
                            housingA: {
                              ...prev.housingA,
                              monthlyRentOrMortgage: Math.max(0, Number(e.target.value) || 0),
                            },
                          }))
                        }
                        className="w-full h-9 px-2.5 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums text-slate-900"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] text-slate-600 mb-1">
                        {t.propertyTaxModeLabel}
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-md">
                        <button
                          type="button"
                          onClick={() =>
                            setScenario((prev) => ({
                              ...prev,
                              housingA: { ...prev.housingA, propertyTaxMode: 'percent' },
                            }))
                          }
                          className={`py-1 px-1.5 rounded text-[11px] font-medium truncate cursor-pointer ${
                            scenario.housingA.propertyTaxMode === 'percent'
                              ? 'bg-white text-slate-900'
                              : 'text-slate-600'
                          }`}
                        >
                          {t.propModePercent}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setScenario((prev) => ({
                              ...prev,
                              housingA: { ...prev.housingA, propertyTaxMode: 'direct' },
                            }))
                          }
                          className={`py-1 px-1.5 rounded text-[11px] font-medium truncate cursor-pointer ${
                            scenario.housingA.propertyTaxMode === 'direct'
                              ? 'bg-white text-slate-900'
                              : 'text-slate-600'
                          }`}
                        >
                          {t.propModeDirect}
                        </button>
                      </div>
                    </div>

                    {scenario.housingA.propertyTaxMode === 'percent' ? (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label htmlFor="home-a" className="block text-[11px] text-slate-600 mb-1">
                            {t.homeValueLabel}
                          </label>
                          <input
                            id="home-a"
                            type="number"
                            min={0}
                            step={10000}
                            value={scenario.housingA.homeValue}
                            onChange={(e) =>
                              setScenario((prev) => ({
                                ...prev,
                                housingA: {
                                  ...prev.housingA,
                                  homeValue: Math.max(0, Number(e.target.value) || 0),
                                },
                              }))
                            }
                            className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="ptax-a" className="block text-[11px] text-slate-600 mb-1">
                            {t.propTaxPctLabel}
                          </label>
                          <input
                            id="ptax-a"
                            type="number"
                            min={0}
                            max={10}
                            step={0.05}
                            value={scenario.housingA.propertyTaxAnnualPct}
                            onChange={(e) =>
                              setScenario((prev) => ({
                                ...prev,
                                housingA: {
                                  ...prev.housingA,
                                  propertyTaxAnnualPct: Math.max(0, Number(e.target.value) || 0),
                                },
                              }))
                            }
                            className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="ptax-direct-a" className="block text-[11px] text-slate-600 mb-1">
                          {t.monthlyPropTaxLabel}
                        </label>
                        <input
                          id="ptax-direct-a"
                          type="number"
                          min={0}
                          step={25}
                          value={scenario.housingA.monthlyPropertyTaxDirect}
                          onChange={(e) =>
                            setScenario((prev) => ({
                              ...prev,
                              housingA: {
                                ...prev.housingA,
                                monthlyPropertyTaxDirect: Math.max(0, Number(e.target.value) || 0),
                              },
                            }))
                          }
                          className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                        />
                      </div>
                    )}

                    <div className="text-[11px] text-slate-600 font-mono tabular-nums pt-1 border-t border-slate-200/70">
                      {t.monthlyPropTaxLabel}: {formatCurrency(monthlyPropTaxA)}
                      {t.monthlySuffix}
                    </div>
                  </div>

                  {/* State B Housing */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                    <div className="text-xs font-semibold text-slate-900">
                      {t.stateBLabel} ({scenario.destinationState})
                    </div>
                    <div>
                      <label htmlFor="rent-b" className="block text-[11px] text-slate-600 mb-1">
                        {t.monthlyRentMortgageLabel}
                      </label>
                      <input
                        id="rent-b"
                        type="number"
                        min={0}
                        step={50}
                        value={scenario.housingB.monthlyRentOrMortgage}
                        onChange={(e) =>
                          setScenario((prev) => ({
                            ...prev,
                            housingB: {
                              ...prev.housingB,
                              monthlyRentOrMortgage: Math.max(0, Number(e.target.value) || 0),
                            },
                          }))
                        }
                        className="w-full h-9 px-2.5 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums text-slate-900"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] text-slate-600 mb-1">
                        {t.propertyTaxModeLabel}
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-md">
                        <button
                          type="button"
                          onClick={() =>
                            setScenario((prev) => ({
                              ...prev,
                              housingB: { ...prev.housingB, propertyTaxMode: 'percent' },
                            }))
                          }
                          className={`py-1 px-1.5 rounded text-[11px] font-medium truncate cursor-pointer ${
                            scenario.housingB.propertyTaxMode === 'percent'
                              ? 'bg-white text-slate-900'
                              : 'text-slate-600'
                          }`}
                        >
                          {t.propModePercent}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setScenario((prev) => ({
                              ...prev,
                              housingB: { ...prev.housingB, propertyTaxMode: 'direct' },
                            }))
                          }
                          className={`py-1 px-1.5 rounded text-[11px] font-medium truncate cursor-pointer ${
                            scenario.housingB.propertyTaxMode === 'direct'
                              ? 'bg-white text-slate-900'
                              : 'text-slate-600'
                          }`}
                        >
                          {t.propModeDirect}
                        </button>
                      </div>
                    </div>

                    {scenario.housingB.propertyTaxMode === 'percent' ? (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label htmlFor="home-b" className="block text-[11px] text-slate-600 mb-1">
                            {t.homeValueLabel}
                          </label>
                          <input
                            id="home-b"
                            type="number"
                            min={0}
                            step={10000}
                            value={scenario.housingB.homeValue}
                            onChange={(e) =>
                              setScenario((prev) => ({
                                ...prev,
                                housingB: {
                                  ...prev.housingB,
                                  homeValue: Math.max(0, Number(e.target.value) || 0),
                                },
                              }))
                            }
                            className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="ptax-b" className="block text-[11px] text-slate-600 mb-1">
                            {t.propTaxPctLabel}
                          </label>
                          <input
                            id="ptax-b"
                            type="number"
                            min={0}
                            max={10}
                            step={0.05}
                            value={scenario.housingB.propertyTaxAnnualPct}
                            onChange={(e) =>
                              setScenario((prev) => ({
                                ...prev,
                                housingB: {
                                  ...prev.housingB,
                                  propertyTaxAnnualPct: Math.max(0, Number(e.target.value) || 0),
                                },
                              }))
                            }
                            className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="ptax-direct-b" className="block text-[11px] text-slate-600 mb-1">
                          {t.monthlyPropTaxLabel}
                        </label>
                        <input
                          id="ptax-direct-b"
                          type="number"
                          min={0}
                          step={25}
                          value={scenario.housingB.monthlyPropertyTaxDirect}
                          onChange={(e) =>
                            setScenario((prev) => ({
                              ...prev,
                              housingB: {
                                ...prev.housingB,
                                monthlyPropertyTaxDirect: Math.max(0, Number(e.target.value) || 0),
                              },
                            }))
                          }
                          className="w-full h-8 px-2 rounded-md border border-[#E2E8F0] bg-white text-xs font-mono tabular-nums"
                        />
                      </div>
                    )}

                    <div className="text-[11px] text-slate-600 font-mono tabular-nums pt-1 border-t border-slate-200/70">
                      {t.monthlyPropTaxLabel}: {formatCurrency(monthlyPropTaxB)}
                      {t.monthlySuffix}
                    </div>
                  </div>
                </div>
              )}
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
                className="w-full p-2.5 rounded-lg border border-[#E2E8F0] text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
              />
            </div>
          </div>

          {/* Right Outputs Column */}
          <div className="lg:col-span-7 space-y-6 print-full-width">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* KPI 1: Paycheck Net Gain */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">{t.kpiNetGainTitle}</div>
                <div
                  className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    isNetGainPositive ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {formatCurrency(comparison.annualTakeHomeDelta, true)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.annualSuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {formatCurrency(comparison.monthlyTakeHomeDelta, true)}
                  {t.monthlySuffix} · {t.rowStateTax}:{' '}
                  {formatCurrency(comparison.annualStateTaxDelta, true)}
                </div>
              </div>

              {/* KPI 2: State B Take-Home Pay */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiDestTakeHomeTitle} ({stateB.stateCode})
                </div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight text-slate-900">
                  {formatCurrency(stateB.annualTakeHome)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.annualSuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {formatCurrency(stateB.monthlyTakeHome)}
                  {t.monthlySuffix} · Eff. tax {formatPct(stateB.effectiveTotalTaxRate)}
                </div>
              </div>

              {/* KPI 3: Break-Even Gross Salary in State B */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpiBreakEvenTitle} ({stateB.stateCode})
                </div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight text-[#D97706]">
                  {formatCurrency(activeBreakEvenGross)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.annualSuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {scenario.housingEnabled ? t.postHousingEqualLabel : t.paycheckEqualLabel} ·{' '}
                  {formatCurrency(activeBreakEvenDelta, true)} vs {stateA.stateCode}
                </div>
              </div>

              {/* KPI 4: Net After Housing Delta */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 print-break-inside-avoid">
                <div className="text-xs font-medium text-slate-500">{t.kpiPostHousingDeltaTitle}</div>
                <div
                  className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
                    isPostHousingPositive ? 'text-[#059669]' : 'text-[#D97706]'
                  }`}
                >
                  {formatCurrency(comparison.monthlyNetAfterHousingDelta, true)}
                  <span className="text-sm font-normal text-slate-500 ms-1">{t.monthlySuffix}</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 font-mono tabular-nums">
                  {scenario.housingEnabled
                    ? `${formatCurrency(comparison.annualNetAfterHousingDelta, true)}${t.annualSuffix} · Δ Housing ${formatCurrency(comparison.monthlyHousingDelta, true)}${t.monthlySuffix}`
                    : t.housingDisabledHint}
                </div>
              </div>
            </div>

            {/* Side-by-Side Breakdown Table */}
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
                        label: t.rowPreTax401k,
                        a: -stateA.preTax401k,
                        b: -stateB.preTax401k,
                        delta: -(stateB.preTax401k - stateA.preTax401k),
                      },
                      {
                        label: t.rowPreTaxHsa,
                        a: -stateA.preTaxHsaFsa,
                        b: -stateB.preTaxHsaFsa,
                        delta: -(stateB.preTaxHsaFsa - stateA.preTaxHsaFsa),
                      },
                      {
                        label: t.rowPreTaxMed,
                        a: -stateA.preTaxMedical,
                        b: -stateB.preTaxMedical,
                        delta: -(stateB.preTaxMedical - stateA.preTaxMedical),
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
                        accent: comparison.annualStateTaxDelta < 0 ? 'emerald' : undefined,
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
                        accent: comparison.annualTakeHomeDelta >= 0 ? 'emerald' : 'amber',
                      },
                      {
                        label: t.rowMonthlyTakeHome,
                        a: stateA.monthlyTakeHome,
                        b: stateB.monthlyTakeHome,
                        delta: comparison.monthlyTakeHomeDelta,
                        bold: true,
                        accent: comparison.monthlyTakeHomeDelta >= 0 ? 'emerald' : 'amber',
                      },
                      ...(scenario.housingEnabled
                        ? [
                            {
                              label: t.rowMonthlyRent,
                              a: -stateA.monthlyRentOrMortgage,
                              b: -stateB.monthlyRentOrMortgage,
                              delta: -(stateB.monthlyRentOrMortgage - stateA.monthlyRentOrMortgage),
                            },
                            {
                              label: t.rowMonthlyPropTax,
                              a: -stateA.monthlyPropertyTax,
                              b: -stateB.monthlyPropertyTax,
                              delta: -(stateB.monthlyPropertyTax - stateA.monthlyPropertyTax),
                            },
                            {
                              label: t.rowAnnualHousingTotal,
                              a: -stateA.annualHousingTotal,
                              b: -stateB.annualHousingTotal,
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
                        label: t.rowBreakEvenPaycheck,
                        a: stateA.annualGross,
                        b: comparison.breakEvenPaycheckGross,
                        delta: comparison.breakEvenPaycheckDelta,
                        accent: 'amber',
                      },
                      ...(scenario.housingEnabled
                        ? [
                            {
                              label: t.rowBreakEvenHousing,
                              a: stateA.annualGross,
                              b: comparison.breakEvenPostHousingGross,
                              delta: comparison.breakEvenPostHousingDelta,
                              bold: true,
                              accent: 'amber' as const,
                            },
                          ]
                        : []),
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

            {/* Interactive SVG Charts */}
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

        {/* Editorial SEO Guide & FAQ */}
        <EditorialGuide t={t} />
      </main>

      <footer className="bg-white border-t border-[#E2E8F0] mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            StateMoveCue · {CANONICAL_ORIGIN.replace('https://', '')}
          </span>
          <span>{t.footerPrivacyNote}</span>
        </div>
      </footer>
    </div>
  );
}
