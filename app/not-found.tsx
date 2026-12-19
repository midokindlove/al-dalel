import Link from 'next/link';

export default function NotFound() {
  return <html lang="en"><body className="flex min-h-screen flex-col items-center justify-center bg-concrete p-4 text-center text-white"><h1 className="font-display text-6xl text-sunset">404</h1><p className="mt-3 text-text-muted">Page not found</p><Link href="/ar/" className="mt-6 rounded bg-grove px-5 py-3 font-bold">العودة للرئيسية</Link></body></html>;
}
