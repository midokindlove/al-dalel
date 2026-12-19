import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Copy } from 'lucide-react';
import { resources } from '@/lib/data';
import { getDict, type Lang } from '@/lib/i18n';
import { titleFor, descriptionFor } from '@/lib/utils';
import { CopyCommand } from './copy-command';

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => resources.filter((item) => item.type === 'command').map((item) => ({ lang, id: item.id })));
}

export default async function CommandDetailPage({ params }: { params: Promise<{ lang: Lang; id: string }> }) {
  const { lang, id } = await params;
  const command = resources.find((item) => item.id === id && item.type === 'command');
  if (!command) notFound();
  const dict = getDict(lang);
  return (
    <article className="mx-auto max-w-4xl px-4 py-8">
      <Link href={`/${lang}/commands/`} className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-grove-light"><ArrowLeft size={15} />{dict.commands}</Link>
      <div className="mt-5 rounded-lg border border-grove/40 bg-concrete-100 p-6 shadow-neon">
        <div className="text-xs font-bold uppercase tracking-widest text-grove-light">{dict.syntax}</div>
        <div className="mt-3 flex flex-wrap items-center gap-3"><code className="flex-1 font-mono text-2xl font-black text-grove-light">{command.command}</code><CopyCommand text={command.command || ''} lang={lang} /></div>
        <div className="mt-3 font-mono text-sm text-text-muted">{command.syntax}</div>
      </div>
      <h1 className="mt-7 text-3xl font-black">{titleFor(command, lang)}</h1>
      <p className="mt-2 text-text-muted">{descriptionFor(command, lang)}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-concrete-300 bg-concrete-100 p-4"><h2 className="font-bold">{dict.example}</h2><code className="mt-3 block rounded bg-concrete p-3 font-mono text-grove-light">{command.example}</code></section>
        <section className="rounded-lg border border-concrete-300 bg-concrete-100 p-4"><h2 className="font-bold">{dict.permission}</h2><p className="mt-3 text-text-muted">{command.permission}</p></section>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{command.tags.map((tag) => <span key={tag} className="rounded-full border border-concrete-300 px-3 py-1 text-xs text-text-muted">#{tag}</span>)}</div>
      <div className="mt-8 text-sm text-text-muted">{dict.author}: {command.author}</div>
    </article>
  );
}
