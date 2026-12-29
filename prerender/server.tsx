// Server-side entry used only at build time (see scripts/prerender.mjs): renders any page
// in any language to static HTML, so every URL arrives fully rendered.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../App';
import { AppProvider } from '../AppContext';
import SitePage, { PageId } from '../pages/SitePage';
import { LANGUAGES, Language, loadLocale } from '../i18n';
import { loadDocs } from '../i18n/docs';
import { getDescriptionKey } from '../components/productMeta';
import { productFor } from '../pages/AppsPage';
import { AppSlug, TAGLINES } from '../i18n/taglines';
import { PAGE_PATHS, PageKey, setServerSiteContext } from '../lib/sitePaths';

export { LANGUAGES, PAGE_PATHS };

// Which docs.meta entry holds each page's <title> and description
const META_KEYS = {
  home: 'home',
  'plaza-privacy': 'plazaPrivacy',
  products: 'products',
  volunteer: 'volunteer',
  vox: 'vox',
  'vox-privacy': 'voxPrivacy',
  'vox-terms': 'voxTerms',
  'vox-guide': 'voxGuide',
  'vox-press': 'voxPress',
  'vox-credits': 'voxCredits',
} as const;

export const renderPage = async (page: PageKey, lang: Language, root: string) => {
  setServerSiteContext({ root, lang, file: false });
  const [{ ui }, docs] = await Promise.all([loadLocale(lang), loadDocs(lang)]);
  const html = renderToString(
    <AppProvider language={lang}>
      {page === 'home' ? <App /> : <SitePage page={page as PageId} />}
    </AppProvider>
  );
  if (page === 'apps') return { html, meta: { title: `${ui.exploreAppsTitle} | Penko Software`, description: ui.heroDescription } };
  if (page.startsWith('app-')) {
    const slug = page.slice(4) as AppSlug, app = productFor(slug), tagline = TAGLINES[slug][lang];
    const description = ui[getDescriptionKey(app.id)];
    return {
      html,
      meta: { title: `${app.name}: ${tagline}`, description },
      image: `${app.liveUrl}social.jpg`,
      facts: {
        '@context': 'https://schema.org', '@type': 'WebApplication', name: app.name, url: app.liveUrl, description,
        operatingSystem: 'Any', applicationCategory: 'WebApplication', isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, sameAs: app.repoUrl,
        publisher: { '@type': 'Organization', name: 'Penko Software', url: 'https://penkosoftware.org/' },
      },
    };
  }
  if (page === 'home') return {
    html, meta: docs.meta.home,
    facts: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', name: 'Penko Software', alternateName: ['Penko', 'Penko Plaza'], url: 'https://penkosoftware.org/' },
        { '@type': 'Organization', name: 'Penko Software', url: 'https://penkosoftware.org/', logo: 'https://penkosoftware.org/pwa-512x512.png', sameAs: ['https://github.com/NA-Ag'] },
      ],
    },
  };
  return { html, meta: docs.meta[META_KEYS[page as keyof typeof META_KEYS]] };
};
