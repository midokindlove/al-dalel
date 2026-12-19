import { getDict, type Lang } from '@/lib/i18n';
import { resources } from '@/lib/data';
import { IntroGallery } from './intro-gallery';

export default async function IntrosPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <IntroGallery lang={lang} dict={getDict(lang)} intros={resources.filter((item) => item.type === 'intro')} />;
}
