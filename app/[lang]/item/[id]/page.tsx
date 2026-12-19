import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Download, Eye } from 'lucide-react';
import { resources } from '@/lib/data';
import { getDict, type Lang } from '@/lib/i18n';
import { titleFor, descriptionFor } from '@/lib/utils';

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => resources.filter((item) => item.type !== 'command').map((item) => ({ lang, id: item.id })));
}

export default async function ItemDetailPage({ params }: { params: Promise<{ lang: Lang; id: string }> }) {
  const { lang, id } = await params;
  const item = resources.find((resource) => resource.id === id && resource.type !== 'command');
  if (!item) notFound();
  const dict = getDict(lang);
  return (
    <article className="mx-auto max-w-5xl px-4 py-8">
      <Link href={`/${lang}/${item.type}s/`} className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-grove-light"><ArrowLeft size={15} />{dict.browse}</Link>
      <div className="mt-5 overflow-hidden rounded-xl border border-concrete-300 bg-concrete-100">
        {item.image && <img src={item.image} alt="" className="max-h-[28rem] w-full object-cover" />}
        <div className="p-6">
          <div className="mb-3 inline-flex rounded-full bg-grove/20 px-3 py-1 text-xs font-bold uppercase text-grove-light">{item.type}</div>
          <h1 className="text-3xl font-black">{titleFor(item, lang)}</h1>
          <p className="mt-3 leading-7 text-text-muted">{descriptionFor(item, lang)}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-text-muted"><span className="inline-flex items-center gap-1"><Eye size={14} />{item.views} {dict.views}</span><span className="inline-flex items-center gap-1"><Download size={14} />{item.downloads} {dict.downloadsLabel}</span><span>{dict.author}: {item.author}</span></div>
          <div className="mt-5 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-concrete-300 px-3 py-1 text-xs">#{tag}</span>)}</div>
          {item.link && <section className="mt-7 rounded-lg border border-sunset/40 bg-sunset/5 p-4"><h2 className="font-bold">{dict.downloadLinks}</h2><p className="mt-1 text-xs text-text-muted">{dict.externalNotice}</p><a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded bg-sunset px-4 py-2 font-bold text-black"><Download size={15} />{dict.downloadLinks}</a></section>}
        </div>
      </div>
    </article>
  );
}
