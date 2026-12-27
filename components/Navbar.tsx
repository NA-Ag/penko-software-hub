import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Moon, Sun, Languages, LayoutGrid, ShoppingBag, HandHeart, ArrowUpRight } from 'lucide-react';
import { useApp } from '../AppContext';
import { Language, languageNames } from '../i18n';
import { usePenkoPose } from '../hooks/usePenkoPose';
import { PenkoIcon } from './PenkoIcon';
import { localizedPagePath, sitePath } from '../lib/sitePaths';
import ReadingMenu from './ReadingMenu';

const LANGUAGES = Object.entries(languageNames) as [Language, string][];

const navLinkClass = 'text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-red-500 dark:hover:text-amber-400 transition-colors';
const mobileLinkClass = 'block px-3 py-2 text-base font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg';

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export type SiteArea = 'plaza' | 'paid' | 'volunteer';

interface NavbarProps {
  // Active site destination
  area: SiteArea;
  brand: React.ReactNode;
  brandHref: string;
  links: NavLink[];
}

const linkProps = (link: NavLink) => (link.external ? { target: '_blank', rel: 'noreferrer' } : {});

const destinations = {plaza: LayoutGrid, paid: ShoppingBag, volunteer: HandHeart};
const SectionSwitch: React.FC<{ area: SiteArea; className?: string; onNavigate?: () => void }> = ({ area, className = '', onNavigate }) => {
  const { t } = useApp();
  const sections: { id: SiteArea; href: string; label: string }[] = [
    { id: 'plaza', href: sitePath(''), label: 'Penko Plaza' },
    { id: 'paid', href: sitePath('products/'), label: t.navPaidApps },
    { id: 'volunteer', href: sitePath('volunteer/'), label: t.navVolunteer },
  ];
  return (
    <nav aria-label={t.navSections} className={`hub-destinations ${className}`}>
      {sections.map(section => {
        const Icon = destinations[section.id];
        return (
          <a
            key={section.id}
            href={section.href}
            onClick={onNavigate}
            aria-current={section.id === area ? 'page' : undefined}
            className="destination-link"
          >
            <Icon size={17} aria-hidden="true" className="shrink-0"/>
            {section.label}
          </a>
        );
      })}
    </nav>
  );
};

const Navbar: React.FC<NavbarProps> = ({ area, brand, brandHref, links }) => {
  const [isOpen, setIsOpen] = useState(false);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, isDarkMode, toggleDarkMode, t } = useApp();
  const { pose, handlers } = usePenkoPose();

  useEffect(() => {
    if (!isOpen) return;
    const close = (e: KeyboardEvent) => {
      if(e.key==='Escape'){setIsOpen(false);mobileTrigger.current?.focus();}
    };
    document.addEventListener('keydown',close);
    return ()=>document.removeEventListener('keydown',close);
  },[isOpen]);

  // Close the language menu on outside click or Escape
  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!langMenuRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [langOpen]);

  const themeIcon = isDarkMode ? <Sun size={18} /> : <Moon size={18} />;

  return (
    <header className="site-header sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 transition-colors">
      <div className="site-masthead max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex min-h-16 items-center justify-between gap-2">
          <a href={brandHref} className="flex items-center gap-2 min-w-0 group" {...handlers}>
            <div className="w-10 h-10 shrink-0 flex items-center justify-center p-0.5 transition-all duration-300 group-hover:scale-105">
              <PenkoIcon type="default" size={40} pose={pose} />
            </div>
            <span className="flex flex-col leading-tight">
              <span className="font-bold text-base sm:text-xl tracking-tight text-slate-900 dark:text-white">{brand}</span>
            </span>
          </a>

          <SectionSwitch area={area} className="hidden lg:flex mx-3 self-stretch" />

          <div className="hidden lg:flex items-center gap-2 border-l border-slate-200 dark:border-slate-700 pl-4">
            {/* Language Selector */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setLangOpen(open => !open)}
                aria-expanded={langOpen}
                aria-label={t.navLanguage}
                className={`flex items-center gap-1 ${navLinkClass}`}
              >
                <Languages size={16} />
                <span className="uppercase">{language}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 max-h-[70vh] overflow-y-auto">
                  {LANGUAGES.map(([code, name]) => (
                    <a
                      key={code}
                      href={localizedPagePath(code)}
                      hrefLang={code}
                      lang={code}
                      aria-current={language === code ? 'true' : undefined}
                      onClick={e => {
                        e.preventDefault();
                        setLanguage(code);
                        setLangOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                        language === code ? 'text-red-500 dark:text-amber-400 font-semibold' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <ReadingMenu />
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={t.themeToggle}
            >
              {themeIcon}
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <ReadingMenu />
            <button onClick={toggleDarkMode} className="p-2 text-slate-600 dark:text-slate-300" aria-label={t.themeToggle}>
              {themeIcon}
            </button>
            <button
              ref={mobileTrigger}
              onClick={() => setIsOpen(open => !open)}
              className="p-2 -mr-2 text-slate-600 dark:text-slate-300"
              aria-label={t.navMenu}
              aria-expanded={isOpen}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {!!links.length && <div className="hidden lg:block border-t border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap gap-x-7">
          {links.map(link=><a key={link.href} href={link.href} {...linkProps(link)}
            className={`inline-flex items-center gap-1 py-2 ${navLinkClass} ${link.external?'ml-auto':''}`}>
            {link.label}{link.external&&<ArrowUpRight size={14} aria-hidden="true"/>}
          </a>)}
        </div>
      </div>}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <div className="px-4 pt-3 pb-6 space-y-2">
            <SectionSwitch area={area} className="flex flex-col mb-3 border-b border-slate-200 dark:border-slate-700 pb-3" onNavigate={() => setIsOpen(false)} />
            {links.map(link => (
              <a key={link.href} onClick={() => setIsOpen(false)} href={link.href} {...linkProps(link)} className={mobileLinkClass}>{link.label}</a>
            ))}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
              <p className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">{t.navLanguage}</p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map(([code, name]) => (
                  <a
                    key={code}
                    href={localizedPagePath(code)}
                    hrefLang={code}
                    lang={code}
                    aria-current={language === code ? 'true' : undefined}
                    onClick={e => {
                      e.preventDefault();
                      setLanguage(code);
                      setIsOpen(false);
                    }}
                    className={`block px-3 py-2 text-sm rounded-lg ${
                      language === code
                        ? 'bg-red-50 dark:bg-amber-950/20 text-red-500 dark:text-amber-400 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
