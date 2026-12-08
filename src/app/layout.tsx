import type { Metadata } from 'next';
import { Open_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-open-sans',
});

const description =
  'Indunil Dhanaranga is a Software Engineer and Team Lead in Sri Lanka working on Fochant’s multi-tenant SaaS ERP, centralized marketplaces, Aryans ERP workflows and commissions.';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
const siteUrl = configuredSiteUrl && (configuredSiteUrl.startsWith('https://') || configuredSiteUrl.startsWith('http://'))
  ? configuredSiteUrl.replace(/\/$/, '')
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: 'Indunil Dhanaranga | Laravel/PHP Software Engineer',
  description,
  applicationName: 'Indunil Dhanaranga Portfolio',
  keywords: [
    'Indunil Dhanaranga',
    'Laravel developer Sri Lanka',
    'PHP software engineer',
    'multi-tenant ERP',
    'SaaS ERP platform',
    'centralized marketplace systems',
    'business setup and commission management',
    'CRM and order management systems',
    'warehouse and inventory workflows',
  ],
  authors: [{ name: 'Indunil Dhanaranga' }],
  creator: 'Indunil Dhanaranga',
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Indunil Dhanaranga | Laravel/PHP Software Engineer',
    description,
    type: 'website',
    locale: 'en_LK',
    siteName: 'Indunil Dhanaranga Portfolio',
    ...(siteUrl ? { url: siteUrl } : {}),
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Indunil Dhanaranga - Laravel/PHP Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indunil Dhanaranga | Laravel/PHP Software Engineer',
    description,
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} dark scroll-smooth`} suppressHydrationWarning>
      <head>
        <Script id="portfolio-appearance-preference" strategy="beforeInteractive">
          {`try {
            const root = document.documentElement;
            const savedTheme = localStorage.getItem('portfolio-theme');
            root.classList.toggle('dark', savedTheme !== 'light');
            const savedAccent = localStorage.getItem('portfolio-accent');
            if (savedAccent && ['cyan', 'violet', 'emerald', 'rose'].includes(savedAccent)) {
              root.dataset.accent = savedAccent;
            }
          } catch {}`}
        </Script>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased selection:bg-neon-cyan selection:text-deep-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
