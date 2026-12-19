import Link from 'next/link';
import type { Dictionary } from '@/lib/i18n';

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="mt-16 border-t border-concrete-300 bg-concrete-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="font-bold text-grove-light">{dict.brand}</span>
        <span>{dict.footer}</span>
        <Link href="/ar/" className="hover:text-grove-light">{dict.home}</Link>
      </div>
    </footer>
  );
}
