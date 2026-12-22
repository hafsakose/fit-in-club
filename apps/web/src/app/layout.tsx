import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'FIT in CLUB Serdivan | Sakarya Spor Salonu, Fitness & Personal Training',
  description:
    "Serdivan Kemalpaşa'da her sabah 07:00'de açılan modern spor kulübü. Aylık vücut analizi, kişiye özel program, Birebir Ders, Fit Bar proteinli kahve ikramı ve avantajlı üyelik paketleri.",
  keywords: [
    'FIT in CLUB',
    'FIT in CLUB Serdivan',
    'Serdivan spor salonu',
    'Sakarya spor salonu',
    'Serdivan fitness',
    'Sakarya personal training',
    'Kemalpaşa spor salonu',
  ],
  openGraph: {
    title: 'FIT in CLUB Serdivan — Hedefin Belli, Yolun Bizimle!',
    description:
      'Hem sağlığınızı hem cebinizi düşünen spor kulübü. Kemalpaşa Mah. Usta Sok. No:20 Serdivan / Sakarya.',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/images/hero-gym.jpg',
        width: 1408,
        height: 768,
        alt: 'FIT in CLUB Serdivan Spor Kulübü',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FIT in CLUB Serdivan — Hedefin Belli, Yolun Bizimle!',
    description:
      'Aylık vücut analizi, kişisel antrenman programı, Fit Bar proteinli kahve ve avantajlı üyelik paketleri.',
    images: ['/images/hero-gym.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#090A0B',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${barlowCondensed.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-[#090A0B] text-[#F7F8FA] font-sans antialiased selection:bg-[#8EFF00] selection:text-[#090A0B]">
        {children}
      </body>
    </html>
  );
}
