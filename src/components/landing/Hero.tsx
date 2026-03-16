'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, QrCode, Star, TrendingUp, Eye, Scan } from 'lucide-react';

function FloatingCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3 flex items-center gap-3 ${className ?? ''}`}
    >
      {children}
    </div>
  );
}

function MockBrowser() {
  const menuItems = [
    { name: 'Caldo Verde', desc: 'Traditional kale soup', price: '€5.50', popular: true, emoji: '🥣' },
    { name: 'Bacalhau à Brás', desc: 'Salted cod with eggs & potatoes', price: '€14.90', popular: false, emoji: '🐟' },
    { name: 'Pastéis de Bacalhau', desc: 'Crispy codfish cakes (3 pcs)', price: '€7.50', popular: true, emoji: '🥘' },
  ];

  return (
    <div className="relative w-full">
      {/* Browser chrome */}
      <div className="bg-gray-800 rounded-t-2xl px-4 py-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 mx-4 bg-gray-700 rounded-md px-3 py-1 text-gray-300 text-xs font-mono truncate">
          menufy.app/bistro-lisboa
        </div>
      </div>

      {/* Browser body */}
      <div className="bg-white rounded-b-2xl overflow-hidden shadow-2xl border border-gray-200 border-t-0">
        {/* Menu header */}
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-lg font-bold shadow-inner">
              B
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Bistro Lisboa</h3>
              <p className="text-brand-100 text-xs mt-0.5">Traditional Portuguese Cuisine</p>
            </div>
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 px-4 py-3 border-b border-gray-100 overflow-x-auto scrollbar-none">
          {['Starters', 'Mains', 'Desserts', 'Drinks'].map((cat, i) => (
            <span
              key={cat}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-default ${
                i === 0
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Menu items */}
        <div className="p-4 space-y-2">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-default"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-gray-900 truncate">{item.name}</p>
                  {item.popular && (
                    <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 bg-brand-100 text-brand-700 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate">{item.desc}</p>
                <p className="text-sm font-bold text-gray-800 mt-1">{item.price}</p>
              </div>
              <div className="shrink-0 w-14 h-14 rounded-xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center text-2xl">
                  {item.emoji}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Powered by footer */}
        <div className="px-4 pb-4 pt-1 border-t border-gray-50">
          <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400 py-1">
            <span>Powered by</span>
            <span className="font-bold text-brand-500">Menufy</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-16">
      {/* Background: subtle grid pattern */}
      <div className="absolute inset-0 bg-hero-pattern" aria-hidden="true" />

      {/* Orange gradient blobs */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-brand-400 rounded-full opacity-10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-brand-300 rounded-full opacity-10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-brand-50 to-transparent rounded-full opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: copy */}
          <div className="text-center lg:text-left space-y-7 animate-slide-up">
            {/* Badge pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 border border-brand-200 rounded-full">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse-slow" aria-hidden="true" />
              <span className="text-sm font-semibold text-brand-700">{t('badge')}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
              {t('title')}
              <br />
              <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-orange-600 bg-clip-text text-transparent">
                {t('titleAccent')}
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
              {t('description')}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href={`/${locale}/register`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 rounded-2xl shadow-glow hover:shadow-glow-lg transition-all duration-200 group"
              >
                {t('cta')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href={`/${locale}#features`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:border-brand-300 hover:text-brand-600 rounded-2xl transition-all duration-200"
              >
                {t('ctaSecondary')}
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-1">
              {/* Avatar stack */}
              <div className="flex -space-x-2.5" aria-hidden="true">
                {(['A', 'M', 'J', 'R', 'C'] as const).map((initial, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm"
                    style={{
                      background: ['#f97316', '#ea580c', '#c2410c', '#fb923c', '#fdba74'][i],
                    }}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-brand-400 text-brand-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">500+ </span>
                  {t('trustedBy')}
                </p>
              </div>
            </div>
          </div>

          {/* Right: visual */}
          <div className="relative flex justify-center lg:justify-end animate-fade-in">
            {/* Floating stat cards */}
            <FloatingCard className="-top-6 -left-2 sm:-left-10 z-10 animate-pulse-slow">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 shrink-0">
                <Eye className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium leading-tight">Menu views today</p>
                <p className="text-lg font-bold text-gray-900 leading-tight">1,247</p>
              </div>
            </FloatingCard>

            <FloatingCard className="-bottom-4 -left-2 sm:-left-10 z-10">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-50 shrink-0">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium leading-tight">This week</p>
                <p className="text-lg font-bold text-gray-900 leading-tight">+28%</p>
              </div>
            </FloatingCard>

            <FloatingCard className="top-1/2 -translate-y-1/2 -right-2 sm:-right-8 z-10">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-brand-50 shrink-0">
                <Scan className="w-4 h-4 text-brand-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium leading-tight">QR scans</p>
                <p className="text-lg font-bold text-gray-900 leading-tight">342</p>
              </div>
            </FloatingCard>

            <FloatingCard className="-bottom-4 right-8 z-10">
              <QrCode className="w-5 h-5 text-gray-700 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-gray-800 leading-tight">Instant QR</p>
                <p className="text-[10px] text-gray-400 leading-tight">Scan to view</p>
              </div>
            </FloatingCard>

            {/* Browser mock wrapper */}
            <div className="w-full max-w-sm lg:max-w-md relative z-0 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-orange-500 rounded-3xl blur-2xl opacity-20 scale-95 pointer-events-none" aria-hidden="true" />
              <MockBrowser />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
