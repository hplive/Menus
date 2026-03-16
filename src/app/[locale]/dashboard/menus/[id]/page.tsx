'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Save,
  Eye,
  Plus,
  Trash2,
  GripVertical,
  ChevronDown,
  ChevronRight,
  Check,
  Pencil,
  Smartphone,
  LayoutList,
  X,
  Tag,
} from 'lucide-react';
import { mockMenus } from '@/lib/mock-data';
import type { Menu, MenuCategory, MenuItem, MenuItemTag } from '@/lib/mock-data';
import { clsx } from 'clsx';

// ─── Types ────────────────────────────────────────────────────────────────────

type SaveState = 'idle' | 'saving' | 'saved';
type MobileView = 'editor' | 'preview';

// ─── Constants ────────────────────────────────────────────────────────────────

const ITEM_TAGS: { key: MenuItemTag; label: string; color: string }[] = [
  { key: 'vegan', label: 'Vegan', color: 'bg-green-100 text-green-700' },
  { key: 'vegetarian', label: 'Vegetariano', color: 'bg-lime-100 text-lime-700' },
  { key: 'glutenFree', label: 'Sem glúten', color: 'bg-yellow-100 text-yellow-700' },
  { key: 'spicy', label: 'Picante', color: 'bg-red-100 text-red-700' },
  { key: 'new', label: 'Novo', color: 'bg-blue-100 text-blue-700' },
  { key: 'popular', label: 'Popular', color: 'bg-orange-100 text-orange-700' },
];

// ─── Helper: generate id ──────────────────────────────────────────────────────

let _uid = 1000;
function uid(prefix: string) {
  return `${prefix}_${++_uid}`;
}

// ─── Phone mockup preview ─────────────────────────────────────────────────────

