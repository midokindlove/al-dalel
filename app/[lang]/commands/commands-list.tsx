'use client';

import { useMemo, useState } from 'react';
import { Search, Copy, Check } from 'lucide-react';
import type { Dictionary, Lang } from '@/lib/i18n';
import type { Resource } from '@/lib/data';
import { copyText, titleFor, descriptionFor } from '@/lib/utils';

export function CommandsList({ lang, dict, commands }: { lang: Lang; dict: Dictionary; commands: Resource[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [copied, setCopied] = useState('');
  const filtered = useMemo(() => commands.filter((item) => {
    const matchesQuery = `${item.title_ar} ${item.title_en} ${item.command} ${item.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (!category || category === item.category);
  }), [commands, query, category]);
  const doCopy = async (item: Resource) => {
    if (!item.command) return;
    await copyText(item.command);
    setCopied(item.id);
    window.setTimeout(() => setCopied(''), 1500);
  };
  const cats = Array.from(new Set(commands.map((item) => item.category)));
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-black md:text-4xl">{dict.commands}</h1>
      <p className="mt-2 text-text-muted">{dict.commandSubtitle}</p>
      <div className="my-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="absolute start-3 top-1/2 -translate-y-1/2 text-text-muted" size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={dict.searchPlaceholder} className="w-full rounded-md border border-concrete-300 bg-concrete-100 py-2.5 ps-10 pe-3 text-sm focus:border-grove focus:outline-none" /></label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-concrete-300 bg-concrete-100 px-3 py-2 text-sm"><option value="">{dict.all} {dict.category}</option>{cats.map((cat) => <option key={cat} value={cat}>{cat}</option>)}</select>
      </div>
      {filtered.length ? <div className="space-y-3">{filtered.map((item) => <article key={item.id} className="rounded-lg border border-concrete-300 bg-concrete-100 p-4">
        <div className="flex flex-wrap items-start gap-3">
          <code className="min-w-0 flex-1 rounded bg-concrete px-3 py-2 font-mono font-bold text-grove-light">{item.command}</code>
          <button type="button" onClick={() => void doCopy(item)} className="inline-flex items-center gap-2 rounded border border-concrete-300 px-3 py-2 text-xs hover:border-grove hover:text-grove-light">{copied === item.id ? <Check size={14} /> : <Copy size={14} />}{copied === item.id ? dict.copied : dict.copy}</button>
        </div>
        <h2 className="mt-3 font-bold">{titleFor(item, lang)}</h2>
        <p className="mt-1 text-sm text-text-muted">{descriptionFor(item, lang)}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded bg-concrete-200 px-2 py-1">{dict.syntax}: <code>{item.syntax}</code></span><span className="rounded bg-concrete-200 px-2 py-1">{dict.permission}: {item.permission}</span>{item.tags.map((tag) => <span key={tag} className="rounded border border-concrete-300 px-2 py-1">#{tag}</span>)}</div>
      </article>)}</div> : <div className="rounded border border-concrete-300 bg-concrete-100 p-10 text-center"><h2 className="font-bold">{dict.noResults}</h2><p className="mt-1 text-sm text-text-muted">{dict.noResultsHint}</p></div>}
    </div>
  );
}
