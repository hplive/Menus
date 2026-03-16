'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { UtensilsCrossed, ChevronDown } from 'lucide-react';
import { locales, localeNames, localeFlags, type Locale } from '@/i18n';
import { cn } from '@/lib/utils';

export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const switchLocale = (newLocale: Locale) => {
    setLangOpen(false);
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  const productLinks = [
    { label: t('features'), href: `/${locale}#features` },
    { label: t('pricing'), href: `/${locale}#pricing` },
    { label: t('changelog'), href: `/${locale}/changelog` },
  ];

  const companyLinks = [
    { label: t('about'), href: `/${locale}/about` },
    { label: t('blog'), href: `/${locale}/blog` },
    { label: t('careers'), href: `/${locale}/careers` },
  ];

  const legalLinks = [
    { label: t('privacy'), href: `/${locale}/privacy` },
    { label: t('terms'), href: `/${locale}/terms` },
    { label: t('cookies'), href: `/${locale}/cookies` },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-5">
            {/* Logo */}
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 group"
              aria-label="Menufy home"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow group-hover:shadow-glow-lg transition-shadow duration-300">
                <UtensilsCrossed className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Menu<span className="text-brand-400">fy</span>
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              {t('tagline')}
            </p>

            {/* Language switcher */}
            <div ref={langRef} className="relative inline-block">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-gray-400 hover:text-white bg-gray-800/60 hover:bg-gray-800 border border-gray-700/50 hover:border-gray-600 rounded-lg transition-all duration-150"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Switch language"
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {localeFlags[locale]}
                </span>
                <span>{localeNames[locale]}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 text-gray-500 transition-transform duration-200',
                    langOpen && 'rotate-180'
                  )}
                />
              </button>

              {langOpen && (
                <div
                  className="absolute bottom-full left-0 mb-2 w-52 bg-gray-900 rounded-xl shadow-2xl border border-gray-700/60 py-1.5 z-50 animate-fade-in"
                  role="listbox"
                  aria-label="Select language"
                >
                  {locales.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => switchLocale(loc)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                        loc === locale
                          ? 'text-brand-400 font-semibold bg-brand-950/30'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      )}
                      role="option"
                      aria-selected={loc === locale}
                    >
                      <span className="text-base" aria-hidden="true">
                        {localeFlags[loc]}
                      </span>
                      <span>{localeNames[loc]}</span>
                      {loc === locale && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('product')}
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('company')}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('legal')}
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {currentYear} Menufy. {t('rights')}
          </p>
          <p className="text-xs text-gray-700 flex items-center gap-1">
            Made with{' '}
            <span className="text-brand-500" aria-label="love">
              ♥
            </span>{' '}
            for restaurants everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
