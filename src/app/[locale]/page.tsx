import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Testimonials } from '@/components/landing/Testimonials';
import { Footer } from '@/components/landing/Footer';
import type { Metadata } from 'next';

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'hero' });
  return {
    title: 'Menufy — Beautiful Digital Menus for Restaurants',
    description: t('description'),
  };
}

async function PricingCTA({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'pricing' });

  const freeFeatures = [
    '1 digital menu',
    'Up to 20 items',
    'QR code generation',
    'Basic customization',
    '6 languages',
    'Mobile-friendly',
  ];

  const proFeatures = [
    'Unlimited menus',
    'Unlimited items',
    'Custom QR with logo',
    'Full branding control',
    'Analytics & insights',
    'Priority support',
    'Custom domain',
    'Remove Menufy branding',
  ];

  return (
    <section id="pricing" className="py-24 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full">
            <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">
              Pricing
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-500">{t('subtitle')}</p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Free plan */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                {t('free.name')}
              </p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold text-gray-900">{t('free.price')}</span>
                <span className="text-gray-500">{t('free.period')}</span>
              </div>
              <p className="text-gray-500 text-sm">{t('free.description')}</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-gray-600" strokeWidth={2.5} />
                  </div>
                  <span className="text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/${locale}/register`}
              className="block text-center px-6 py-3 text-sm font-semibold text-gray-700 border-2 border-gray-200 rounded-xl hover:border-brand-300 hover:text-brand-600 transition-all duration-200"
            >
              {t('free.cta')}
            </Link>
          </div>

          {/* Pro plan */}
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-8 flex flex-col shadow-xl shadow-gray-900/20 hover:shadow-2xl hover:shadow-gray-900/30 transition-shadow duration-300">
            {/* Popular badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center px-4 py-1.5 bg-gradient-to-r from-brand-500 to-brand-600 text-white text-xs font-bold rounded-full shadow-glow">
                {t('pro.badge')}
              </span>
            </div>

            <div className="mb-6 mt-2">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">
                {t('pro.name')}
              </p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold text-white">{t('pro.price')}</span>
                <span className="text-gray-400">{t('pro.period')}</span>
              </div>
              <p className="text-gray-400 text-sm">{t('pro.description')}</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-brand-400" strokeWidth={2.5} />
                  </div>
                  <span className="text-sm text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/${locale}/register`}
              className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-200 group"
            >
              {t('pro.cta')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Bottom reassurance */}
        <p className="text-center text-sm text-gray-400 mt-10">
          No credit card required · Cancel anytime · Free 14-day Pro trial
        </p>
      </div>
    </section>
  );
}

export default async function LandingPage({ params: { locale } }: Props) {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <PricingCTA locale={locale} />
      </main>
      <Footer />
    </>
  );
}
