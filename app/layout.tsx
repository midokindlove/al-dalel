import './globals.css';
import type { Metadata, Viewport } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  title: 'AL DALEL | الدليل',
  description: 'Your community guide to MTA:SA commands, mods, maps, skins and more.',
  manifest: `${basePath}/manifest.json`,
  icons: { icon: `${basePath}/favicon.svg` },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1f7a1f',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
