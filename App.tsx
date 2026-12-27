import React from 'react';
import PageShell from './components/PageShell';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import PrivacySection from './components/PrivacySection';
import WhatsNew from './components/WhatsNew';
import Roadmap from './components/Roadmap';
import { useApp } from './AppContext';
import { HUB_REPO_URL, NEXT_UP_IDS } from './constants';

export default function App() {
  const { t } = useApp();

  const links = [
    { href: '#products', label: t.navProjects },
    ...(NEXT_UP_IDS.length ? [{ href: '#roadmap', label: t.navRoadmap }] : []),
    { href: HUB_REPO_URL, label: t.navGitHub, external: true },
  ];

  return (
    <PageShell area="plaza" brand="Penko Software" brandHref="#" links={links}>
      <Hero />
      <ProductGrid />
      <WhatsNew />
      {NEXT_UP_IDS.length > 0 && <Roadmap />}
      <PrivacySection />
    </PageShell>
  );
}
