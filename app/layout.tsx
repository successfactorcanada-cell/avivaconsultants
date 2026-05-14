import type { Metadata } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import LenisProvider from '@/components/layout/LenisProvider';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'Aviva Consultants — Your global future, engineered.',
    template: '%s | Aviva Consultants',
  },
  description:
    'Aviva Consultants is a Winnipeg-based education, immigration, and investment migration consultancy. 100+ students guided · 95% visa success rate · 700+ partner universities.',
  keywords: ['study abroad', 'immigration consultants Canada', 'student visa', 'business migration', 'investor visa', 'Winnipeg immigration'],
  authors: [{ name: 'Aviva Consultants', url: 'https://avivaconsultants.com' }],
  creator: 'Aviva Consultants',
  metadataBase: new URL('https://avivaconsultants.com'),
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://avivaconsultants.com',
    siteName: 'Aviva Consultants',
    title: 'Aviva Consultants — Your global future, engineered.',
    description:
      'Education · Immigration · Investment consultancy based in Winnipeg, Canada. 95% visa success rate, 700+ partner universities.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Aviva Consultants' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aviva Consultants — Your global future, engineered.',
    description: 'Education · Immigration · Investment consultancy. 95% visa success rate.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Aviva Consultants',
  url: 'https://avivaconsultants.com',
  logo: 'https://avivaconsultants.com/og.png',
  foundingDate: '2019',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '401, 100 Innovation Drive',
    addressLocality: 'Winnipeg',
    addressRegion: 'MB',
    postalCode: 'R3T 6G2',
    addressCountry: 'CA',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-431-276-9950',
    contactType: 'customer service',
    email: 'info@avivaconsultants.com',
    availableLanguage: ['English'],
  },
  sameAs: [],
  description:
    'Aviva Consultants is a full-service education, immigration, and investment migration consultancy based in Winnipeg, Canada. We guide students and professionals to their global future.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-brand-paper text-brand-ink">
        <LenisProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LenisProvider>
      </body>
    </html>
  );
}
