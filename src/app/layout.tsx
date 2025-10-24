import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Inter, Noto_Sans_Arabic } from 'next/font/google';
import './globals.css';
import {
  defaultLocale,
  getDirection,
  isLocale,
  locales,
  type Locale,
} from '@/i18n/config';

const latinSans = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-sans-latin',
  display: 'swap',
});

const arabicSans = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-sans-arabic',
  display: 'swap',
});

const FALLBACK_METADATA_BASE = 'https://example.com';

const metadataBase = (() => {
  const candidate = process.env.NEXT_PUBLIC_APP_URL;

  if (candidate) {
    try {
      return new URL(candidate);
    } catch (error) {
      console.warn(`Invalid NEXT_PUBLIC_APP_URL provided: ${candidate}`, error);
    }
  }

  return new URL(FALLBACK_METADATA_BASE);
})();

const languageAlternates = Object.fromEntries(
  locales.map((locale) => [locale, `/${locale}`])
) as Record<Locale, string>;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: 'Aurora International',
    template: '%s | Aurora International',
  },
  description:
    'Modern multilingual experience scaffolded with Next.js 14, ready for RTL.',
  alternates: {
    canonical: '/',
    languages: {
      ...languageAlternates,
      'x-default': `/${defaultLocale}`,
    },
  },
  openGraph: {
    type: 'website',
    url: metadataBase,
    title: 'Aurora International',
    description:
      'Modern multilingual experience scaffolded with Next.js 14, ready for RTL.',
    siteName: 'Aurora International',
    locale: defaultLocale,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurora International',
    description:
      'Modern multilingual experience scaffolded with Next.js 14, ready for RTL.',
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
  params: { locale?: string };
};

export default function RootLayout({ children, params }: RootLayoutProps) {
  const locale = (params?.locale ?? defaultLocale) as Locale;

  if (!isLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${latinSans.variable} ${arabicSans.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-surface text-body font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
