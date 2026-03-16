'use client';

import { useTranslations } from 'next-intl';
import { QrCode, Globe, Zap, BarChart2, Smartphone, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';

type FeatureKey = 'qr' | 'multilang' | 'realtime' | 'analytics' | 'mobile' | 'brand';

interface Feature {
  key: FeatureKey;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const features: Feature[] = [
  {
    key: 'qr',
    icon: QrCode,
    color: 'text-brand-600',
    bg: 'bg-brand-50',
  },
  {
    key: 'multilang',
    icon: Globe,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    key: 'realtime',
    icon: Zap,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  {
    key: 'analytics',
    icon: BarChart2,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    key: 'mobile',
    icon: Smartphone,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    key: 'brand',
    icon: Palette,
    color: 'text-pink-600',
    bg: 'bg-pink-50',
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const t = useTranslations('features');
  const Icon = feature.icon;

  return (
    <div
      className={cn(
        'group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm',
        'hover:shadow-md hover:-translate-y-1 hover:border-brand-200',
        'transition-all duration-300 ease-out',
        'animate-fade-in'
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Hover orange accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-400 to-brand-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon */}
      <div
        className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
          feature.bg,
          'group-hover:scale-110 transition-transform duration-300'
        )}
      >
        <Icon className={cn('w-6 h-6', feature.color)} strokeWidth={1.75} />
      </div>

      {/* Content */}
      <h3 className="text-base font-semibold text-gray-900 mb-2 group-hover:text-brand-700 transition-colors duration-200">
        {t(`${feature.key}.title`)}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        {t(`${feature.key}.desc`)}
      </p>
    </div>
  );
}

export function Features() {
  const t = useTranslations('features');

  return (
    <section id="features" className="py-24 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full">
            <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">
              Features
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.key} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom CTA hint */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-400">
            And much more — all included in every plan.
          </p>
        </div>
      </div>
    </section>
  );
}
