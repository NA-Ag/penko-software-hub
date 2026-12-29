import React from 'react';
import { ArrowUpRight, Check, Github } from 'lucide-react';
import { useApp } from '../AppContext';
import Breadcrumbs from '../components/Breadcrumbs';
import { PenkoIcon } from '../components/PenkoIcon';
import { CATEGORY_COLORS } from '../components/categoryStyles';
import { getAppCostume, getDescriptionKey } from '../components/productMeta';
import { PRODUCTS } from '../constants';
import { APP_SLUGS, AppSlug, TAGLINES } from '../i18n/taglines';
import { siteFile, sitePath } from '../lib/sitePaths';

export const productFor = (slug: AppSlug) => PRODUCTS.find(p => p.id === (slug === 'jr' ? 'penko-junior' : `penko-${slug}`))!;

const AppCards: React.FC<{ except?: AppSlug }> = ({ except }) => {
  const { language } = useApp();
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
      {APP_SLUGS.filter(slug => slug !== except).map(slug => {
        const app = productFor(slug);
        return (
          <li key={slug} className="border-t border-slate-300 dark:border-slate-700">
            <a href={sitePath(`apps/${slug}/`)} className="group flex items-center gap-4 py-4">
              <PenkoIcon type={getAppCostume(app.id)} size={48} className="shrink-0" />
              <span className="min-w-0">
                <span className="block font-bold text-slate-900 dark:text-white group-hover:underline underline-offset-4">{app.name}</span>
                <span className="block text-sm text-slate-600 dark:text-slate-300">{TAGLINES[slug][language]}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};

/** /apps/: every free app on one page */
export const AppsPage: React.FC = () => {
  const { t } = useApp();
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Penko Plaza', href: sitePath('') }, { label: t.navProjects }]} className="mb-8" />
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">{t.exploreAppsTitle}</h1>
      <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10">{t.heroDescription}</p>
      <AppCards />
    </div>
  );
};

/** /apps/calc/ and the like: one app, what it does and where to open it */
export const AppPage: React.FC<{ slug: AppSlug }> = ({ slug }) => {
  const { t, tFeature, language } = useApp();
  const app = productFor(slug);
  const color = CATEGORY_COLORS[app.category];
  const promises = [
    [t.privacyNoDataTitle, t.privacyNoData],
    [t.privacyFreeTitle, t.privacyFree],
    [t.privacyOfflineTitle, t.privacyOffline],
  ];
  return (
    <article className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 text-slate-900 dark:text-white">
      <Breadcrumbs items={[{ label: 'Penko Plaza', href: sitePath('') }, { label: t.navProjects, href: sitePath('apps/') }, { label: app.name }]} className="mb-8" />
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-14 items-center">
        <div>
          <PenkoIcon type={getAppCostume(app.id)} size={80} className="mb-5" />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{app.name}</h1>
          <p className={`mt-2 text-xl font-semibold ${color.text}`}>{TAGLINES[slug][language]}</p>
          <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{t[getDescriptionKey(app.id)]}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 items-center">
            <a className="launch-link" href={app.liveUrl}>{t.projectButtonLaunch}<ArrowUpRight size={17} /></a>
            <a href={app.repoUrl} className="inline-flex gap-2 items-center py-3 text-sm font-semibold underline-offset-4 hover:underline">
              <Github size={16} />{t.projectButtonCode}
            </a>
          </div>
        </div>
        <img src={siteFile(`shots/${slug}.webp`)} alt={`${app.name}: ${TAGLINES[slug][language]}`} width={1000} height={625} className="w-full h-auto rounded-md border border-slate-300 dark:border-slate-700" />
      </div>
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-14 mt-14">
        <section>
          <h2 className="text-xl font-bold mb-4">{t.productKeyFeatures}</h2>
          <ul>
            {app.features.map(feature => (
              <li key={feature} className="flex items-center gap-3 text-sm py-2.5 border-t border-slate-200 dark:border-slate-800">
                <Check size={16} className={`shrink-0 ${color.text}`} />{tFeature(feature)}
              </li>
            ))}
          </ul>
        </section>
        <section className="grid sm:grid-cols-3 gap-6 content-start">
          {promises.map(([title, body]) => (
            <div key={title} className="border-t border-slate-200 dark:border-slate-800 pt-3">
              <h2 className="font-bold mb-2">{title}</h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
          ))}
        </section>
      </div>
      <section className="mt-14">
        <h2 className="text-xl font-bold mb-4">{t.exploreAppsTitle}</h2>
        <AppCards except={slug} />
      </section>
    </article>
  );
};
