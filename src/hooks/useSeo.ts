import { useEffect } from 'react';
import {
  CANONICAL_URL,
  PARENT_SITE_URL,
  PUBLISHER_NAME,
  SITE_BRAND,
} from '../config/seo';
import { LangCode, SUPPORTED_LANGS, TranslationBundle } from '../i18n/translations';

interface UseSeoParams {
  lang: LangCode;
  dir: 'ltr' | 'rtl';
  originStateName: string;
  destinationStateName: string;
  t: TranslationBundle;
  storageLangKey: string;
}

export function useSeo({
  lang,
  dir,
  originStateName,
  destinationStateName,
  t,
  storageLangKey,
}: UseSeoParams): void {
  useEffect(() => {
    try {
      window.localStorage.setItem(storageLangKey, lang);
    } catch {
      // ignore storage errors
    }

    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    const pageTitle =
      lang === 'en'
        ? `Property Tax vs. State Income Tax: ${originStateName} vs. ${destinationStateName} | ${SITE_BRAND}`
        : t.metaTitle;

    const pageDescription =
      lang === 'en'
        ? `Compare property tax vs. state income tax moving from ${originStateName} to ${destinationStateName}, simulate renting vs. buying in ${destinationStateName}, estimate the cost of owning a home after taxes, and review relocation break-even.`
        : t.metaDescription;

    document.title = pageTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    // Canonical, og:url, and hreflang remain pinned to the exact clean canonical URL
    setMeta('meta[name="description"]', pageDescription);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDescription);
    setMeta('meta[property="og:url"]', CANONICAL_URL);
    setMeta('meta[name="twitter:title"]', pageTitle);
    setMeta('meta[name="twitter:description"]', pageDescription);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', CANONICAL_URL);
    }

    document
      .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
      .forEach((link) => {
        link.setAttribute('href', CANONICAL_URL);
      });

    const jsonLdEl = document.getElementById('statemovecue-jsonld');
    if (jsonLdEl) {
      const schemaGraph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            '@id': `${CANONICAL_URL}#webapp`,
            name: SITE_BRAND,
            url: CANONICAL_URL,
            mainEntityOfPage: CANONICAL_URL,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            inLanguage: SUPPORTED_LANGS.map((l) => l.code),
            description: pageDescription,
            isPartOf: {
              '@type': 'WebSite',
              '@id': `${PARENT_SITE_URL}#website`,
              name: PUBLISHER_NAME,
              url: PARENT_SITE_URL,
            },
            publisher: {
              '@type': 'Organization',
              name: PUBLISHER_NAME,
              url: PARENT_SITE_URL,
            },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@type': 'HowTo',
            '@id': `${CANONICAL_URL}#howto`,
            mainEntityOfPage: CANONICAL_URL,
            name: t.howToTitle,
            description: pageDescription,
            step: t.howToSteps.map((step) => ({
              '@type': 'HowToStep',
              name: step.title,
              text: step.body,
            })),
          },
          {
            '@type': 'FAQPage',
            '@id': `${CANONICAL_URL}#faq`,
            mainEntityOfPage: CANONICAL_URL,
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
  }, [lang, dir, originStateName, destinationStateName, t, storageLangKey]);
}
