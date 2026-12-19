import { getDict, type Lang } from '@/lib/i18n';
import { resources } from '@/lib/data';
import { CommandsList } from './commands-list';

export default async function CommandsPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <CommandsList lang={lang} dict={getDict(lang)} commands={resources.filter((r) => r.type === 'command')} />;
}
