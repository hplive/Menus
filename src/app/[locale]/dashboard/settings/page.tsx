'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Palette,
  CreditCard,
  AlertTriangle,
  Save,
  Check,
  Crown,
  Zap,
  Sun,
  Moon,
  Trash2,
  ChevronRight,
  Globe,
  Phone,
  MapPin,
} from 'lucide-react';
import { mockUser } from '@/lib/mock-data';
import { clsx } from 'clsx';

type Tab = 'restaurant' | 'appearance' | 'plan' | 'danger';

const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'restaurant', label: 'Restaurante', icon: Building2 },
  { key: 'appearance', label: 'Aparência', icon: Palette },
  { key: 'plan', label: 'Plano', icon: CreditCard },
  { key: 'danger', label: 'Zona de perigo', icon: AlertTriangle },
];

const colorSwatches = [
  { label: 'Laranja', value: '#f97316' },
  { label: 'Vermelho', value: '#ef4444' },
  { label: 'Rosa', value: '#ec4899' },
  { label: 'Violeta', value: '#8b5cf6' },
  { label: 'Azul', value: '#3b82f6' },
  { label: 'Ciano', value: '#06b6d4' },
  { label: 'Verde', value: '#22c55e' },
  { label: 'Âmbar', value: '#f59e0b' },
  { label: 'Preto', value: '#111827' },
];

