import { NEXT_UP_IDS } from '../constants';
import React from 'react';
import { useApp } from '../AppContext';
import { useDocs } from '../i18n/docs';
import { sitePath } from '../lib/sitePaths';
import PageShell from '../components/PageShell';
import { AppPage, AppsPage } from './AppsPage';
import type { AppSlug } from '../i18n/taglines';
import StudioShell from './StudioShell';
import DocPage from './DocPage';
import ProductsPage from './ProductsPage';
import VoxPage from './VoxPage';
import PressPage from './PressPage';
import CreditsPage from './CreditsPage';
import VolunteerPage from './VolunteerPage';

export type PageId = 'plaza-privacy' | 'apps' | `app-${AppSlug}` | 'products' | 'volunteer' | 'vox' | 'vox-privacy' | 'vox-terms' | 'vox-guide' | 'vox-press' | 'vox-credits';

// Renders the page named by <html data-page="...">; each page has its own HTML file
const SitePage: React.FC<{ page: PageId }> = ({ page }) => {
  const { t } = useApp();
  const docs = useDocs();
  const vox = { href: sitePath('vox/'), label: t.voxJapaneseTitle };
  // Breadcrumb trails: each page appends its own title as the last crumb
  const voxTrail = (label: string) => [
    { label: t.navPaidApps, href: sitePath('products/') },
    { label: t.voxJapaneseTitle, href: sitePath('vox/') },
    { label },
  ];

  if (page === 'apps' || page.startsWith('app-')) {
    return (
      <PageShell area="plaza" brand="Penko Software" brandHref={sitePath('')} links={[{ href: sitePath('apps/'), label: t.navProjects }]}>
        {page === 'apps' ? <AppsPage /> : <AppPage slug={page.slice(4) as AppSlug} />}
      </PageShell>
    );
  }

  switch (page) {
    case 'plaza-privacy':
      return (
        <PageShell
          area="plaza"
          brand="Penko Software"
          brandHref={sitePath('')}
          links={[
            { href: sitePath('', 'products'), label: t.navProjects },
            ...(NEXT_UP_IDS.length ? [{ href: sitePath('', 'roadmap'), label: t.navRoadmap }] : []),
          ]}
        >
          <DocPage pageId="plaza-privacy" legal title={docs.plazaPrivacy.title} intro={docs.plazaPrivacy.summary} sections={docs.plazaPrivacy.sections} crumbs={[{ label: 'Penko Plaza', href: sitePath('') }, { label: t.footerPrivacy }]} />
        </PageShell>
      );
    case 'products':
      return <StudioShell><ProductsPage /></StudioShell>;
    case 'volunteer':
      return (
        <PageShell area="volunteer" brand="Penko Software" brandHref={sitePath('')} links={[]}>
          <VolunteerPage />
        </PageShell>
      );
    case 'vox':
      return (
        <StudioShell extraLinks={[
          { href: '#features', label: docs.vox.sectionFeatures },
          { href: '#requirements', label: docs.vox.requirements.title },
          { href: '#faq', label: docs.vox.faqTitle },
          { href: sitePath('vox/guide/'), label: docs.common.guide },
          { href: '#support', label: docs.vox.support.title },
        ]}>
          <VoxPage />
        </StudioShell>
      );
    case 'vox-privacy':
      return <StudioShell extraLinks={[vox]}><DocPage pageId="vox-privacy" legal title={docs.voxPrivacy.title} intro={docs.voxPrivacy.summary} sections={docs.voxPrivacy.sections} crumbs={voxTrail(docs.common.privacy)} /></StudioShell>;
    case 'vox-terms':
      return <StudioShell extraLinks={[vox]}><DocPage pageId="vox-terms" legal title={docs.voxTerms.title} intro={docs.voxTerms.summary} sections={docs.voxTerms.sections} crumbs={voxTrail(docs.common.terms)} /></StudioShell>;
    case 'vox-guide':
      return <StudioShell extraLinks={[vox]}><DocPage pageId="vox-guide" title={docs.voxGuide.title} intro={docs.voxGuide.intro} sections={docs.voxGuide.sections} crumbs={voxTrail(docs.common.guide)} /></StudioShell>;
    case 'vox-press':
      return <StudioShell extraLinks={[vox]}><PressPage /></StudioShell>;
    case 'vox-credits':
      return <StudioShell extraLinks={[vox]}><CreditsPage /></StudioShell>;
  }
};

export default SitePage;
