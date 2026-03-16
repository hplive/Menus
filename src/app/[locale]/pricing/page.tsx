'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Check, X, ChevronDown, Zap, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';

const freeFeatures = [
  { key: 'f1', included: true },
  { key: 'f2', included: true },
  { key: 'f3', included: true },
  { key: 'f4', included: false },
  { key: 'f5', included: false },
  { key: 'f6', included: false },
  { key: 'f7', included: false },
];

const proFeatures = [
  { key: 'p1', included: true },
  { key: 'p2', included: true },
  { key: 'p3', included: true },
  { key: 'p4', included: true },
  { key: 'p5', included: true },
  { key: 'p6', included: true },
  { key: 'p7', included: true },
];

const faqs = ['faq1', 'faq2', 'faq3', 'faq4', 'faq5'];

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors duration-150"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-gray-900">{question}</span>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300 ease-in-out',
          isOpen ? 'max-h-96' : 'max-h-0'
        )}
      >
        <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-white">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const t = useTranslations('pricing');
  const params = useParams();
  const locale = params.locale as string;

  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const proMonthlyPrice = 29;
  const proYearlyPrice = 23;
  const displayedProPrice = yearly ? proYearlyPrice : proMonthlyPrice;

  const toggleFaq = (key: string) => setOpenFaq((prev) => (prev === key ? null : key));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5">
              <Zap className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-xs font-semibold text-orange-700">{t('badge')}</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 tracking-tight leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
              {t('hero.subtitle')}
            </p>
          </div>
        </section>

        {/* Billing toggle */}
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <span
              className={cn(
                'text-sm font-medium transition-colors',
                !yearly ? 'text-gray-900' : 'text-gray-400'
              )}
            >
              {t('toggle.monthly')}
            </span>

            <button
              onClick={() => setYearly((v) => !v)}
              className={cn(
                'relative inline-flex h-7 w-13 items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2',
                yearly ? 'bg-orange-500' : 'bg-gray-300'
              )}
              role="switch"
              aria-checked={yearly}
              aria-label={t('toggle.ariaLabel')}
              style={{ width: '52px' }}
            >
              <span
                className={cn(
                  'inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform duration-300',
                  yearly ? 'translate-x-7' : 'translate-x-1'
                )}
              />
            </button>

            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'text-sm font-medium transition-colors',
                  yearly ? 'text-gray-900' : 'text-gray-400'
                )}
              >
                {t('toggle.yearly')}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                {t('toggle.savingsBadge')}
              </span>
            </div>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

            {/* Free card */}
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gray-100">
                    <UtensilsCrossed className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-lg font-bold text-gray-900">{t('free.name')}</span>
                </div>
                <p className="text-sm text-gray-500">{t('free.description')}</p>
              </div>

              <div className="flex items-end gap-1.5 mb-8">
                <span className="text-5xl font-bold text-gray-900">€0</span>
                <span className="text-gray-400 mb-2 text-sm">/ {t('perMonth')}</span>
              </div>

              <Link
                href={`/${locale}/auth/register`}
                className="block w-full text-center px-6 py-3 rounded-xl text-sm font-semibold text-gray-700 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
              >
                {t('free.cta')}
              </Link>

              <ul className="mt-8 space-y-3.5">
                {freeFeatures.map(({ key, included }) => (
                  <li key={key} className="flex items-start gap-3">
                    <div
                      className={cn(
                        'flex items-center justify-center w-5 h-5 rounded-full shrink-0 mt-0.5',
                        included ? 'bg-emerald-100' : 'bg-gray-100'
                      )}
                    >
                      {included ? (
                        <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                      ) : (
                        <X className="w-3 h-3 text-gray-400" strokeWidth={3} />
                      )}
                    </div>
                    <span
                      className={cn(
                        'text-sm',
                        included ? 'text-gray-700' : 'text-gray-400'
                      )}
                    >
                      {t(`free.features.${key}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro card */}
            <div
              className="relative rounded-3xl p-0.5 shadow-xl shadow-orange-100 transform md:scale-[1.03] transition-transform duration-300"
              style={{
                background: 'linear-gradient(135deg, #f97316, #fb923c, #fbbf24)',
              }}
            >
              {/* Most popular badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200">
                  <Zap className="w-3 h-3" />
                  {t('pro.badge')}
                </span>
              </div>

              <div className="bg-white rounded-[calc(1.5rem-2px)] p-8">
                <div className="space-y-2 mb-8">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100">
                      <Zap className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-lg font-bold text-gray-900">{t('pro.name')}</span>
                  </div>
                  <p className="text-sm text-gray-500">{t('pro.description')}</p>
                </div>

                <div className="flex items-end gap-1.5 mb-2">
                  <span className="text-5xl font-bold text-gray-900">€{displayedProPrice}</span>
                  <span className="text-gray-400 mb-2 text-sm">/ {t('perMonth')}</span>
                </div>
                {yearly && (
                  <p className="text-xs text-emerald-600 font-medium mb-6">
                    {t('pro.yearlyNote')}
                  </p>
                )}
                {!yearly && <div className="mb-6" />}

                <Link
                  href={`/${locale}/auth/register`}
                  className="block w-full text-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-100 hover:shadow-orange-200 transition-all duration-200 active:scale-[0.98]"
                >
                  {t('pro.cta')}
                </Link>

                <ul className="mt-8 space-y-3.5">
                  {proFeatures.map(({ key }) => (
                    <li key={key} className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-5 h-5 rounded-full bg-orange-100 shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-orange-600" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-gray-700">{t(`pro.features.${key}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-32 px-4 sm:px-6 lg:px-8 bg-gray-50 pt-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 space-y-3">
              <h2 className="text-3xl font-bold text-gray-900">{t('faq.title')}</h2>
              <p className="text-gray-500">{t('faq.subtitle')}</p>
            </div>

            <div className="space-y-3">
              {faqs.map((key) => (
                <AccordionItem
                  key={key}
                  question={t(`faq.${key}.question`)}
                  answer={t(`faq.${key}.answer`)}
                  isOpen={openFaq === key}
                  onToggle={() => toggleFaq(key)}
                />
              ))}
            </div>

            <div className="mt-12 text-center space-y-3">
              <p className="text-gray-500 text-sm">{t('faq.stillQuestions')}</p>
              <Link
                href={`mailto:hello@menufy.app`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-orange-600 border-2 border-orange-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200"
              >
                {t('faq.contactUs')}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
