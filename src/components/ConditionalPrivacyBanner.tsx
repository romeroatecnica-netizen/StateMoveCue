import React, { useEffect, useState } from 'react';
import { PRIVACY_POLICY_URL } from '../config/seo';
import { TranslationBundle } from '../i18n/translations';

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
    gtag?: unknown;
    dataLayer?: unknown[];
  }
}

const CONSENT_STORAGE_KEY = 'statemovecue_consent_v1';
// Static flags: no active analytics or non-technical storage in this phase
const HAS_ANALYTICS_CONFIGURED = false;
const HAS_NON_TECHNICAL_STORAGE = false;
const CMP_WAIT_MS = 1350;

function hasExternalCmp(): boolean {
  return typeof window !== 'undefined' && (
    typeof window.googlefc !== 'undefined' ||
    typeof window.__tcfapi === 'function'
  );
}

function hasActiveTrackingTechnology(): boolean {
  if (HAS_ANALYTICS_CONFIGURED || HAS_NON_TECHNICAL_STORAGE) {
    return true;
  }
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  if (typeof window.gtag === 'function' || (Array.isArray(window.dataLayer) && window.dataLayer.length > 0)) {
    return true;
  }
  const trackingScript = document.querySelector(
    'script[src*="googletagmanager.com"], script[src*="google-analytics.com"], script[src*="clarity.ms"], script[src*="hotjar.com"]'
  );
  if (trackingScript) {
    return true;
  }
  const nonEmptyCookies = document.cookie
    .split(';')
    .map((c) => c.trim())
    .filter((c) => c.length > 0 && !c.startsWith('statemovecue_'));
  return nonEmptyCookies.length > 0;
}

interface ConditionalPrivacyBannerProps {
  t: TranslationBundle;
}

export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({ t }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (existing === 'accepted' || existing === 'essential') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      if (hasExternalCmp()) {
        // Yield control to external CMP and avoid duplicate banners
        setVisible(false);
        return;
      }
      if (!hasActiveTrackingTechnology()) {
        // Strictly technical local storage only: do not display an unnecessary banner
        setVisible(false);
        return;
      }
      setVisible(true);
    }, CMP_WAIT_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label={t.bannerTitle}
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 sm:max-w-md z-50 bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-lg no-print"
    >
      <div className="space-y-2.5">
        <div className="text-sm font-semibold text-slate-900">{t.bannerTitle}</div>
        <p className="text-xs leading-relaxed text-slate-600">
          {t.bannerBody}{' '}
          <a
            href={PRIVACY_POLICY_URL}
            className="font-semibold text-[#1E40AF] hover:underline underline-offset-4"
          >
            {t.privacyPolicyLinkLabel}
          </a>
        </p>
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {t.bannerEssentialOnly}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1E40AF] text-white hover:bg-blue-900 cursor-pointer whitespace-nowrap"
          >
            {t.bannerAccept}
          </button>
        </div>
      </div>
    </aside>
  );
};
