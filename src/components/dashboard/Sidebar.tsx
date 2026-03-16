'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  Zap,
  Crown,
  ChefHat,
} from 'lucide-react';
import { mockUser } from '@/lib/mock-data';
import { clsx } from 'clsx';

interface SidebarProps {
  locale: string;
  onClose?: () => void;
}

const navItems = [
  { key: 'overview', href: '/dashboard', icon: LayoutDashboard, exact: true },
  { key: 'menus', href: '/dashboard/menus', icon: BookOpen, exact: false },
  { key: 'analytics', href: '/dashboard/analytics', icon: BarChart2, exact: false },
  { key: 'settings', href: '/dashboard/settings', icon: Settings, exact: false },
] as const;

export default function Sidebar({ locale, onClose }: SidebarProps) {
  const t = useTranslations('dashboard');
  const pathname = usePathname();
  const user = mockUser;

  const isActive = (href: string, exact: boolean) => {
    const fullHref = `/${locale}${href}`;
    if (exact) return pathname === fullHref;
    return pathname.startsWith(fullHref);
  };

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="flex h-full w-64 flex-col bg-white border-r border-gray-100">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 px-6 border-b border-gray-100">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 shadow-sm">
          <ChefHat className="h-4 w-4 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-gray-900">
          Menu<span className="text-orange-500">fy</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {navItems.map(({ key, href, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={key}
              href={`/${locale}${href}`}
              onClick={onClose}
              className={clsx(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon
                className={clsx(
                  'h-4.5 w-4.5 shrink-0',
                  active ? 'text-orange-500' : 'text-gray-400 group-hover:text-gray-600'
                )}
                size={18}
              />
              {t(key as 'overview' | 'menus' | 'analytics' | 'settings')}
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-orange-500" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade Banner (free plan only) */}
      {user.plan === 'free' && (
        <div className="mx-3 mb-3 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 p-4 shadow-md shadow-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-4 w-4 text-orange-100" />
            <span className="text-sm font-semibold text-white">Upgrade to Pro</span>
          </div>
          <p className="text-xs text-orange-100 leading-relaxed mb-3">
            Unlock unlimited menus, analytics & custom QR codes.
          </p>
          <Link
            href={`/${locale}/pricing`}
            onClick={onClose}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-50 transition-colors"
          >
            <Crown className="h-3.5 w-3.5" />
            {t('upgrade')}
          </Link>
        </div>
      )}

      {/* User info */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-semibold text-white shadow-sm">
                {initials}
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.restaurantName}</p>
          </div>
          <span
            className={clsx(
              'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
              user.plan === 'pro'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                : 'bg-gray-100 text-gray-500'
            )}
          >
            {user.plan}
          </span>
        </div>
      </div>
    </aside>
  );
}
