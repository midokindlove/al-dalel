import { notFound } from 'next/navigation';
import { ResourceCard } from '@/components/resource-card';
import { resources, type ResourceType } from '@/lib/data';
import { getDict, type Lang } from '@/lib/i18n';

const typeMap: Record<string, ResourceType> = {
  intros: 'intro',
  mods: 'mod',
  skins: 'skin',
  maps: 'map',
  objects: 'object',
  images: 'image',
  scripts: 'script',
  vehicles: 'vehicle',
};

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => Object.keys(typeMap).map((type) => ({ lang, type })));
}

export default async function ResourceListPage({ params }: { params: Promise<{ lang: Lang; type: string }> }) {
  const { lang, type: routeType } = await params;
  const type = typeMap[routeType];
  if (!type) notFound();
  const dict = getDict(lang);
  const items = resources.filter((item) => item.type === type);
  const title = dict[routeType as 'intros' | 'mods' | 'skins' | 'maps' | 'objects' | 'images' | 'scripts' | 'vehicles'];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-black">{title}</h1>
      <p className="mt-2 text-text-muted">{dict.tagline}</p>
      {items.length ? <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <ResourceCard key={item.id} item={item} lang={lang} />)}</div> : <p className="mt-8 rounded border border-concrete-300 bg-concrete-100 p-8 text-center text-text-muted">{dict.noResults}</p>}
    </div>
  );
}