function RestaurantTab() {
  const user = mockUser;
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: user.restaurantName,
    description: 'O nosso café artesanal no coração de Lisboa, onde cada visita é uma experiência.',
    phone: '+351 912 345 678',
    address: 'Rua Augusta, 123, 1100-053 Lisboa',
    website: 'https://cafebonito.pt',
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-gray-900">Dados do restaurante</h3>
        <p className="mt-1 text-sm text-gray-500">
          Estas informações são utilizadas no seu menu público.
        </p>
      </div>
      <div className="grid gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Nome do restaurante
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Descrição</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all resize-none"
          />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Phone size={13} className="text-gray-400" />
                Telefone
              </span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Globe size={13} className="text-gray-400" />
                Website
              </span>
            </label>
            <input
              type="url"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="https://"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-gray-400" />
              Morada
            </span>
          </label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className={clsx(
            'flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all',
            saved
              ? 'bg-emerald-500 shadow-emerald-200'
              : 'bg-orange-500 shadow-orange-200 hover:bg-orange-600'
          )}
        >
          {saving ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              A guardar...
            </>
          ) : saved ? (
            <>
              <Check size={16} />
              Guardado!
            </>
          ) : (
            <>
              <Save size={16} />
              Guardar alterações
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function AppearanceTab() {
  const [selectedColor, setSelectedColor] = useState('#f97316');
  const [logoUrl, setLogoUrl] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-gray-900">Aparência do menu</h3>
        <p className="mt-1 text-sm text-gray-500">Personalize o aspeto do seu menu público.</p>
      </div>

      {/* Color picker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Cor principal</label>
        <div className="flex flex-wrap gap-3">
          {colorSwatches.map((swatch) => (
            <button
              key={swatch.value}
              title={swatch.label}
              onClick={() => setSelectedColor(swatch.value)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
              style={{ backgroundColor: swatch.value }}
            >
              {selectedColor === swatch.value && (
                <Check size={14} className="text-white drop-shadow" />
              )}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-xl shadow-sm border border-white ring-1 ring-gray-200"
            style={{ backgroundColor: selectedColor }}
          />
          <div>
            <p className="text-sm font-medium text-gray-900">
              {colorSwatches.find((s) => s.value === selectedColor)?.label ?? 'Personalizada'}
            </p>
            <p className="text-xs text-gray-400">{selectedColor}</p>
          </div>
        </div>
      </div>

      {/* Logo URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">URL do logótipo</label>
        <input
          type="url"
          value={logoUrl}
          onChange={(e) => setLogoUrl(e.target.value)}
          placeholder="https://exemplo.com/logo.png"
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
        />
        <p className="mt-1.5 text-xs text-gray-400">
          Recomendado: PNG com fundo transparente, mínimo 200×200px
        </p>
      </div>

      {/* Theme toggle */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Tema do menu</label>
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-1.5 w-fit">
          <button
            onClick={() => setTheme('light')}
            className={clsx(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all',
              theme === 'light'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <Sun size={15} />
            Claro
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={clsx(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all',
              theme === 'dark'
                ? 'bg-gray-900 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <Moon size={15} />
            Escuro
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className={clsx(
            'flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all',
            saved
              ? 'bg-emerald-500 shadow-emerald-200'
              : 'bg-orange-500 shadow-orange-200 hover:bg-orange-600'
          )}
        >
          {saving ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              A guardar...
            </>
          ) : saved ? (
            <>
              <Check size={16} />
              Guardado!
            </>
          ) : (
            <>
              <Save size={16} />
              Guardar aparência
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function PlanTab({ locale }: { locale: string }) {
  const user = mockUser;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-gray-900">Plano e faturação</h3>
        <p className="mt-1 text-sm text-gray-500">Gerencie a sua subscrição e pagamentos.</p>
      </div>

      {/* Current plan card */}
      <div
        className={clsx(
          'rounded-2xl border-2 p-6',
          user.plan === 'pro'
            ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50'
            : 'border-gray-200 bg-gray-50'
        )}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              {user.plan === 'pro' ? (
                <Crown size={18} className="text-amber-500" />
              ) : (
                <CreditCard size={18} className="text-gray-400" />
              )}
              <span className="text-sm font-medium text-gray-500">Plano atual</span>
            </div>
            <p className="mt-2 text-3xl font-bold text-gray-900 capitalize">{user.plan}</p>
            {user.plan === 'free' && (
              <p className="mt-1 text-sm text-gray-500">
                1 menu · 20 itens · QR code básico
              </p>
            )}
            {user.plan === 'pro' && (
              <p className="mt-1 text-sm text-gray-600">
                Menus ilimitados · Analytics · QR personalizado
              </p>
            )}
          </div>
          {user.plan === 'pro' && (
            <span className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
              ATIVO
            </span>
          )}
        </div>

        {user.plan === 'free' && (
          <div className="mt-6 space-y-3">
            {[
              'Menus ilimitados',
              'Itens ilimitados',
              'QR code personalizado com logótipo',
              'Analytics detalhados',
              'Domínio personalizado',
              'Suporte prioritário',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-2.5">
                <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-orange-100">
                  <Check size={10} className="text-orange-600" />
                </div>
                <span className="text-sm text-gray-700">{feat}</span>
              </div>
            ))}
            <Link
              href={`/${locale}/pricing`}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200 hover:opacity-90 transition-opacity"
            >
              <Zap size={16} />
              Upgrade para Pro — €29/mês
            </Link>
            <p className="text-center text-xs text-gray-400">14 dias grátis · Cancele quando quiser</p>
          </div>
        )}

        {user.plan === 'pro' && (
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-3 border border-amber-200">
              <div>
                <p className="text-sm font-medium text-gray-900">Pro mensal</p>
                <p className="text-xs text-gray-500">Renova a 15 de Abril de 2026</p>
              </div>
              <p className="text-lg font-bold text-gray-900">€29/mês</p>
            </div>
            <button className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <span>Gerir faturação</span>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
            <button className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <span>Ver histórico de faturas</span>
              <ChevronRight size={16} className="text-gray-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DangerTab() {
  const [confirmText, setConfirmText] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const CONFIRM_PHRASE = 'ELIMINAR CONTA';

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-gray-900">Zona de perigo</h3>
        <p className="mt-1 text-sm text-gray-500">
          Ações irreversíveis. Tenha cuidado.
        </p>
      </div>

      <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100">
            <AlertTriangle size={18} className="text-red-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-red-900">Eliminar conta</h4>
            <p className="mt-1 text-sm text-red-700 leading-relaxed">
              Esta ação é permanente e irreversível. Todos os seus menus, dados e configurações serão eliminados.
              Não é possível recuperar a sua conta após esta ação.
            </p>
            {!showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={15} />
                Eliminar a minha conta
              </button>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="text-sm font-medium text-red-800">
                  Para confirmar, escreva <strong>{CONFIRM_PHRASE}</strong>:
                </p>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={CONFIRM_PHRASE}
                  className="w-full rounded-xl border border-red-300 bg-white px-4 py-2.5 text-sm text-red-900 placeholder-red-300 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100 transition-all"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowConfirm(false);
                      setConfirmText('');
                    }}
                    className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    disabled={confirmText !== CONFIRM_PHRASE}
                    className={clsx(
                      'flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all',
                      confirmText === CONFIRM_PHRASE
                        ? 'bg-red-600 hover:bg-red-700 shadow-sm'
                        : 'bg-red-300 cursor-not-allowed'
                    )}
                  >
                    <Trash2 size={15} />
                    Eliminar definitivamente
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage({ params }: { params: { locale: string } }) {
  const [activeTab, setActiveTab] = useState<Tab>('restaurant');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Definições</h2>
        <p className="mt-1 text-sm text-gray-500">Gerencie as configurações da sua conta e restaurante</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab navigation */}
        <nav className="flex lg:flex-col gap-1 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm lg:w-52 lg:h-fit shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={clsx(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all text-left',
                activeTab === tab.key
                  ? tab.key === 'danger'
                    ? 'bg-red-50 text-red-600'
                    : 'bg-orange-50 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <tab.icon
                size={16}
                className={clsx(
                  activeTab === tab.key
                    ? tab.key === 'danger'
                      ? 'text-red-500'
                      : 'text-orange-500'
                    : 'text-gray-400'
                )}
              />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        <div className="flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          {activeTab === 'restaurant' && <RestaurantTab />}
          {activeTab === 'appearance' && <AppearanceTab />}
          {activeTab === 'plan' && <PlanTab locale={params.locale} />}
          {activeTab === 'danger' && <DangerTab />}
        </div>
      </div>
    </div>
  );
}
