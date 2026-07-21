import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://noctis.studio'),
  title: {
    default: 'Noctis — Independent Creative Studio',
    template: '%s · Noctis',
  },
  description:
    'Noctis is an independent creative studio crafting brand identities, immersive websites, and cinematic motion for ambitious companies worldwide.',
  keywords: [
    'creative studio',
    'brand identity',
    'web design',
    'motion design',
    'art direction',
    'design agency',
  ],
  authors: [{ name: 'Noctis Studio' }],
  creator: 'Noctis Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://noctis.studio',
    siteName: 'Noctis',
    title: 'Noctis — Independent Creative Studio',
    description:
      'Crafting brand identities, immersive websites, and cinematic motion for ambitious companies.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
        alt: 'Noctis Creative Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noctis — Independent Creative Studio',
    description:
      'Crafting brand identities, immersive websites, and cinematic motion for ambitious companies.',
    images: [
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: 'https://noctis.studio' },
};

export const viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="bg-bone text-ink antialiased">
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
