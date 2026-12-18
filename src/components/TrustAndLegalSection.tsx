import React from 'react';
import {
  CANONICAL_URL,
  CONTACT_EMAIL,
  PARENT_SITE_URL,
  PRIVACY_POLICY_URL,
  PUBLISHER_NAME,
} from '../config/seo';
import { TranslationBundle } from '../i18n/translations';

interface TrustAndLegalSectionProps {
  t: TranslationBundle;
}

export const TrustAndLegalSection: React.FC<TrustAndLegalSectionProps> = ({ t }) => {
  return (
    <section
      aria-label={t.aboutTitle}
      className="mt-14 pt-12 border-t border-[#E2E8F0] space-y-8 no-print"
    >
      {/* About Us / Methodology */}
      <div id="about" className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 max-w-5xl space-y-3 scroll-mt-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          {t.aboutTitle}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 max-w-[75ch]">{t.aboutP1}</p>
        <p className="text-sm leading-relaxed text-slate-600 max-w-[75ch]">{t.aboutP2}</p>
        <p className="text-sm leading-relaxed text-slate-600 max-w-[75ch]">{t.aboutP3}</p>
      </div>

      {/* Privacy, Cookies/Local Storage, Legal Notice, Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
        <article
          id="privacy-local"
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2.5 scroll-mt-6"
        >
          <h3 className="text-base font-semibold text-slate-900">{t.privacySectionTitle}</h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
            {t.privacySectionBody}
          </p>
          <div className="pt-1">
            <a
              href={PRIVACY_POLICY_URL}
              className="text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
            >
              {t.privacyPolicyLinkLabel} →
            </a>
          </div>
        </article>

        <article
          id="cookies-storage"
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2.5 scroll-mt-6"
        >
          <h3 className="text-base font-semibold text-slate-900">{t.cookiesSectionTitle}</h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
            {t.cookiesSectionBody}
          </p>
          <ul className="text-xs text-slate-600 space-y-1 pt-1 font-mono">
            <li>· statemovecue_state_v2 — {t.storageKeyStateDesc}</li>
            <li>· statemovecue_lang_v1 — {t.storageKeyLangDesc}</li>
          </ul>
        </article>

        <article
          id="legal-notice"
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2.5 scroll-mt-6"
        >
          <h3 className="text-base font-semibold text-slate-900">{t.legalSectionTitle}</h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
            {t.legalSectionBody}
          </p>
          <div className="text-xs text-slate-600 pt-1 space-y-0.5">
            <div>
              {PUBLISHER_NAME} · Madrid, Spain ·{' '}
              <a href={PARENT_SITE_URL} className="text-[#1E40AF] hover:underline underline-offset-4">
                bastelar.com
              </a>
            </div>
            <div className="font-mono text-[11px] text-slate-500 break-all">{CANONICAL_URL}</div>
          </div>
        </article>

        <article
          id="contact"
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2.5 scroll-mt-6"
        >
          <h3 className="text-base font-semibold text-slate-900">{t.contactSectionTitle}</h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
            {t.contactSectionBody}
          </p>
          <div className="pt-1">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};