function PhonePreview({ menu }: { menu: Menu }) {
  const allItems = menu.categories.flatMap((c) => c.items);

  return (
    <div className="flex flex-col items-center">
      {/* Phone frame */}
      <div className="relative w-[220px] rounded-[36px] border-[6px] border-gray-800 bg-gray-800 shadow-2xl shadow-gray-400/30 overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-24 rounded-b-2xl bg-gray-800 z-10" />

        {/* Screen */}
        <div className="rounded-[30px] overflow-hidden bg-white" style={{ minHeight: '460px' }}>
          {/* Menu header */}
          <div
            className="px-4 pt-8 pb-4"
            style={{ backgroundColor: menu.primaryColor }}
          >
            <p className="text-[9px] font-semibold text-white/70 uppercase tracking-widest">Menu Digital</p>
            <h2 className="text-sm font-bold text-white mt-0.5 leading-tight">{menu.name}</h2>
            {menu.description && (
              <p className="text-[9px] text-white/80 mt-1 line-clamp-2 leading-relaxed">
                {menu.description}
              </p>
            )}
          </div>

          {/* Categories */}
          <div className="p-3 space-y-3">
            {menu.categories.slice(0, 3).map((cat) => (
              <div key={cat.id}>
                <div className="flex items-center gap-1.5 mb-1.5">
                  {cat.emoji && <span className="text-xs">{cat.emoji}</span>}
                  <h3 className="text-[10px] font-bold text-gray-900">{cat.name}</h3>
                </div>
                <div className="space-y-1.5">
                  {cat.items.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-lg bg-gray-50 px-2.5 py-1.5"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] font-semibold text-gray-900 truncate">{item.name}</p>
                        {item.description && (
                          <p className="text-[8px] text-gray-500 truncate">{item.description}</p>
                        )}
                        {item.tags.length > 0 && (
                          <div className="flex gap-1 mt-0.5 flex-wrap">
                            {item.tags.slice(0, 2).map((tag) => {
                              const t = ITEM_TAGS.find((t) => t.key === tag);
                              return t ? (
                                <span key={tag} className={clsx('text-[7px] font-semibold px-1 py-0.5 rounded', t.color)}>
                                  {t.label}
                                </span>
                              ) : null;
                            })}
                          </div>
                        )}
                      </div>
                      <span
                        className="ml-2 shrink-0 text-[9px] font-bold"
                        style={{ color: menu.primaryColor }}
                      >
                        €{item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                  {cat.items.length > 2 && (
                    <p className="text-[8px] text-gray-400 text-center">
                      +{cat.items.length - 2} mais
                    </p>
                  )}
                </div>
              </div>
            ))}
            {menu.categories.length > 3 && (
              <p className="text-[8px] text-gray-400 text-center">
                +{menu.categories.length - 3} categorias
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-3 py-2 text-center">
            <p className="text-[7px] text-gray-300 font-medium">
              Powered by <span className="font-bold text-orange-400">Menufy</span>
            </p>
          </div>
        </div>
      </div>

      {/* Home bar */}
      <div className="mt-2 h-1 w-20 rounded-full bg-gray-700" />
    </div>
  );
}

// ─── Item editor row ──────────────────────────────────────────────────────────

interface ItemRowProps {
  item: MenuItem;
  onUpdate: (updated: MenuItem) => void;
  onDelete: () => void;
}

function ItemRow({ item, onUpdate, onDelete }: ItemRowProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* Collapsed row */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <GripVertical size={14} className="text-gray-300 shrink-0 cursor-grab" />
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex flex-1 items-center gap-2 min-w-0 text-left"
        >
          <ChevronRight
            size={14}
            className={clsx('shrink-0 text-gray-400 transition-transform', expanded && 'rotate-90')}
          />
          <span className="text-sm font-medium text-gray-800 truncate flex-1">
            {item.name || 'Novo item'}
          </span>
          <span className="text-sm font-semibold text-gray-500 shrink-0">
            €{item.price.toFixed(2)}
          </span>
        </button>
        <button
          onClick={onDelete}
          className="shrink-0 flex h-6 w-6 items-center justify-center rounded-md text-gray-300 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Expanded form */}
      {expanded && (
        <div className="border-t border-gray-100 px-3 py-3 space-y-3 bg-gray-50/50 rounded-b-xl">
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Nome</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => onUpdate({ ...item, name: e.target.value })}
                placeholder="Nome do item"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-100 transition-all"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Descrição <span className="font-normal text-gray-400">(opcional)</span>
              </label>
              <textarea
                value={item.description ?? ''}
                onChange={(e) => onUpdate({ ...item, description: e.target.value })}
                placeholder="Descrição breve do item"
                rows={2}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-100 transition-all resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Preço (€)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={item.price}
                onChange={(e) => onUpdate({ ...item, price: parseFloat(e.target.value) || 0 })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-100 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                URL imagem <span className="font-normal text-gray-400">(opcional)</span>
              </label>
              <input
                type="url"
                value={item.image ?? ''}
                onChange={(e) => onUpdate({ ...item, image: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-1 focus:ring-orange-100 transition-all"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-gray-600 mb-2">
              <Tag size={11} />
              Etiquetas
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ITEM_TAGS.map((tag) => {
                const active = item.tags.includes(tag.key);
                return (
                  <button
                    key={tag.key}
                    onClick={() => {
                      const tags = active
                        ? item.tags.filter((t) => t !== tag.key)
                        : [...item.tags, tag.key];
                      onUpdate({ ...item, tags });
                    }}
                    className={clsx(
                      'flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all',
                      active
                        ? tag.color + ' ring-1 ring-inset ring-current/20'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    )}
                  >
                    {active && <Check size={9} />}
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Category section ─────────────────────────────────────────────────────────

interface CategorySectionProps {
  category: MenuCategory;
  onUpdate: (updated: MenuCategory) => void;
  onDelete: () => void;
}

function CategorySection({ category, onUpdate, onDelete }: CategorySectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const addItem = () => {
    const newItem: MenuItem = {
      id: uid('item'),
      categoryId: category.id,
      name: '',
      description: '',
      price: 0,
      currency: 'EUR',
      tags: [],
      allergens: [],
      available: true,
    };
    onUpdate({ ...category, items: [...category.items, newItem] });
  };

  const updateItem = (idx: number, updated: MenuItem) => {
    const items = [...category.items];
    items[idx] = updated;
    onUpdate({ ...category, items });
  };

  const deleteItem = (idx: number) => {
    const items = category.items.filter((_, i) => i !== idx);
    onUpdate({ ...category, items });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden">
      {/* Category header */}
      <div className="flex items-center gap-2 bg-white px-4 py-3 border-b border-gray-100">
        <GripVertical size={16} className="text-gray-300 shrink-0 cursor-grab" />
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
        >
          <ChevronDown
            size={15}
            className={clsx('transition-transform', collapsed && '-rotate-90')}
          />
        </button>

        {editingName ? (
          <input
            ref={nameInputRef}
            autoFocus
            value={category.name}
            onChange={(e) => onUpdate({ ...category, name: e.target.value })}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
            className="flex-1 rounded-lg border border-orange-300 bg-white px-2 py-1 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="flex flex-1 items-center gap-1.5 group text-left"
          >
            {category.emoji && <span className="text-base">{category.emoji}</span>}
            <span className="text-sm font-semibold text-gray-900">{category.name}</span>
            <Pencil
              size={12}
              className="text-gray-300 group-hover:text-orange-400 transition-colors opacity-0 group-hover:opacity-100"
            />
          </button>
        )}

        <span className="text-xs text-gray-400 shrink-0">
          {category.items.length} {category.items.length === 1 ? 'item' : 'itens'}
        </span>
        <button
          onClick={onDelete}
          className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Items list */}
      {!collapsed && (
        <div className="p-3 space-y-2">
          {category.items.map((item, idx) => (
            <ItemRow
              key={item.id}
              item={item}
              onUpdate={(updated) => updateItem(idx, updated)}
              onDelete={() => deleteItem(idx)}
            />
          ))}

          {/* Add item button */}
          <button
            onClick={addItem}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-2.5 text-xs font-semibold text-gray-500 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50/40 transition-all"
          >
            <Plus size={13} />
            Adicionar item
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function MenuEditorPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const baseMenu = mockMenus.find((m) => m.id === params.id) ?? mockMenus[0];
  const [menu, setMenu] = useState<Menu>(JSON.parse(JSON.stringify(baseMenu)));
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [mobileView, setMobileView] = useState<MobileView>('editor');
  const [editingTitle, setEditingTitle] = useState(false);

  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleSave = async () => {
    setSaveState('saving');
    await new Promise((r) => setTimeout(r, 1400));
    setSaveState('saved');
    setTimeout(() => setSaveState('idle'), 3000);
  };

  const addCategory = () => {
    const newCat: MenuCategory = {
      id: uid('cat'),
      name: 'Nova categoria',
      emoji: '🍽️',
      order: menu.categories.length + 1,
      items: [],
    };
    setMenu({ ...menu, categories: [...menu.categories, newCat] });
  };

  const updateCategory = (idx: number, updated: MenuCategory) => {
    const categories = [...menu.categories];
    categories[idx] = updated;
    setMenu({ ...menu, categories });
  };

  const deleteCategory = (idx: number) => {
    const categories = menu.categories.filter((_, i) => i !== idx);
    setMenu({ ...menu, categories });
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full -m-6 lg:-m-8">
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-3 sm:px-6 shrink-0 z-10">
        <Link
          href={`/${params.locale}/dashboard/menus`}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>

        {/* Menu title (inline editable) */}
        {editingTitle ? (
          <input
            autoFocus
            value={menu.name}
            onChange={(e) => setMenu({ ...menu, name: e.target.value })}
            onBlur={() => setEditingTitle(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingTitle(false)}
            className="flex-1 max-w-xs rounded-lg border border-orange-300 bg-white px-3 py-1.5 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        ) : (
          <button
            onClick={() => setEditingTitle(true)}
            className="flex items-center gap-1.5 group"
          >
            <h1 className="text-base font-semibold text-gray-900">{menu.name}</h1>
            <Pencil
              size={13}
              className="text-gray-300 group-hover:text-orange-400 transition-colors"
            />
          </button>
        )}

        {/* Active toggle */}
        <div className="flex items-center gap-2 ml-2">
          <span
            className={clsx(
              'h-2 w-2 rounded-full',
              menu.active ? 'bg-emerald-400' : 'bg-gray-300'
            )}
          />
          <span className="text-xs text-gray-500">{menu.active ? 'Ativo' : 'Inativo'}</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {/* Mobile view toggle */}
          <div className="flex lg:hidden items-center gap-1 rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setMobileView('editor')}
              className={clsx(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all',
                mobileView === 'editor'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:text-gray-900'
              )}
            >
              <LayoutList size={12} />
              Editor
            </button>
            <button
              onClick={() => setMobileView('preview')}
              className={clsx(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all',
                mobileView === 'preview'
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-500 hover:text-gray-900'
              )}
            >
              <Smartphone size={12} />
              Preview
            </button>
          </div>

          {/* Preview (desktop) */}
          <a
            href={`/m/${menu.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Eye size={14} />
            Preview
          </a>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={saveState === 'saving'}
            className={clsx(
              'flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm transition-all',
              saveState === 'saved'
                ? 'bg-emerald-500 shadow-emerald-200'
                : 'bg-orange-500 shadow-orange-200 hover:bg-orange-600'
            )}
          >
            {saveState === 'saving' ? (
              <>
                <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                A guardar...
              </>
            ) : saveState === 'saved' ? (
              <>
                <Check size={14} />
                Guardado!
              </>
            ) : (
              <>
                <Save size={14} />
                Guardar
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* ── Left: editor ────────────────────────────────────────────────── */}
        <div
          className={clsx(
            'flex flex-col flex-1 overflow-y-auto',
            mobileView === 'preview' && 'hidden lg:flex'
          )}
        >
          <div className="p-4 sm:p-6 space-y-3 max-w-2xl mx-auto w-full">
            {/* Menu meta */}
            <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Informações do menu
              </h3>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Nome do menu</label>
                <input
                  type="text"
                  value={menu.name}
                  onChange={(e) => setMenu({ ...menu, name: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Descrição</label>
                <textarea
                  value={menu.description ?? ''}
                  onChange={(e) => setMenu({ ...menu, description: e.target.value })}
                  rows={2}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all resize-none"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">
                Categorias{' '}
                <span className="text-gray-400 font-normal">({menu.categories.length})</span>
              </h3>
              <button
                onClick={addCategory}
                className="flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-600 transition-colors shadow-sm shadow-orange-200"
              >
                <Plus size={13} />
                Adicionar categoria
              </button>
            </div>

            {menu.categories.length === 0 && (
              <div className="rounded-2xl border-2 border-dashed border-gray-200 bg-white p-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 mx-auto">
                  <Plus size={20} className="text-gray-400" />
                </div>
                <p className="mt-3 text-sm font-medium text-gray-600">
                  Sem categorias ainda
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Adicione uma categoria para começar a construir o seu menu.
                </p>
              </div>
            )}

            {menu.categories.map((cat, idx) => (
              <CategorySection
                key={cat.id}
                category={cat}
                onUpdate={(updated) => updateCategory(idx, updated)}
                onDelete={() => deleteCategory(idx)}
              />
            ))}

            {/* Bottom save */}
            <div className="pb-8">
              <button
                onClick={handleSave}
                disabled={saveState === 'saving'}
                className={clsx(
                  'flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-md transition-all',
                  saveState === 'saved'
                    ? 'bg-emerald-500 shadow-emerald-200'
                    : 'bg-orange-500 shadow-orange-200 hover:bg-orange-600'
                )}
              >
                {saveState === 'saving' ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    A guardar...
                  </>
                ) : saveState === 'saved' ? (
                  <>
                    <Check size={16} />
                    Guardado com sucesso!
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
        </div>

        {/* ── Right: phone preview (desktop sticky / mobile tab) ────────── */}
        <div
          className={clsx(
            'shrink-0 border-l border-gray-100 bg-gray-50 overflow-y-auto',
            // Mobile: full width when preview tab selected
            mobileView === 'preview' ? 'flex flex-1 lg:flex' : 'hidden lg:flex',
            'lg:w-80 xl:w-96'
          )}
        >
          <div className="flex flex-col items-center w-full py-8 px-4 gap-4">
            <div className="flex items-center gap-2">
              <Smartphone size={14} className="text-gray-400" />
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Pré-visualização
              </p>
            </div>
            <PhonePreview menu={menu} />
            <p className="text-[11px] text-gray-400 text-center max-w-[200px] leading-relaxed">
              Esta é uma pré-visualização aproximada. A versão real pode variar ligeiramente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
