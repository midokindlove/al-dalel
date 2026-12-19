import { Suspense } from 'react';
import { SearchResults } from './search-results';
import { getDict, type Lang } from '@/lib/i18n';

export default async function SearchPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <Suspense fallback={<div className="mx-auto max-w-5xl p-8 text-center">...</div>}><SearchResults lang={lang} dict={getDict(lang)} /></Suspense>;
}
