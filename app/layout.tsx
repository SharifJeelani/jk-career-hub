// file: app/layout.tsx
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Providers from '@/components/Providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'JK Career Hub — Jobs · Admissions · Exams · Everything J&K',
    template: '%s | JK Career Hub',
  },
  description: "J&K's #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.",
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/icons/icon-192.png',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://jkcareerhub.com'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'JK Career Hub',
    title: 'JK Career Hub — Jobs · Admissions · Exams · Everything J&K',
    description: "J&K's #1 platform for government jobs, university admissions, entrance exams, scholarships & career guidance.",
  },
  twitter: { card: 'summary_large_image' },
  keywords: ['J&K jobs', 'JKSSB', 'JKPSC', 'Kashmir jobs', 'Jammu jobs', 'government jobs JK', 'JK admissions', 'JK scholarships', 'JK entrance exams'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-dark-950 text-dark-100 antialiased font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
