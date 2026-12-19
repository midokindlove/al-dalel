'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { Dictionary, Lang } from '@/lib/i18n';

export function AddContentForm({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };
  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-black">{dict.add}</h1>
      <p className="mt-2 text-sm text-text-muted">{lang === 'ar' ? 'أرسل محتواك للمراجعة. هذا النموذج تجريبي ولا يحفظ البيانات بعد إعادة تحميل الصفحة.' : 'Submit content for review. This demo form does not persist data after reload.'}</p>
      {submitted ? <div role="status" className="mt-6 rounded-lg border border-grove/50 bg-grove/10 p-5 text-grove-light"><CheckCircle2 className="mb-2" />{dict.pending}</div> : <form onSubmit={submit} className="mt-6 space-y-4 rounded-lg border border-concrete-300 bg-concrete-100 p-5">
        <label className="block text-sm font-semibold">{dict.itemType}<select name="type" className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2"><option value="command">{dict.commands}</option><option value="mod">{dict.mods}</option><option value="skin">{dict.skins}</option><option value="map">{dict.maps}</option><option value="intro">{dict.intros}</option></select></label>
        <label className="block text-sm font-semibold">{dict.titleAr}<input required name="title_ar" className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2" /></label>
        <label className="block text-sm font-semibold">{dict.titleEn}<input required name="title_en" className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2" /></label>
        <label className="block text-sm font-semibold">{dict.description}<textarea name="description" rows={4} className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2" /></label>
        <label className="block text-sm font-semibold">{dict.imageUrl}<input type="url" name="image_url" className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2" /></label>
        <label className="block text-sm font-semibold">{dict.downloadUrl}<input type="url" name="download_url" className="mt-1 block w-full rounded border border-concrete-300 bg-concrete px-3 py-2" /></label>
        <button className="rounded bg-grove px-5 py-2.5 font-bold text-white hover:bg-grove-light">{dict.submit}</button>
      </form>}
    </section>
  );
}
