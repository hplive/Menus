'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  X,
  ChevronDown,
  UtensilsCrossed,
  Globe,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';
import { mockMenus, type MenuItem, type MenuItemTag } from '@/lib/mock-data';
import { locales, localeNames, localeFlags, type Locale } from '@/i18n';

const TAG_CONFIG: Record<MenuItemTag, { label: string; emoji: string; className: string }> = {
  vegan: { label: 'Vegan', emoji: '🌱', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  vegetarian: { label: 'Vegetarian', emoji: '🥕', className: 'bg-green-50 text-green-700 border-green-200' },
  glutenFree: { label: 'Gluten-free', emoji: '🌾', className: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  spicy: { label: 'Spicy', emoji: '🌶️', className: 'bg-red-50 text-red-700 border-red-200' },
  new: { label: 'New', emoji: '⭐', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  popular: { label: 'Popular', emoji: '🔥', className: 'bg-orange-50 text-orange-700 border-orange-200' },
};

function TagBadge({ tag }: { tag: MenuItemTag }) {
  const config = TAG_CONFIG[tag];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold border leading-none',
        config.className
      )}
    >
      <span aria-hidden="true">{config.emoji}</span>
      {config.label}
    </span>
  );
}

function AllergenSection({ allergens }: { allergens: string[] }) {
  const [open, setOpen] = useState(false);
  if (!allergens.length) return null;
  return (
    <div className="mt-2">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-gray-600 transition-colors"
        aria-expanded={open}
      >
        <span>Allergens</span>
        <ChevronDown
          className={cn('w-3 h-3 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      {open && (
        <div className="mt-1.5 flex flex-wrap gap-1">
          {allergens.map((a) => (
            <span
              key={a}
              className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200"
            >
              {a}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ItemCard({ item }: { item: MenuItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden">
        {item.image && !imgError ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-gray-100 to-gray-200">
            <UtensilsCrossed className="w-8 h-8 text-gray-300" />
          </div>
        )}

        {/* Tag overlay for first tag */}
        {item.tags.length > 0 && (
          <div className="absolute top-2 left-2">
            <TagBadge tag={item.tags[0]} />
          </div>
        )}

        {!item.available && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-800 text-white">
              Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-gray-900 leading-snug flex-1">
            {item.name}
          </h3>
          <span className="text-sm font-bold text-orange-600 shrink-0 whitespace-nowrap">
            {formatPrice(item.price, item.currency)}
          </span>
        </div>

        {item.description && (
          <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Extra tags (skip first, already shown on image) */}
        {item.tags.length > 1 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.slice(1).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}

        <AllergenSection allergens={item.allergens} />
      </div>
    </div>
  );
}

function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const switchLocale = (next: Locale) => {
    const segments = pathname.split('/');
    segments[1] = next;
    router.push(segments.join('/'));
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-gray-600 bg-white border border-gray-200 shadow-sm hover:border-gray-300 hover:bg-gray-50 transition-all duration-150"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe className="w-3.5 h-3.5 text-gray-400" />
        <span aria-hidden="true">{localeFlags[locale]}</span>
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <ChevronRight
          className={cn(
            'w-3 h-3 text-gray-400 transition-transform duration-200',
            open && 'rotate-90'
          )}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
          role="listbox"
        >
          {locales.map((loc) => (
            <button
              key={loc}
              onClick={() => switchLocale(loc)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                loc === locale
                  ? 'text-orange-600 font-semibold bg-orange-50'
                  : 'text-gray-700 hover:bg-gray-50'
              )}
              role="option"
              aria-selected={loc === locale}
            >
              <span className="text-base" aria-hidden="true">{localeFlags[loc]}</span>
              <span>{localeNames[loc]}</span>
              {loc === locale && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-orange-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuViewerPage() {
  const params = useParams();
  const locale = (params.locale as Locale) ?? 'en';

  const menu = mockMenus[0];

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(menu.categories[0]?.id ?? '');
  const categoryRefs = useRef<Record<string, HTMLElement | null>>({});
  const tabsRef = useRef<HTMLDivElement>(null);
  const scrollLockRef = useRef(false);

  const filteredCategories = menu.categories.map((cat) => ({
    ...cat,
    items: cat.items.filter(
      (item) =>
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0);

  const scrollToCategory = useCallback((catId: string) => {
    const el = categoryRefs.current[catId];
    if (!el) return;
    scrollLockRef.current = true;
    setActiveCategory(catId);
    const offset = 120;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    setTimeout(() => { scrollLockRef.current = false; }, 800);

    // Scroll tab into view
    const tabEl = tabsRef.current?.querySelector(`[data-tab="${catId}"]`) as HTMLElement | null;
    tabEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, []);

  // Update active tab on scroll
  useEffect(() => {
    const handler = () => {
      if (scrollLockRef.current || search) return;
      const scrollY = window.scrollY + 140;
      let current = menu.categories[0]?.id ?? '';
      for (const cat of menu.categories) {
        const el = categoryRefs.current[cat.id];
        if (el && el.offsetTop <= scrollY) current = cat.id;
      }
      setActiveCategory(current);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [menu.categories, search]);

  const totalItems = filteredCategories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {menu.logoUrl ? (
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-gray-100 shrink-0">
                  <Image
                    src={menu.logoUrl}
                    alt={menu.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shrink-0">
                  <UtensilsCrossed className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
              )}
              <div className="min-w-0">
                <h1 className="text-lg font-bold text-gray-900 truncate leading-tight">
                  {mockMenus[0].name}
                </h1>
                {menu.description && (
                  <p className="text-xs text-gray-500 truncate mt-0.5">{menu.description}</p>
                )}
              </div>
            </div>
            <LanguageSwitcher locale={locale} />
          </div>

          {/* Search bar */}
          <div className="pb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute inset-y-0 left-3 flex items-center w-4 h-4 text-gray-400 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sticky category tabs — only visible when not searching */}
        {!search && (
          <div
            ref={tabsRef}
            className="flex gap-1 overflow-x-auto scrollbar-hide px-4 sm:px-6 pb-3 -mb-px"
            role="tablist"
            aria-label="Menu categories"
          >
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                data-tab={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 border',
                  activeCategory === cat.id
                    ? 'bg-orange-500 text-white border-orange-500 shadow-sm shadow-orange-200'
                    : 'text-gray-600 bg-white border-gray-200 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50'
                )}
              >
                {cat.emoji && <span aria-hidden="true">{cat.emoji}</span>}
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-10">
        {search && (
          <p className="text-sm text-gray-500">
            {totalItems === 0
              ? `No results for "${search}"`
              : `${totalItems} result${totalItems !== 1 ? 's' : ''} for "${search}"`}
          </p>
        )}

        {filteredCategories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-100">
              <Search className="w-7 h-7 text-gray-300" />
            </div>
            <div>
              <p className="text-base font-semibold text-gray-700">Nothing found</p>
              <p className="text-sm text-gray-400 mt-1">Try a different search term.</p>
            </div>
            <button
              onClick={() => setSearch('')}
              className="text-sm font-medium text-orange-600 hover:text-orange-700 hover:underline transition-colors"
            >
              Clear search
            </button>
          </div>
        )}

        {filteredCategories.map((category) => (
          <section
            key={category.id}
            ref={(el) => { categoryRefs.current[category.id] = el; }}
            aria-labelledby={`cat-heading-${category.id}`}
          >
            <div className="flex items-center gap-2.5 mb-5">
              {category.emoji && (
                <span className="text-2xl leading-none" aria-hidden="true">
                  {category.emoji}
                </span>
              )}
              <h2
                id={`cat-heading-${category.id}`}
                className="text-xl font-bold text-gray-900"
              >
                {category.name}
              </h2>
              <span className="ml-auto text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                {category.items.length}
              </span>
            </div>

            {category.description && (
              <p className="text-sm text-gray-500 mb-4 -mt-3">{category.description}</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {category.items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* "Powered by Menufy" footer (free plan) */}
      {mockMenus[0].userId && (
        <footer className="mt-12 py-6 border-t border-gray-100 bg-white">
          <div className="flex items-center justify-center gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="Powered by Menufy"
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600">
                <UtensilsCrossed className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xs text-gray-400 group-hover:text-gray-600 transition-colors">
                Powered by{' '}
                <span className="font-semibold text-gray-600 group-hover:text-orange-600 transition-colors">
                  Menufy
                </span>
              </span>
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
}
