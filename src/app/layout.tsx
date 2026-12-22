import type { Metadata, Viewport } from 'next';
import '@fontsource/quicksand/500.css';
import '@fontsource/quicksand/600.css';
import '@fontsource/quicksand/700.css';
import './globals.css';

const description =
  'iFarmer finances, supplies, advises and buys from Bangladesh\u2019s smallholder farmers, and runs it all on farm data. 320K+ farmers, 1,200+ iFarmer Centers in 42 districts.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ifarmer-minimal.vercel.app'),
  title: 'iFarmer: agritech for Bangladesh\u2019s smallholder farmers',
  description,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'iFarmer',
    description,
    images: [{ url: '/photos/center-farmers-1920.jpg', width: 1920, height: 1280 }],
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
