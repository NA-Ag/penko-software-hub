import React from 'react';
import { ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import { useDocs } from '../i18n/docs';
import { PenkoIcon } from '../components/PenkoIcon';
import { CUENTAS_WEB_URL } from '../constants';

// Volunteer testing: apps anyone can try for free before they're finished, and how to tell us what they found.
// Separate from Penko Plaza (finished free apps) and the paid apps; each test app lists where to open it.
const VolunteerPage: React.FC = () => {
  const { volunteer: v, common } = useDocs();

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
      <header className="text-center max-w-2xl mx-auto mb-12">
        <div className="flex justify-center mb-4">
          <PenkoIcon type="default" size={64} pose="walk" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">{v.title}</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{v.intro}</p>
      </header>

      {/* How it works */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{v.howTitle}</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {v.how.map((step, i) => (
            <li key={step} className="flex gap-3 p-5 rounded-2xl bg-white dark:bg-[#0f1219]/90 border border-slate-200 dark:border-slate-800">
              <span className="w-8 h-8 shrink-0 rounded-full bg-amber-400 text-slate-900 font-extrabold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Testing now */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{v.nowTitle}</h2>
        <article className="grid md:grid-cols-[auto_1fr] gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121a2e] via-[#1c2541] to-[#2a3457] border border-white/10 shadow-xl text-white">
          <div className="w-20 h-20 rounded-2xl bg-[#f2c94c] flex items-center justify-center shadow-lg">
            <PenkoIcon type="default" size={60} pose="idle" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-2xl font-extrabold tracking-tight">Penko Cuentas Claras</h3>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                {v.freeBadge}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed">{v.cuentasDesc}</p>
            <a
              href={CUENTAS_WEB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 px-5 py-3 rounded-xl bg-[#f2c94c] text-[#1b2440] text-sm font-bold shadow-lg hover:brightness-110 transition"
            >
              {v.cuentasOpen}
              <ExternalLink size={16} />
            </a>
            <p className="text-sm text-slate-300">{v.cuentasNote}</p>
          </div>
        </article>
      </section>

      <div className="grid gap-6 md:grid-cols-2 mb-12">
        <section className="p-6 rounded-2xl bg-white dark:bg-[#0f1219]/90 border border-slate-200 dark:border-slate-800">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white mb-3">
            <MessageCircle size={18} className="text-amber-500" />
            {v.feedbackTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{v.feedbackBody}</p>
        </section>
        <section className="p-6 rounded-2xl bg-white dark:bg-[#0f1219]/90 border border-slate-200 dark:border-slate-800">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white mb-3">
            <ShieldCheck size={18} className="text-emerald-500" />
            {v.privacyTitle}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{v.privacyBody}</p>
        </section>
      </div>

      {/* More to come */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 rounded-2xl bg-white dark:bg-[#0f1219]/90 border border-dashed border-slate-300 dark:border-slate-700">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
          <PenkoIcon type="default" size={44} pose="walk" />
        </div>
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{common.comingSoon}</span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{v.moreTitle}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{v.moreBody}</p>
        </div>
      </div>
    </div>
  );
};

export default VolunteerPage;
