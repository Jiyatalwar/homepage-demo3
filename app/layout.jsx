import './globals.css';
import { Montserrat } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE, ORGANIZATION_SCHEMA } from '@/lib/seo';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Cybersecurity, Cloud & IT Services | Binary Global',
    template: '%s | Binary Global',
  },
  description:
    'Binary Global secures enterprises with scalable IT, cloud, and cybersecurity solutions trusted for digital transformation and infrastructure resilience.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Binary Global', locale: 'en_IN', url: SITE },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={montserrat.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
