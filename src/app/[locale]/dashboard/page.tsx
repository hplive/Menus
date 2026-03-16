'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Eye,
  BookOpen,
  UtensilsCrossed,
  QrCode,
  TrendingUp,
  TrendingDown,
  Plus,
  ExternalLink,
  Download,
  X,
  Zap,
  Activity,
  ScanLine,
} from 'lucide-react';
import { mockUser, mockStats, mockRecentActivity, mockDailyStats } from '@/lib/mock-data';
import { clsx } from 'clsx';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  change?: number;
  iconColor: string;
  iconBg: string;
}

function StatCard({ label, value, icon: Icon, change, iconColor, iconBg }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 tracking-tight">{value}</p>
          {change !== undefined && (
            <div
              className={clsx(
                'mt-2 flex items-center gap-1 text-xs font-medium',
                isPositive ? 'text-emerald-600' : 'text-red-500'
              )}
            >
              {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>
                {isPositive ? '+' : ''}
                {change}% vs semana passada
              </span>
            </div>
          )}
        </div>
        <div className={clsx('flex h-11 w-11 items-center justify-center rounded-xl', iconBg)}>
          <Icon className={iconColor} size={20} />
        </div>
      </div>
    </div>
  );
}

function MiniBarChart() {
  const max = Math.max(...mockDailyStats.map((d) => d.views));
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Visualizações (últimos 7 dias)</h3>
          <p className="text-xs text-gray-500 mt-0.5">Tráfego diário do menu</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
          <span className="text-xs text-gray-500">Vistas</span>
        </div>
      </div>
      <div className="flex items-end gap-2 h-28">
        {mockDailyStats.map((d, i) => {
          const height = Math.round((d.views / max) * 100);
          const isToday = i === mockDailyStats.length - 1;
          return (
            <div key={d.date} className="group flex-1 flex flex-col items-center gap-1.5">
              <div className="relative w-full flex items-end" style={{ height: '88px' }}>
                <div
                  className={clsx(
                    'w-full rounded-t-md transition-all duration-300 group-hover:opacity-80',
                    isToday
                      ? 'bg-gradient-to-t from-orange-600 to-orange-400'
                      : 'bg-gradient-to-t from-orange-200 to-orange-100'
                  )}
                  style={{ height: `${height}%` }}
                />
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:flex items-center rounded bg-gray-900 px-2 py-1">
                  <span className="text-[10px] text-white whitespace-nowrap">{d.views}</span>
                </div>
              </div>
              <span className="text-[10px] text-gray-400 font-medium">
                {d.date.replace('Mar ', '')}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DashboardPage({ params }: { params: { locale: string } }) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const user = mockUser;
  const stats = mockStats;
  const activity = mockRecentActivity;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  const statCards: StatCardProps[] = [
    {
      label: 'Total de visualizações',
      value: stats.totalViews.toLocaleString('pt-PT'),
      icon: Eye,
      change: stats.viewsChange,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
    },
    {
      label: 'Menus ativos',
      value: stats.activeMenus,
      icon: BookOpen,
      iconColor: 'text-violet-600',
      iconBg: 'bg-violet-50',
    },
    {
      label: 'Itens no menu',
      value: stats.totalItems,
      icon: UtensilsCrossed,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-50',
    },
    {
      label: 'Scans hoje',
      value: stats.scansToday,
      icon: QrCode,
      change: stats.scansChange,
      iconColor: 'text-orange-600',
      iconBg: 'bg-orange-50',
    },
  ];

  const activityIcons: Record<string, React.ElementType> = {
    view: Eye,
    scan: ScanLine,
  };

  const activityColors: Record<string, string> = {
    view: 'bg-blue-100 text-blue-600',
    scan: 'bg-orange-100 text-orange-600',
  };

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {greeting}, {user.name.split(' ')[0]}!
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Aqui está um resumo do seu menu hoje.
          </p>
        </div>
        <Link
          href={`/${params.locale}/dashboard/menus`}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 hover:bg-orange-600 transition-colors"
        >
          <Plus size={16} />
          Novo menu
        </Link>
      </div>

      {/* Free plan upgrade banner */}
      {user.plan === 'free' && !bannerDismissed && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 p-5 shadow-md shadow-orange-200">
          {/* Background decoration */}
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -right-4 top-8 h-24 w-24 rounded-full bg-white/10" />

          <button
            onClick={() => setBannerDismissed(true)}
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
          >
            <X size={14} />
          </button>

          <div className="relative flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <Zap className="text-white" size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white">Está no plano gratuito</p>
              <p className="text-sm text-orange-100 mt-0.5">
                Faça upgrade para Pro para desbloquear menus ilimitados, analytics e QR codes personalizados.
              </p>
            </div>
            <Link
              href={`/${params.locale}/pricing`}
              className="shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-50 transition-colors shadow-sm"
            >
              Upgrade agora →
            </Link>
          </div>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Ações rápidas</h3>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/${params.locale}/dashboard/menus`}
            className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-all"
          >
            <Plus size={16} className="text-orange-500" />
            Criar menu
          </Link>
          <a
            href="/m/cafe-bonito"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all"
          >
            <ExternalLink size={16} className="text-blue-500" />
            Ver menu público
          </a>
          <button className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50 transition-all">
            <Download size={16} className="text-violet-500" />
            Descarregar QR code
          </button>
        </div>
      </div>

      {/* Bottom row: chart + activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Mini bar chart */}
        <div className="lg:col-span-2">
          <MiniBarChart />
        </div>

        {/* Recent activity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Atividade recente</h3>
            <Activity size={15} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {activity.map((item) => {
              const Icon = activityIcons[item.type] ?? Eye;
              const colorClass = activityColors[item.type] ?? 'bg-gray-100 text-gray-600';
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div
                    className={clsx(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                      colorClass
                    )}
                  >
                    <Icon size={13} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 leading-snug">{item.message}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <Link
            href={`/${params.locale}/dashboard/analytics`}
            className="mt-4 block text-center text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors"
          >
            Ver toda a atividade →
          </Link>
        </div>
      </div>
    </div>
  );
}
