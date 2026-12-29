import React, { useState } from 'react';
import { ArrowUpRight, Check, Github } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { ProductCategory, type Product } from '../types';
import { useApp } from '../AppContext';
import { PenkoIcon } from './PenkoIcon';
import { getAppCostume, getDescriptionKey } from './productMeta';
import { CATEGORY_COLORS, CATEGORY_LABEL_KEYS } from './categoryStyles';
import { sitePath } from '../lib/sitePaths';
import { APP_SLUGS } from '../i18n/taglines';
import { usePenkoPose } from '../hooks/usePenkoPose';

const statusLabel = {rc:'statusRC', live:'statusLive', beta:'statusBeta', alpha:'statusAlpha', 'coming-soon':'statusComingSoon'} as const;
const featured = 'penko-writer';
const shipped = PRODUCTS.filter(p => p.status !== 'coming-soon');
const families = Object.values(ProductCategory).map(category => ({
  category,
  apps: shipped.filter(p => p.category === category).sort((a,b) =>
    Number(b.id === featured) - Number(a.id === featured) || Number(!!b.isNew) - Number(!!a.isNew)),
})).filter(group => group.apps.length);

function Family({group, selected, select}: {
  group: typeof families[number]; selected: boolean; select: (p:Product) => void;
}) {
  const {t} = useApp();
  const {pose,handlers} = usePenkoPose();
  const {category,apps} = group;
  const color = CATEGORY_COLORS[category];
  return (
    <button type="button" aria-pressed={selected} aria-controls="app-details"
      {...handlers} onClick={() => {handlers.onClick(); select(apps[0]);}}
      className="family-choice group">
      {selected && <span className={`absolute inset-0 -z-10 ${color.bgLight}`} />}
      <span className={`absolute inset-x-0 top-0 h-1 ${selected ? color.bar : color.barHover}`} />
      <PenkoIcon type={getAppCostume(apps[0].id)} pose={pose} size={48} className="shrink-0"/>
      <span className="min-w-0">
        <span className={`block font-bold ${selected ? color.text : ''}`}>{t[CATEGORY_LABEL_KEYS[category]]}</span>
        <span className="mt-1 block text-xs text-slate-600 dark:text-slate-300">
          {apps.slice(0,3).map(p => p.name.replace(/^Penko /,'')).join(' · ')}
          {apps.length>3 && ' +'+(apps.length-3)}
        </span>
      </span>
    </button>
  );
}

export default function ProductGrid() {
  const {t,tFeature} = useApp();
  const [app,select] = useState(() => shipped.find(p=>p.id===featured) ?? families[0].apps[0]);
  const group = families.find(f=>f.category===app.category)!;
  const color = CATEGORY_COLORS[app.category];
  return (
    <section id="products" className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 text-slate-900 dark:text-white">
      <div className="flex flex-wrap items-end gap-x-10 gap-y-3 mb-7">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{t.exploreAppsTitle}</h2>
        <p className="max-w-xl text-slate-600 dark:text-slate-400">{t.exploreAppsSubtitle}</p>
        <p className="w-full text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t.platformPlan}</p>
      </div>
      <div className="family-index">
        {families.map(f=><Family key={f.category} group={f} selected={app.category===f.category} select={select}/>)}
      </div>
      <div id="app-details" className="border-b border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f131f]">
        {group.apps.length>1 && <div className="flex flex-wrap gap-x-6 px-4 sm:px-8 border-b border-slate-200 dark:border-slate-800">
          {group.apps.map(p=><button type="button" key={p.id} onClick={()=>select(p)} aria-pressed={app===p}
            className={`py-3 text-sm font-semibold border-b-2 ${app===p?'border-current '+color.text:'border-transparent hover:underline'}`}>{p.name}</button>)}
        </div>}
        <article aria-labelledby="app-title" className="grid lg:grid-cols-[1.6fr_1fr] gap-7 lg:gap-12 p-5 sm:p-8 lg:p-10">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className={`app-portrait ${color.bgLight}`}>
                <PenkoIcon type={getAppCostume(app.id)} size={96} className="w-full h-auto relative"/>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 text-xs font-bold tracking-widest uppercase">
                  {app.status && <span className={color.text}>{t[statusLabel[app.status]]}</span>}
                  {app.version && <span className="font-mono text-slate-500 dark:text-slate-400">{app.version}</span>}
                  {app.isNew && <span>{t.badgeNew}</span>}
                </div>
                <h3 id="app-title" className="text-2xl sm:text-4xl font-bold tracking-tight mt-1 [overflow-wrap:anywhere]">{app.name}</h3>
              </div>
            </div>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300 max-w-prose">{t[getDescriptionKey(app.id)] || app.description}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 items-center">
              {app.liveUrl ? <a className="launch-link" href={app.liveUrl} target="_blank" rel="noreferrer">
                {t.projectButtonLaunch}<ArrowUpRight size={17}/>
              </a> : <span>{t.projectButtonComingSoon}</span>}
              {app.repoUrl && <a href={app.repoUrl} target="_blank" rel="noreferrer" className="inline-flex gap-2 items-center py-3 text-sm font-semibold underline-offset-4 hover:underline">
                <Github size={16}/>{t.projectButtonCode}
              </a>}
              {APP_SLUGS.filter(slug => app.id === (slug === 'jr' ? 'penko-junior' : `penko-${slug}`)).map(slug => (
                <a key={slug} href={sitePath(`apps/${slug}/`)} className="py-3 text-sm font-semibold underline-offset-4 hover:underline">{t.whatsNewVoxCta}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-3 text-slate-600 dark:text-slate-400">{t.productKeyFeatures}</h4>
            <ul>{app.features.map(feature=><li key={feature} className="flex items-center gap-3 text-sm py-2.5 border-t border-slate-200 dark:border-slate-800">
              <Check size={16} className={`shrink-0 ${color.text}`}/>{tFeature(feature)}
            </li>)}</ul>
          </div>
        </article>
      </div>
    </section>
  );
}
