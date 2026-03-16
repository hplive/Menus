'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Eye,
  Pencil,
  Share2,
  MoreVertical,
  CheckCircle2,
  XCircle,
  BookOpen,
  UtensilsCrossed,
  QrCode,
  Zap,
  Trash2,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { mockMenus, mockUser } from '@/lib/mock-data';
import type { Menu } from '@/lib/mock-data';
import { clsx } from 'clsx';

function EmptyState({ locale }: { locale: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white p-16 text-center">
      {/* SVG illustration */}
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        className="mb-6 opacity-80"
        aria-hidden="true"
      >
        <rect x="20" y="10" width="80" height="100" rx="8" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2" />
        <rect x="32" y="28" width="56" height="6" rx="3" fill="#FDBA74" />
        <rect x="32" y="42" width="40" height="4" rx="2" fill="#FEE2C8" />
        <rect x="32" y="56" width="56" height="4" rx="2" fill="#FEE2C8" />
        <rect x="32" y="66" width="48" height="4" rx="2" fill="#FEE2C8" />
        <rect x="32" y="76" width="36" height="4" rx="2" fill="#FEE2C8" />
        <circle cx="85" cy="88" r="22" fill="#F97316" />
        <path d="M85 80v8m0 0v8m0-8h-8m8 0h8" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <h3 className="text-lg font-semibold text-gray-900">Nenhum menu ainda</h3>
      <p className="mt-2 text-sm text-gray-500 max-w-xs">
        Crie o seu primeiro menu digital e partilhe-o com os seus clientes através de um QR code.
      </p>
      <Link
        href={`/${locale}/dashboard/menus/new`}
        className="mt-6 flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 hover:bg-orange-600 transition-colors"
      >
        <Plus size={16} />
        Criar primeiro menu
      </Link>
    </div>
  );
}

function MenuCard({
  menu,
  locale,
}: {
  menu: Menu;
  locale: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const totalItems = menu.categories.reduce((acc, cat) => acc + cat.items.length, 0);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/m/${menu.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Color accent bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: menu.primaryColor }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-900 text-base leading-snug truncate">
                {menu.name}
              </h3>
              <span
                className={clsx(
                  'shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                  menu.active
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-500'
                )}
              >
                {menu.active ? (
                  <CheckCircle2 size={10} />
                ) : (
                  <XCircle size={10} />
                )}
                {menu.active ? 'Ativo' : 'Inativo'}
              </span>
            </div>
            {menu.description && (
              <p className="mt-1 text-xs text-gray-500 line-clamp-2">{menu.description}</p>
            )}
          </div>

          {/* More menu */}
          <div className="relative shrink-0">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <MoreVertical size={16} />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1 z-20 w-44 rounded-xl border border-gray-100 bg-white shadow-lg overflow-hidden">
                  <div className="p-1">
                    <button
                      onClick={handleCopy}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} className="text-gray-400" />}
                      {copied ? 'Copiado!' : 'Copiar link'}
                    </button>
                    <a
                      href={`/m/${menu.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <ExternalLink size={14} className="text-gray-400" />
                      Ver público
                    </a>
                    <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <Trash2 size={14} className="text-red-400" />
                      Eliminar
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <UtensilsCrossed size={13} className="text-gray-400" />
            <span>
              <span className="font-semibold text-gray-700">{totalItems}</span> itens
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen size={13} className="text-gray-400" />
            <span>
              <span className="font-semibold text-gray-700">{menu.categories.length}</span> categorias
            </span>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <Eye size={13} className="text-gray-400" />
            <span>
              <span className="font-semibold text-gray-700">{menu.views.toLocaleString('pt-PT')}</span> vistas
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-4 border-t border-gray-100" />

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/${locale}/dashboard/menus/${menu.id}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-100 transition-colors"
          >
            <Pencil size={13} />
            Editar
          </Link>
          <a
            href={`/m/${menu.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Eye size={13} />
            Preview
          </a>
          <button
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {copied ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
            {copied ? 'Copiado!' : 'Partilhar'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MenusPage({ params }: { params: { locale: string } }) {
  const user = mockUser;
  const menus = mockMenus;
  const maxMenus = user.plan === 'free' ? 1 : Infinity;
  const canCreate = menus.length < maxMenus;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Os seus menus</h2>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie e personalize os seus menus digitais
          </p>
        </div>
        <div className="flex items-center gap-3">
          {user.plan === 'free' && (
            <span className="hidden sm:flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
              <BookOpen size={12} />
              {menus.length}/{maxMenus} menus
            </span>
          )}
          {canCreate ? (
            <Link
              href={`/${params.locale}/dashboard/menus/new`}
              className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 hover:bg-orange-600 transition-colors"
            >
              <Plus size={16} />
              Novo menu
            </Link>
          ) : (
            <Link
              href={`/${params.locale}/pricing`}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-orange-200 hover:opacity-90 transition-opacity"
            >
              <Zap size={16} />
              Upgrade para mais menus
            </Link>
          )}
        </div>
      </div>

      {/* Free plan usage */}
      {user.plan === 'free' && (
        <div className="flex items-start gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100">
            <QrCode size={17} className="text-orange-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900">
              Plano gratuito: {menus.length}/{maxMenus} menu utilizado
            </p>
            <p className="text-xs text-gray-600 mt-0.5">
              No plano gratuito pode ter apenas 1 menu. Faça upgrade para Pro para criar menus ilimitados.
            </p>
          </div>
          <Link
            href={`/${params.locale}/pricing`}
            className="shrink-0 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-600 transition-colors"
          >
            Upgrade
          </Link>
        </div>
      )}

      {/* Menus grid or empty state */}
      {menus.length === 0 ? (
        <EmptyState locale={params.locale} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {menus.map((menu) => (
            <MenuCard key={menu.id} menu={menu} locale={params.locale} />
          ))}

          {/* Add menu placeholder (when not at limit) */}
          {canCreate && (
            <Link
              href={`/${params.locale}/dashboard/menus/new`}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-200 bg-white p-10 text-center hover:border-orange-300 hover:bg-orange-50/40 transition-all group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 group-hover:bg-orange-100 transition-colors">
                <Plus size={22} className="text-gray-400 group-hover:text-orange-500 transition-colors" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-orange-600 transition-colors">
                  Criar novo menu
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Adicione outro menu digital
                </p>
              </div>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
