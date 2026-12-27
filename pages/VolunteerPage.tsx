import React from 'react';
import { ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import { useDocs } from '../i18n/docs';
import { PenkoIcon } from '../components/PenkoIcon';
import { CUENTAS_WEB_URL } from '../constants';

const VolunteerPage: React.FC = () => {
  const { volunteer: v } = useDocs();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 text-slate-900 dark:text-white">
      <header className="max-w-3xl mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">{v.title}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{v.intro}</p>
      </header>

      <article className="grid md:grid-cols-[3fr_2fr] overflow-hidden rounded-lg bg-[#121a2e] text-white">
        <div className="p-6 sm:p-9 lg:p-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
            <span className="pl-2 border-l-2 border-amber-400 text-amber-300 text-xs font-bold uppercase tracking-wider">{v.nowTitle}</span>
            <span className="text-sm text-slate-300">{v.freeBadge}</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Penko Cuentas Claras</h2>
          <p className="mt-4 text-slate-200 leading-relaxed">{v.cuentasDesc}</p>
          <a href={CUENTAS_WEB_URL} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-3 mt-6 px-5 py-3 rounded-md bg-amber-400 text-slate-950 text-sm font-bold hover:bg-amber-300 focus-visible:outline-offset-4">
            {v.cuentasOpen}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
          <p className="mt-3 text-sm text-slate-300">{v.cuentasNote}</p>
        </div>
        <div aria-hidden="true" className="hidden md:flex items-center justify-center gap-4 bg-amber-300 text-slate-900"
          style={{ backgroundImage: 'linear-gradient(#17255412 1px, transparent 1px), linear-gradient(90deg, #17255412 1px, transparent 1px)', backgroundSize: '28px 28px' }}>
          <PenkoIcon type="default" size={136} pose="jump_right" />
          <div className="rotate-6 font-mono font-bold text-right text-4xl lg:text-5xl leading-tight">
            27<br />+ 15
            <div className="border-t-4 border-current mt-1 pt-1">42</div>
          </div>
        </div>
      </article>

      <div className="grid lg:grid-cols-[3fr_2fr] gap-10 mt-10 lg:mt-14">
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-3">{v.howTitle}</h2>
          <ol className="divide-y divide-slate-200 dark:divide-slate-800">
            {v.how.map((step, i) => (
              <li key={step} className="flex gap-5 py-4 leading-relaxed text-slate-700 dark:text-slate-300">
                <span className="font-mono font-bold text-amber-800 dark:text-amber-300" aria-hidden="true">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <aside className="lg:border-l lg:pl-10 border-slate-200 dark:border-slate-800 space-y-7">
          <section>
            <h2 className="flex items-center gap-3 text-xl font-bold mb-3">
              <MessageCircle size={20} className="shrink-0" aria-hidden="true" />{v.feedbackTitle}
            </h2>
            <p className="font-medium text-sm mb-2" lang="es">Ajustes → Escríbenos</p>
            <p className="font-medium text-sm mb-3" lang="en">Settings → Write to us</p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{v.feedbackBody}</p>
          </section>
          <section className="pt-5 border-t border-slate-200 dark:border-slate-800">
            <h2 className="flex items-center gap-3 font-bold mb-2">
              <ShieldCheck size={19} className="shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />{v.privacyTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{v.privacyBody}</p>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default VolunteerPage;
