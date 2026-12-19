'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Dictionary, Lang } from '@/lib/i18n';
import { resources } from '@/lib/data';
import { titleFor, descriptionFor } from '@/lib/utils';
import { searchResources } from '@/lib/search';

export function SearchResults({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const params = useSearchParams();
  const query = params.get('q')?.trim() || '';
  const results = searchResources(resources, query);
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-black">{dict.search}</h1>
      <form className="mt-5 flex gap-2"><input name="q" defaultValue={query} placeholder={dict.searchPlaceholder} className="min-w-0 flex-1 rounded border border-concrete-300 bg-concrete-100 px-4 py-3 focus:border-grove focus:outline-none" /><button className="rounded bg-grove px-5 font-bold text-white">{dict.search}</button></form>
      {query && <p className="mt-5 text-sm text-text-muted">{results.length} {lang === 'ar' ? 'نتيجة' : 'results'}</p>}
      <div className="mt-5 space-y-3">{results.map((item) => <Link key={item.id} href={`/${lang}/${item.type === 'command' ? 'command' : 'item'}/${item.id}/`} className="block rounded-lg border border-concrete-300 bg-concrete-100 p-4 hover:border-grove"><div className="flex items-center justify-between gap-3"><h2 className="font-bold">{titleFor(item, lang)}</h2><span className="text-xs uppercase text-grove-light">{item.type}</span></div><p className="mt-1 text-sm text-text-muted">{descriptionFor(item, lang)}</p></Link>)}</div>
      {query && !results.length && <div className="mt-8 rounded-lg border border-concrete-300 bg-concrete-100 p-8 text-center"><h2 className="font-bold">{dict.noResults}</h2><p className="mt-1 text-sm text-text-muted">{dict.noResultsHint}</p></div>}
    </section>
  );
}
