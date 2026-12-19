'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText } from '@/lib/utils';
import type { Lang } from '@/lib/i18n';

export function CopyCommand({ text, lang }: { text: string; lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await copyText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error('Unable to copy command', error);
    }
  };
  return <button type="button" onClick={() => void copy()} className="inline-flex items-center gap-2 rounded-md bg-grove px-4 py-2 text-sm font-bold text-white hover:bg-grove-light">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ الأمر' : 'Copy command')}</button>;
}
