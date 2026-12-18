import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import {
  buildDefaultHousingForState,
  RelocationScenario,
  STATE_PROFILES,
  StateCode,
} from '../utils/stateMoveEngine';

interface CorridorDef {
  id: string;
  origin: StateCode;
  dest: StateCode;
  salary: number;
  headline: string;
  subline: string;
}

const PROGRAMMATIC_CORRIDORS: CorridorDef[] = [
  {
    id: 'ca-tx',
    origin: 'CA',
    dest: 'TX',
    salary: 160000,
    headline: 'Property Tax vs. State Income Tax: California vs. Texas',
    subline: 'Cost of owning a home in Texas after taxes (0% income tax vs. ~1.75% property tax)',
  },
  {
    id: 'ny-fl',
    origin: 'NY',
    dest: 'FL',
    salary: 185000,
    headline: 'Property Tax vs. State Income Tax: New York vs. Florida',
    subline: 'Cost of owning a home in Florida after taxes (0% state tax vs. coastal insurance)',
  },
  {
    id: 'nj-fl',
    origin: 'NJ',
    dest: 'FL',
    salary: 150000,
    headline: 'Property Tax vs. State Income Tax: New Jersey vs. Florida',
    subline: 'Leaving NJ 2.23% property tax + progressive income tax for Florida ownership',
  },
  {
    id: 'il-tx',
    origin: 'IL',
    dest: 'TX',
    salary: 145000,
    headline: 'Property Tax vs. State Income Tax: Illinois vs. Texas',
    subline: 'Comparing IL 4.95% flat tax + 2.08% property tax against TX 0% income tax + 1.75% property tax',
  },
  {
    id: 'ca-wa',
    origin: 'CA',
    dest: 'WA',
    salary: 210000,
    headline: 'Property Tax vs. State Income Tax: California vs. Washington',
    subline: 'Cost of owning a home in Washington after taxes for high-income tech households',
  },
  {
    id: 'ny-nc',
    origin: 'NY',
    dest: 'NC',
    salary: 155000,
    headline: 'Property Tax vs. State Income Tax: New York vs. North Carolina',
    subline: 'Cost of owning a home in North Carolina after taxes (4.25% flat tax + 0.72% property tax)',
  },
];

interface EditorialGuideProps {
  t: TranslationBundle;
  onSelectCorridor: (scenarioPatch: Partial<RelocationScenario>) => void;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({ t, onSelectCorridor }) => {
  const handleApplyCorridor = (corridor: CorridorDef) => {
    onSelectCorridor({
      originState: corridor.origin,
      destinationState: corridor.dest,
      annualGrossSalary: corridor.salary,
      useCustomDestSalary: false,
      destinationGrossSalary: corridor.salary,
      housingEnabled: true,
      housingA: buildDefaultHousingForState(corridor.origin, 'own', 4.0),
      housingB: buildDefaultHousingForState(corridor.dest, 'own', 6.35),
      destComparableMonthlyRent: STATE_PROFILES[corridor.dest].typicalMonthlyRent,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="guide" className="mt-14 pt-12 border-t border-[#E2E8F0] space-y-12 no-print">
      {/* Programmatic SEO State-Pair Corridors */}
      <div className="max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.programmaticTitle}
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-[75ch]">{t.programmaticSubtitle}</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROGRAMMATIC_CORRIDORS.map((c) => {
            const profA = STATE_PROFILES[c.origin];
            const profB = STATE_PROFILES[c.dest];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleApplyCorridor(c)}
                className="text-start bg-white border border-[#E2E8F0] hover:border-[#1E40AF] rounded-xl p-5 transition-colors flex flex-col justify-between gap-3 cursor-pointer group"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {c.origin} ({(profA.topMarginalRate * 100).toFixed(1)}% tax ·{' '}
                    {profA.typicalPropertyTaxPct.toFixed(2)}% prop) → {c.dest} (
                    {(profB.topMarginalRate * 100).toFixed(1)}% tax ·{' '}
                    {profB.typicalPropertyTaxPct.toFixed(2)}% prop)
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {c.headline}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{c.subline}</p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                  <span>${c.salary.toLocaleString('en-US')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step-by-Step Practical Walkthrough */}
      <div className="max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.howToTitle}
        </h2>
        <p className="text-sm text-slate-600 mt-1.5 max-w-[75ch]">{t.howToSubtitle}</p>

        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.howToSteps.map((step) => (
            <li
              key={step.title}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Practical Worked Example */}
      <div className="max-w-4xl bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {t.exampleTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-[75ch]">{t.exampleSubtitle}</p>
        </div>

        <dl className="divide-y divide-slate-100 border-y border-slate-100 text-xs sm:text-sm">
          {t.exampleRows.map((row) => (
            <div key={row.label} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <dt className="text-slate-700 font-medium">{row.label}</dt>
              <dd className="font-mono tabular-nums font-semibold text-slate-900">{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-[75ch]">
          {t.exampleTakeaway}
        </p>
      </div>

      {/* Editorial Guide */}
      <div className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.guideTitle}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6">
          <article className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">{t.guideSec1Title}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec1Body1}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec1Body2}
            </p>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">{t.guideSec2Title}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec2Body1}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec2Body2}
            </p>
          </article>

          <article className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">{t.guideSec3Title}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec3Body1}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
              {t.guideSec3Body2}
            </p>
          </article>
        </div>
      </div>

      {/* FAQ (native details so all answers exist directly in initial DOM) */}
      <div id="faq" className="max-w-4xl scroll-mt-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.faqTitle}
        </h2>

        <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
          {t.faqs.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group">
              <summary className="list-none w-full flex items-center justify-between gap-4 px-6 py-4 text-start text-[15px] font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer">
                <span>{item.q}</span>
                <ChevronDown
                  className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-5 pt-1 text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="max-w-4xl bg-white border border-[#E2E8F0] rounded-xl p-6 text-xs leading-relaxed text-slate-600">
        {t.disclaimerText}
      </div>
    </section>
  );
};
