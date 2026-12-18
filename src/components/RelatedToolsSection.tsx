import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PARENT_SITE_URL, RELATED_TOOLS } from '../config/seo';
import { LangCode, TranslationBundle } from '../i18n/translations';

interface RelatedToolsSectionProps {
  lang: LangCode;
  t: TranslationBundle;
}

export const RelatedToolsSection: React.FC<RelatedToolsSectionProps> = ({ lang, t }) => {
  const descKey: 'en' | 'es' | 'de' = lang === 'es' ? 'es' : lang === 'de' ? 'de' : 'en';

  return (
    <section
      id="related-tools"
      aria-labelledby="related-tools-heading"
      className="mt-14 pt-12 border-t border-[#E2E8F0] no-print"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-3xl">
          <h2
            id="related-tools-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]"
          >
            {t.relatedToolsTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{t.relatedToolsSubtitle}</p>
        </div>
        <a
          href={PARENT_SITE_URL}
          className="text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          {t.viewFullCatalog}
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RELATED_TOOLS.map((tool) => (
          <a
            key={tool.id}
            href={tool.url}
            className="bg-white border border-[#E2E8F0] hover:border-[#1E40AF] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors group"
          >
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium text-slate-500">
                bastelar.com · {tool.scope}
              </div>
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors flex items-center justify-between gap-2">
                <span>{tool.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1E40AF] shrink-0" aria-hidden="true" />
              </h3>
              <p className="text-xs leading-relaxed text-slate-600">
                {tool.descriptions[descKey]}
              </p>
            </div>
            <span className="text-xs font-medium text-[#1E40AF] truncate">{tool.url.replace('https://', '')}</span>
          </a>
        ))}
      </div>
    </section>
  );
};
