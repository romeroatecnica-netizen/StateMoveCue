import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface EditorialGuideProps {
  t: TranslationBundle;
}

export const EditorialGuide: React.FC<EditorialGuideProps> = ({ t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="guide" className="mt-14 pt-12 border-t border-[#E2E8F0] space-y-12 no-print">
      <div className="max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.guideTitle}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8">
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

      <div id="faq" className="max-w-4xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.faqTitle}
        </h2>

        <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
          {t.faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-start text-[15px] font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-[15px] leading-relaxed text-slate-600 max-w-[75ch]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-4xl bg-white border border-[#E2E8F0] rounded-xl p-6 text-xs leading-relaxed text-slate-600">
        {t.disclaimerText}
      </div>
    </section>
  );
};
