'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { Dictionary, Lang } from '@/lib/i18n';
import type { Resource } from '@/lib/data';
import { titleFor } from '@/lib/utils';

export function IntroGallery({ lang, dict, intros }: { lang: Lang; dict: Dictionary; intros: Resource[] }) {
  const [theme, setTheme] = useState('');
  const [active, setActive] = useState<Resource | null>(null);
  const themes = Array.from(new Set(intros.map((intro) => intro.category)));
  const filtered = useMemo(() => intros.filter((intro) => !theme || intro.category === theme), [intros, theme]);
  const move = (direction: -1 | 1) => {
    if (!active || filtered.length < 2) return;
    const index = filtered.findIndex((intro) => intro.id === active.id);
    setActive(filtered[(index + direction + filtered.length) % filtered.length]);
  };
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowLeft') move(lang === 'ar' ? 1 : -1);
      if (event.key === 'ArrowRight') move(lang === 'ar' ? -1 : 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, lang, filtered]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-black">{dict.intros}</h1>
      <p className="mt-2 text-text-muted">{dict.tagline}</p>
      <div className="my-5 flex flex-wrap gap-2">
        <button onClick={() => setTheme('')} className={`rounded-full border px-3 py-1 text-xs ${!theme ? 'border-grove text-grove-light' : 'border-concrete-300 text-text-muted'}`}>{dict.all}</button>
        {themes.map((value) => <button key={value} onClick={() => setTheme(value)} className={`rounded-full border px-3 py-1 text-xs capitalize ${theme === value ? 'border-grove text-grove-light' : 'border-concrete-300 text-text-muted'}`}>{value}</button>)}
      </div>
      {filtered.length ? <div className="columns-2 gap-3 md:columns-3 lg:columns-4">{filtered.map((intro) => <button key={intro.id} onClick={() => setActive(intro)} className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-lg border border-concrete-300 bg-concrete-100 text-start hover:border-grove-light">
        <img src={intro.image} alt={titleFor(intro, lang)} loading="lazy" className="max-h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="block p-3 font-semibold">{titleFor(intro, lang)}</span>
      </button>)}</div> : <p className="rounded border border-concrete-300 bg-concrete-100 p-8 text-center text-text-muted">{dict.noResults}</p>}
      {active && <div role="dialog" aria-modal="true" aria-label={titleFor(active, lang)} onClick={() => setActive(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4">
        <button aria-label="Close" onClick={() => setActive(null)} className="absolute end-4 top-4 rounded-full bg-concrete-200 p-2"><X size={20} /></button>
        <button aria-label="Previous image" onClick={(event) => { event.stopPropagation(); move(lang === 'ar' ? 1 : -1); }} className="absolute start-3 rounded-full bg-concrete-200 p-3"><ChevronLeft size={22} /></button>
        <img src={active.image} alt={titleFor(active, lang)} onClick={(event) => event.stopPropagation()} className="max-h-[85vh] max-w-[85vw] object-contain" />
        <button aria-label="Next image" onClick={(event) => { event.stopPropagation(); move(lang === 'ar' ? -1 : 1); }} className="absolute end-3 rounded-full bg-concrete-200 p-3"><ChevronRight size={22} /></button>
        {active.link && <a href={active.link} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="absolute bottom-5 inline-flex items-center gap-2 rounded bg-grove px-4 py-2 font-bold text-white"><ExternalLink size={15} />{dict.downloadLinks}</a>}
      </div>}
    </section>
  );
}
