import { AddContentForm } from './form';
import { getDict, type Lang } from '@/lib/i18n';

export default async function AddPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <AddContentForm lang={lang} dict={getDict(lang)} />;
}
