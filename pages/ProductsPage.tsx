import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { useApp } from '../AppContext';
import { useDocs } from '../i18n/docs';
import { sitePath } from '../lib/sitePaths';
import { PenkoIcon } from '../components/PenkoIcon';
import voxCapsuleUrl from '../assets/vox_capsule.svg';

// The paid apps hub: every closed-source product the studio sells, available or planned
const ProductsPage: React.FC = () => {
  const { t } = useApp();
  const { products, common } = useDocs();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">{products.title}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{products.intro}</p>
      </header>

      {/* Available now */}
      <a
        href={sitePath('vox/')}
        className="vox-night group grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-12 p-5 sm:p-9 items-center"
      >
        <img src={voxCapsuleUrl} alt="" width={1232} height={706} className="w-full h-auto rounded-md ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-[1.02]" />
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 pl-2 border-l-2 border-amber-400 text-amber-300 text-xs font-bold uppercase tracking-wider">
              {t.earlyAccessBadge}
            </span>
            <span className="inline-flex items-center px-2 text-slate-300 text-xs font-medium">{t.voxFullRelease}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{t.voxJapaneseTitle}</h2>
          <p className="text-slate-300 leading-relaxed">{products.voxJapaneseDesc}</p>
          <span className="inline-flex w-fit items-center gap-2 px-5 py-3 rounded-md bg-amber-400 text-slate-950 text-sm font-bold  group-hover:brightness-110 transition">
            {common.learnMore}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </a>


      {/* Coming soon: deliberately vague until a product is ready to announce */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 py-6 border-b border-slate-300 dark:border-slate-700">
        <div className="w-14 h-14 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
          <PenkoIcon type="default" size={44} pose="walk" />
        </div>
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{common.comingSoon}</span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{products.teaserTitle}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{products.teaserBody}</p>
        </div>
      </div>

      {/* Why paid apps */}
      <section className="mt-10 max-w-3xl">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white mb-4">
          <Heart size={18} className="text-rose-500 fill-current" />
          {products.whyTitle}
        </h2>
        {products.whyBody.map(paragraph => (
          <p key={paragraph} className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{paragraph}</p>
        ))}
        <a href={sitePath('')} className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-red-600 dark:text-amber-400 hover:underline underline-offset-4">
          Penko Plaza
          <ArrowRight size={14} />
        </a>
      </section>
    </div>
  );
};

export default ProductsPage;
