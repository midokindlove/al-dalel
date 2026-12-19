'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Languages, MapPin, Search, Plus, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Dictionary, Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function SiteHeader({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefix = `/${lang}`;
  const links = [
    { href: `${prefix}/`, label: dict.home },
    { href: `${prefix}/commands/`, label: dict.commands },
    { href: `${prefix}/intros/`, label: dict.intros },
    { href: `${prefix}/mods/`, label: dict.mods },
    { href: `${prefix}/skins/`, label: dict.skins },
    { href: `${prefix}/maps/`, label: dict.maps },
    { href: `${prefix}/objects/`, label: dict.objects },
    { href: `${prefix}/scripts/`, label: dict.scripts },
    { href: `${prefix}/vehicles/`, label: dict.vehicles },
  ];
  const switchLanguage = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    const rest = pathname.replace(/^\/(ar|en)/, '');
    router.push(`/${next}${rest || '/'}`);
  };
  return (
    <header className="sticky top-0 z-30 border-b border-concrete-300 bg-concrete/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href={`${prefix}/`} className="flex items-center gap-2 font-black text-grove-light">
          <MapPin size={22} />
          <span className={lang === 'ar' ? 'font-arabic-display text-xl' : 'font-display text-sm'}>{dict.brand}</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className={cn('rounded px-3 py-2 text-sm font-semibold transition hover:text-grove-light', pathname === link.href ? 'text-grove-light' : 'text-white/70')}>{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={`${prefix}/search/`} aria-label={dict.search} className="rounded border border-concrete-300 bg-concrete-100 p-2 text-text-muted hover:text-grove-light"><Search size={17} /></Link>
          <button type="button" onClick={switchLanguage} className="inline-flex items-center gap-1 rounded border border-concrete-300 bg-concrete-100 px-2.5 py-2 text-sm text-text-muted hover:text-grove-light" aria-label="Change language">
            <Languages size={16} /><span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
          <Link href={`${prefix}/add/`} className="hidden items-center gap-1 rounded bg-grove px-3 py-2 text-sm font-bold text-white shadow-neon hover:bg-grove-light sm:inline-flex"><Plus size={16} />{dict.add}</Link>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="rounded border border-concrete-300 p-2 lg:hidden" aria-label="Toggle menu">{mobileOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {mobileOpen && <nav className="grid gap-1 border-t border-concrete-300 bg-concrete-100 p-3 lg:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="rounded px-3 py-2 text-sm hover:bg-concrete-200">{link.label}</Link>)}
        <Link href={`${prefix}/add/`} onClick={() => setMobileOpen(false)} className="rounded px-3 py-2 text-sm text-grove-light">{dict.add}</Link>
      </nav>}
    </header>
  );
}
