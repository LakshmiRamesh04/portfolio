import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/app/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Lakshmi M R | Data Analyst Portfolio',
  description: 'Data Analyst specializing in SQL, Power BI, Excel, dashboard reporting, KPI tracking, and business analytics.',
  keywords: ['Data Analyst', 'SQL', 'Power BI', 'Excel', 'Dashboard', 'Analytics', 'Business Intelligence'],
  authors: [{ name: 'Lakshmi M R' }],
  viewport: 'width=device-width, initial-scale=1.0',
  openGraph: {
    title: 'Lakshmi M R | Data Analyst Portfolio',
    description: 'Transforming data into actionable business insights',
    url: 'https://lakshmi-portfolio.vercel.app',
    type: 'website',
    images: [{
      url: 'https://lakshmi-portfolio.vercel.app/og-image.jpg',
      width: 1200,
      height: 630,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakshmi M R | Data Analyst Portfolio',
    description: 'Transforming data into actionable business insights',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#050505" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} bg-background text-text-primary antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
