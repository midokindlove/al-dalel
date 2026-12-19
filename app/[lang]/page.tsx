import Link from 'next/link';
import { ArrowUpLeft, Package, Map, Image as ImageIcon, Users } from 'lucide-react';
import { getDict, type Lang } from '@/lib/i18n';
import { resources } from '@/lib/data';
import { ResourceCard } from '@/components/resource-card';

export default async function HomePage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const dict = getDict(lang);
  const commands = resources.filter((item) => item.type === 'command').slice(0, 4);
  const popular = [...resources].filter((item) => item.downloads).sort((a, b) => b.downloads - a.downloads).slice(0, 4);
  const categories = [
    { href: `/${lang}/commands/`, label: dict.commands, Icon: ArrowUpLeft, color: 'text-grove-light' },
    { href: `/${lang}/intros/`, label: dict.intros, Icon: ImageIcon, color: 'text-sunset' },
    { href: `/${lang}/mods/`, label: dict.mods, Icon: Package, color: 'text-gold' },
    { href: `/${lang}/maps/`, label: dict.maps, Icon: Map, color: 'text-blue-400' },
    { href: `/${lang}/skins/`, label: dict.skins, Icon: Users, color: 'text-pink-400' },
  ];
  return (
    <div>
      <section className="relative overflow-hidden border-b border-concrete-300">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(31,122,31,.24),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center md:py-28">
          <div className="mb-5 inline-flex rounded-full border border-grove/40 bg-grove/10 px-4 py-1.5 text-sm font-semibold text-grove-light">MTA:SA COMMUNITY GUIDE</div>
          <h1 className="text-4xl font-black text-text md:text-6xl">{dict.tagline}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-text-muted">{lang === 'ar' ? 'اكتشف الموارد وشارك ما صنعته مع مجتمع اللاعبين.' : 'Discover resources and share what you build with the player community.'}</p>
          <form action={`/${lang}/search/`} className="mx-auto mt-8 flex max-w-2xl overflow-hidden rounded-lg border border-concrete-300 bg-concrete-100 p-1.5 focus-within:border-grove">
            <input name="q" placeholder={dict.searchPlaceholder} className="min-w-0 flex-1 bg-transparent px-4 py-3 text-text placeholder:text-text-muted focus:outline-none" />
            <button className="rounded-md bg-grove px-5 font-bold text-white hover:bg-grove-light">{dict.search}</button>
          </form>
          <div className="mt-7 flex flex-wrap justify-center gap-2">{categories.map(({ href, label }) => <Link key={href} href={href} className="rounded-full border border-concrete-300 bg-concrete-100/80 px-3 py-1.5 text-xs font-semibold text-text-muted transition hover:border-grove hover:text-grove-light">{label}</Link>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-5 text-2xl font-black">{dict.browse}</h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">{categories.map(({ href, label, Icon, color }) => <Link key={href} href={href} className="rounded-lg border border-concrete-300 bg-concrete-100 p-5 transition hover:border-grove-light hover:shadow-neon"><Icon className={color} size={26} /><h3 className="mt-3 font-bold">{label}</h3></Link>)}</div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-black">{dict.trending}</h2><Link href={`/${lang}/commands/`} className="text-sm text-grove-light">{dict.commands} →</Link></div>
        <div className="grid gap-4 md:grid-cols-2">{commands.map((item) => <ResourceCard key={item.id} item={item} lang={lang} />)}</div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="mb-5 text-2xl font-black">{dict.downloads}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{popular.map((item) => <ResourceCard key={item.id} item={item} lang={lang} />)}</div>
      </section>
    </div>
  );
}
