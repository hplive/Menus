'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  UtensilsCrossed,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Store,
  CheckCircle,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-3 bg-white border border-emerald-200 rounded-2xl shadow-lg px-4 py-3 animate-slide-up">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100">
        <CheckCircle className="w-5 h-5 text-emerald-600" />
      </div>
      <p className="text-sm font-medium text-gray-800">{message}</p>
      <button
        onClick={onClose}
        className="ml-1 p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function PasswordStrengthBar({ password }: { password: string }) {
  const getStrength = (pw: string): { score: number; label: string; color: string } => {
    if (!pw) return { score: 0, label: '', color: '' };
    let score = 0;
    if (pw.length >= 8) score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-400' };
    if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-400' };
    if (score === 3) return { score: 3, label: 'Good', color: 'bg-yellow-400' };
    if (score === 4) return { score: 4, label: 'Strong', color: 'bg-emerald-400' };
    return { score: 5, label: 'Very Strong', color: 'bg-emerald-600' };
  };

  const { score, label, color } = getStrength(password);

  if (!password) return null;

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-all duration-300',
              i <= score ? color : 'bg-gray-200'
            )}
          />
        ))}
      </div>
      <p className={cn('text-xs font-medium', {
        'text-red-500': score === 1,
        'text-amber-500': score === 2,
        'text-yellow-600': score === 3,
        'text-emerald-500': score >= 4,
      })}>
        {label}
      </p>
    </div>
  );
}

const features = [
  { key: 'feature1', icon: '📱' },
  { key: 'feature2', icon: '🌍' },
  { key: 'feature3', icon: '📊' },
  { key: 'feature4', icon: '⚡' },
  { key: 'feature5', icon: '🔒' },
];

export default function RegisterPage() {
  const t = useTranslations('auth.register');
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  const [form, setForm] = useState({
    fullName: '',
    restaurantName: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<typeof form> & { terms?: string }>({});

  const setField = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const errs: typeof errors = {};
    if (!form.fullName.trim()) errs.fullName = t('errors.fullNameRequired');
    if (!form.restaurantName.trim()) errs.restaurantName = t('errors.restaurantRequired');
    if (!form.email) errs.email = t('errors.emailRequired');
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = t('errors.emailInvalid');
    if (!form.password) errs.password = t('errors.passwordRequired');
    else if (form.password.length < 8) errs.password = t('errors.passwordTooShort');
    if (!agreed) errs.terms = t('errors.termsRequired');
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setToast(t('successMessage'));
    setTimeout(() => {
      router.push(`/${locale}/dashboard`);
    }, 1500);
  };

  return (
    <>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="min-h-screen flex">
        {/* Left — branding panel */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12 bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400">
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-10 -left-16 w-96 h-80 rounded-full bg-orange-700/25 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg">
              <UtensilsCrossed className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">Menufy</span>
          </div>

          {/* Center content */}
          <div className="relative z-10 space-y-8">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold text-white leading-tight">
                {t('branding.headline')}
              </h1>
              <p className="text-lg text-orange-100 leading-relaxed max-w-sm">
                {t('branding.tagline')}
              </p>
            </div>

            {/* Feature highlights */}
            <ul className="space-y-4">
              {features.map(({ key, icon }) => (
                <li key={key} className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm shrink-0 mt-0.5">
                    <span className="text-sm leading-none" aria-hidden="true">{icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t(`branding.${key}.title`)}
                    </p>
                    <p className="text-xs text-orange-100 mt-0.5">
                      {t(`branding.${key}.description`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom — free plan callout */}
          <div className="relative z-10">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
                <span className="text-sm font-bold text-white">{t('branding.freePlan')}</span>
              </div>
              <p className="text-xs text-orange-100">{t('branding.freePlanDesc')}</p>
            </div>
          </div>
        </div>

        {/* Right — form panel */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 sm:px-12 bg-gray-50">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow">
              <UtensilsCrossed className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Menu<span className="text-orange-500">fy</span>
            </span>
          </div>

          <div className="w-full max-w-sm space-y-7">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                {t('title')}
              </h2>
              <p className="text-gray-500 text-sm">{t('subtitle')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                type="text"
                label={t('fullNameLabel')}
                placeholder={t('fullNamePlaceholder')}
                value={form.fullName}
                onChange={setField('fullName')}
                error={errors.fullName}
                leftIcon={<User className="w-4 h-4" />}
                autoComplete="name"
                required
              />

              <Input
                type="text"
                label={t('restaurantLabel')}
                placeholder={t('restaurantPlaceholder')}
                value={form.restaurantName}
                onChange={setField('restaurantName')}
                error={errors.restaurantName}
                leftIcon={<Store className="w-4 h-4" />}
                autoComplete="organization"
                required
              />

              <Input
                type="email"
                label={t('emailLabel')}
                placeholder={t('emailPlaceholder')}
                value={form.email}
                onChange={setField('email')}
                error={errors.email}
                leftIcon={<Mail className="w-4 h-4" />}
                autoComplete="email"
                required
              />

              <div className="space-y-1.5">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  label={t('passwordLabel')}
                  placeholder={t('passwordPlaceholder')}
                  value={form.password}
                  onChange={setField('password')}
                  error={errors.password}
                  leftIcon={<Lock className="w-4 h-4" />}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  }
                  autoComplete="new-password"
                  required
                />
                <PasswordStrengthBar password={form.password} />
              </div>

              {/* Terms checkbox */}
              <div className="space-y-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="sr-only"
                      aria-describedby={errors.terms ? 'terms-error' : undefined}
                    />
                    <div
                      className={cn(
                        'w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150',
                        agreed
                          ? 'bg-orange-500 border-orange-500'
                          : errors.terms
                          ? 'border-red-400 bg-red-50/40'
                          : 'border-gray-300 bg-white group-hover:border-orange-400'
                      )}
                      aria-hidden="true"
                    >
                      {agreed && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                    </div>
                  </div>
                  <span className="text-sm text-gray-600 leading-relaxed select-none">
                    {t('termsPrefix')}{' '}
                    <Link
                      href={`/${locale}/terms`}
                      className="font-semibold text-orange-600 hover:text-orange-700 hover:underline"
                      tabIndex={0}
                    >
                      {t('termsLink')}
                    </Link>{' '}
                    {t('andWord')}{' '}
                    <Link
                      href={`/${locale}/privacy`}
                      className="font-semibold text-orange-600 hover:text-orange-700 hover:underline"
                      tabIndex={0}
                    >
                      {t('privacyLink')}
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <p id="terms-error" role="alert" className="text-xs font-medium text-red-600 pl-7">
                    {errors.terms}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                className="w-full mt-1"
              >
                {loading ? t('creatingAccount') : t('submitButton')}
              </Button>
            </form>

            <p className="text-center text-sm text-gray-500">
              {t('hasAccount')}{' '}
              <Link
                href={`/${locale}/auth/login`}
                className="font-semibold text-orange-600 hover:text-orange-700 hover:underline transition-colors"
              >
                {t('loginLink')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
