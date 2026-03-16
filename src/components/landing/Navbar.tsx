'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, ChevronDown, UtensilsCrossed } from 'lucide-react';
import { locales, localeNames, localeFlags, type Locale } from '@/i18n';
import { cn } from '@/lib/utils';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const switchLocale = (newLocale: Locale) => {
    setLangOpen(false);
    setMobileOpen(false);
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  const navLinks = [
    { href: `/${locale}#features`, label: t('features') },
    { href: `/${locale}#pricing`, label: t('pricing') },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 group"
            aria-label="Menufy home"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-glow group-hover:shadow-glow-lg transition-shadow duration-300">
              <UtensilsCrossed className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Menu<span className="text-brand-500">fy</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right section */}
          <div className="hidden md:flex items-center gap-3">

            {/* Language switcher */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Switch language"
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {localeFlags[locale]}
                </span>
                <span className="hidden lg:inline">{localeNames[locale]}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 text-gray-400 transition-transform duration-200',
                    langOpen && 'rotate-180'
                  )}
                />
              </button>

              {langOpen && (
                <div
                  className="absolute right-0 mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50 animate-fade-in"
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
                          ? 'text-brand-600 font-semibold bg-brand-50'
                          : 'text-gray-700 hover:bg-gray-50'
                      )}
                      role="option"
                      aria-selected={loc === locale}
                    >
                      <span className="text-base" aria-hidden="true">
                        {localeFlags[loc]}
                      </span>
                      <span>{localeNames[loc]}</span>
                      {loc === locale && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth buttons */}
            <Link
              href={`/${locale}/login`}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors duration-150"
            >
              {t('login')}
            </Link>
            <Link
              href={`/${locale}/register`}
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 rounded-xl shadow-sm hover:shadow-glow transition-all duration-200"
            >
              {t('signup')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-slide-up">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile language switcher */}
            <div className="pt-3 border-t border-gray-100">
              <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Language
              </p>
              <div className="grid grid-cols-2 gap-1">
                {locales.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => switchLocale(loc)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl transition-colors',
                      loc === locale
                        ? 'bg-brand-50 text-brand-700 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    )}
                  >
                    <span className="text-base" aria-hidden="true">
                      {localeFlags[loc]}
                    </span>
                    <span className="truncate">{localeNames[loc]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile auth buttons */}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <Link
                href={`/${locale}/login`}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-center text-base font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {t('login')}
              </Link>
              <Link
                href={`/${locale}/register`}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-center text-base font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 rounded-xl shadow-sm hover:shadow-glow transition-all"
              >
                {t('signup')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
