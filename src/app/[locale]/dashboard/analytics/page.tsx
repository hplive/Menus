'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Zap,
  TrendingUp,
  Eye,
  QrCode,
  BarChart2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { mockUser, mockDailyStats, mockHourlyStats, mockTopItems } from '@/lib/mock-data';
import { clsx } from 'clsx';

type Period = '7d' | '30d' | '90d';

const periodLabels: Record<Period, string> = {
  '7d': '7 dias',
  '30d': '30 dias',
  '90d': '90 dias',
};

function ProGate({ locale }: { locale: string }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="mt-1 text-sm text-gray-500">Compreenda o desempenho do seu menu</p>
      </div>

      {/* Blurred preview cards */}
      <div className="relative">
        {/* Blurred stat cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 blur-sm pointer-events-none select-none" aria-hidden>
          {[
            { label: 'Vistas totais', value: '1.247', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'QR Scans', value: '342', icon: QrCode, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Pico de tráfego', value: '13h00', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Taxa de scan', value: '27.4%', icon: BarChart2, color: 'text-violet-600', bg: 'bg-violet-50' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-gray-100 bg-white p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{s.value}</p>
                </div>
                <div className={clsx('flex h-11 w-11 items-center justify-center rounded-xl', s.bg)}>
                  <s.icon className={s.color} size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Blurred chart */}
        <div className="mt-4 blur-sm pointer-events-none select-none rounded-2xl border border-gray-100 bg-white p-5" aria-hidden>
          <div className="h-48 flex items-end gap-2">
            {[45, 62, 38, 75, 89, 101, 78].map((h, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-orange-300 to-orange-100 rounded-t-md" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* Overlay CTA */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="mx-auto max-w-md w-full rounded-2xl border border-gray-100 bg-white/95 backdrop-blur-sm p-8 text-center shadow-2xl shadow-gray-300/40 mx-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 mx-auto shadow-lg shadow-orange-200">
              <Lock size={28} className="text-white" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-gray-900">Analytics é uma funcionalidade Pro</h3>
            <p className="mt-2.5 text-sm text-gray-500 leading-relaxed">
              Faça upgrade para Pro para ver analytics detalhados sobre vistas do menu, itens populares e comportamento dos seus clientes.
            </p>

            {/* Feature list */}
            <ul className="mt-5 space-y-2 text-left">
              {[
                'Vistas e scans por dia',
                'Distribuição por hora do dia',
                'Itens mais visualizados',
                'Exportar dados em CSV',
              ].map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100">
                    <svg className="h-3 w-3 text-orange-600" fill="currentColor" viewBox="0 0 12 12">
                      <path d="M10.28 3.28L5 8.56 1.72 5.28a1 1 0 0 0-1.44 1.44l4 4a1 1 0 0 0 1.44 0l6-6a1 1 0 0 0-1.44-1.44z" />
                    </svg>
                  </div>
                  {feat}
                </li>
              ))}
            </ul>

            <Link
              href={`/${locale}/pricing`}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-200 hover:opacity-90 transition-opacity"
            >
              <Zap size={16} />
              Upgrade para Pro
            </Link>
            <p className="mt-3 text-xs text-gray-400">14 dias grátis · Cancele quando quiser</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
        <p className="text-xs font-semibold text-gray-700 mb-2">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-gray-500">{p.dataKey === 'views' ? 'Vistas' : 'Scans'}:</span>
            <span className="font-semibold text-gray-900">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const HourlyTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
        <p className="text-xs font-semibold text-gray-700">{label}</p>
        <p className="text-xs text-gray-500 mt-1">
          Vistas: <span className="font-semibold text-gray-900">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

function ProAnalytics({ locale }: { locale: string }) {
  const [period, setPeriod] = useState<Period>('7d');

  const totalViews = mockDailyStats.reduce((s, d) => s + d.views, 0);
  const totalScans = mockDailyStats.reduce((s, d) => s + d.scans, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          <p className="mt-1 text-sm text-gray-500">Compreenda o desempenho do seu menu</p>
        </div>
        {/* Period selector */}
        <div className="flex items-center gap-1 rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
          {(Object.keys(periodLabels) as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={clsx(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                period === p
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              )}
            >
              {periodLabels[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Stat summary cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Vistas totais', value: totalViews.toLocaleString('pt-PT'), icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12.5%' },
          { label: 'QR Scans', value: totalScans.toLocaleString('pt-PT'), icon: QrCode, color: 'text-orange-600', bg: 'bg-orange-50', change: '+8.3%' },
          { label: 'Pico de tráfego', value: '13h00', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50', change: 'Horário' },
          { label: 'Taxa de scan', value: `${((totalScans / totalViews) * 100).toFixed(1)}%`, icon: BarChart2, color: 'text-violet-600', bg: 'bg-violet-50', change: '+2.1%' },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{s.label}</p>
                <p className="mt-2 text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="mt-1.5 text-xs font-medium text-emerald-600">{s.change}</p>
              </div>
              <div className={clsx('flex h-10 w-10 items-center justify-center rounded-xl', s.bg)}>
                <s.icon className={s.color} size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Views over time - Area chart */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Vistas ao longo do tempo</h3>
            <p className="text-xs text-gray-500 mt-0.5">Vistas e scans diários do seu menu</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              <span className="text-gray-500">Vistas</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
              <span className="text-gray-500">Scans</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={mockDailyStats} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="scansGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9ca3af' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="views"
              stroke="#f97316"
              strokeWidth={2}
              fill="url(#viewsGrad)"
              dot={{ fill: '#f97316', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="scans"
              stroke="#60a5fa"
              strokeWidth={2}
              fill="url(#scansGrad)"
              dot={{ fill: '#60a5fa', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row: hourly + top items */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Hourly distribution */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-900">Distribuição horária</h3>
            <p className="text-xs text-gray-500 mt-0.5">Quando os clientes consultam o menu</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockHourlyStats} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: '#9ca3af' }}
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#9ca3af' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<HourlyTooltip />} />
              <Bar
                dataKey="views"
                fill="#f97316"
                radius={[4, 4, 0, 0]}
                maxBarSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top items */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-900">Itens mais visualizados</h3>
            <p className="text-xs text-gray-500 mt-0.5">Popularidade dos itens do menu</p>
          </div>
          <div className="space-y-4">
            {mockTopItems.map((item, i) => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-gray-800 truncate max-w-[160px]">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-gray-600">
                    {item.views.toLocaleString('pt-PT')}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-700"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsPage({ params }: { params: { locale: string } }) {
  const user = mockUser;

  if (user.plan === 'free') {
    return <ProGate locale={params.locale} />;
  }

  return <ProAnalytics locale={params.locale} />;
}
