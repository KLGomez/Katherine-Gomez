import type { Metadata, Viewport } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import Script from 'next/script';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { profileData } from '@/data/portfolio.data';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://katherine-gomez-portfolio.vercel.app';

export const viewport: Viewport = {
  themeColor: '#f0eedf',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profileData.name} · Full-Stack & Applied AI Engineer`,
    template: `%s · ${profileData.name}`,
  },
  description:
    'Full-Stack & Applied AI Engineer (TypeScript, React, Next.js, NestJS, Python, FastAPI). Sistemas distribuidos, agentes LLM con FinOps, seguridad aplicativa y AWS Cloud (CLF-C02).',
  authors: [{ name: profileData.name }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    title: `${profileData.name} · Full-Stack & Applied AI Engineer`,
    description:
      'Aplicaciones Full-Stack y copilotos de IA listos para producción con TypeScript, NestJS, FastAPI, LangGraph, Google Gemini y AWS.',
    images: [
      {
        url: '/images/og-cover.png',
        width: 1200,
        height: 630,
        alt: `${profileData.name} — Portfolio Profesional`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profileData.name} · Full-Stack & Applied AI Engineer`,
    description:
      'TypeScript · Next.js · NestJS · Python · FastAPI · LangGraph · Google Gemini · AWS CLF-C02.',
    images: ['/images/og-cover.png'],
  },
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profileData.name,
  jobTitle: 'Full-Stack & Applied AI Engineer',
  email: `mailto:${profileData.contact.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Buenos Aires',
    addressRegion: 'CABA / AMBA',
    addressCountry: 'AR',
  },
  knowsAbout: [
    'TypeScript',
    'Next.js',
    'React',
    'NestJS',
    'Python',
    'FastAPI',
    'MongoDB',
    'Redis',
    'LangGraph',
    'Google Gemini',
    'LLM FinOps',
    'AWS',
  ],
  sameAs: [
    profileData.contact.linkedin,
    profileData.contact.github,
    profileData.certifications[0]?.verifyUrl,
  ].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${manrope.variable} ${dmSans.variable}`}
    >
      <body>
        <Script id="theme-lang-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('kg-theme');if(t==='dark'){document.documentElement.dataset.theme='dark';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#141513');}var sl=localStorage.getItem('kg-lang');var l=(sl==='es'||sl==='en')?sl:((navigator.language||'').toLowerCase().startsWith('en')?'en':'es');document.documentElement.lang=l;}catch(e){}})();`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-btn-bg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-btn-ink"
        >
          Saltar al contenido principal
        </a>

        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
