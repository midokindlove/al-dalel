import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Lang } from './i18n';
import type { Resource } from './data';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const titleFor = (item: Resource, lang: Lang) => lang === 'ar' ? item.title_ar : item.title_en;
export const descriptionFor = (item: Resource, lang: Lang) => lang === 'ar' ? item.description_ar : item.description_en;
export function copyText(text: string): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return Promise.reject(new Error('Clipboard unavailable'));
  return navigator.clipboard.writeText(text);
}
