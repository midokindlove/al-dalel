import Link from 'next/link';
import { Download, Eye, Terminal } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import type { Resource } from '@/lib/data';
import { descriptionFor, titleFor } from '@/lib/utils';

export function ResourceCard({ item, lang }: { item: Resource; lang: Lang }) {
  const prefix = `/${lang}`;
  return (
    <Link href={`${prefix}/${item.type === 'command' ? 'command' : 'item'}/${item.id}/`} className="group overflow-hidden rounded-lg border border-concrete-300 bg-concrete-100 transition hover:-translate-y-0.5 hover:border-grove-light hover:shadow-neon">
      {item.image ? <div className="aspect-[16/9] overflow-hidden bg-concrete-200"><img src={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div> : <div className="flex aspect-[16/9] items-center justify-center bg-concrete-200"><Terminal className="text-grove-light" size={32} /></div>}
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-grove/20 px-2.5 py-1 text-[11px] font-bold uppercase text-grove-light">{item.type}</span>
          <span className="text-xs text-text-muted">{item.author}</span>
        </div>
        <h3 className="font-bold text-text group-hover:text-grove-light">{titleFor(item, lang)}</h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-text-muted">{descriptionFor(item, lang)}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-text-muted">
          <span className="inline-flex items-center gap-1"><Eye size={13} />{item.views}</span>
          <span className="inline-flex items-center gap-1"><Download size={13} />{item.downloads}</span>
        </div>
      </div>
    </Link>
  );
}
