import type React from 'react';
import type { Metadata } from 'next';
import { Fugaz_One, Nunito, Caveat, Permanent_Marker } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const fontSans = Nunito({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-sans',
});

const fontHeadline = Fugaz_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-headline',
});

const fontCaveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-caveat',
});

const fontMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marker',
});

export const metadata: Metadata = {
  title: 'Word of Mouth - Best Brunch Restaurant in Sliema, Malta',
  description: 'Experience elevated brunch classics, craft cocktails, and 80s Club Tropicana vibes at Word of Mouth Sliema. Open daily with bottomless mimosas & prosecco packages.',
  keywords: ['brunch Sliema', 'restaurant Malta', 'cocktails Sliema', 'Club Tropicana', 'bottomless mimosas', 'brunch Malta', 'Word of Mouth restaurant'],
  authors: [{ name: 'Word of Mouth' }],
  creator: 'Word of Mouth',
  publisher: 'Word of Mouth',
  metadataBase: new URL('https://www.wom.com.mt'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Word of Mouth - Best Brunch Restaurant in Sliema, Malta',
    description: 'Experience elevated brunch classics, craft cocktails, and 80s Club Tropicana vibes at Word of Mouth Sliema. Open daily with bottomless mimosas & prosecco packages.',
    url: 'https://www.wom.com.mt',
    siteName: 'Word of Mouth',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/android-chrome-512x512.png',
        width: 512,
        height: 512,
        alt: 'Word of Mouth Restaurant Sliema Malta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Word of Mouth - Best Brunch Restaurant in Sliema, Malta',
    description: 'Experience elevated brunch classics, craft cocktails, and 80s Club Tropicana vibes at Word of Mouth Sliema.',
    images: ['/android-chrome-512x512.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="canonical" href="https://www.wom.com.mt" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#94D1D6" />
        <meta name="geo.region" content="MT" />
        <meta name="geo.placename" content="Sliema" />
        <meta name="geo.position" content="35.9122;14.5019" />
        <meta name="ICBM" content="35.9122, 14.5019" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Word of Mouth",
              "image": [
                "https://www.wom.com.mt/android-chrome-512x512.png",
                "https://www.wom.com.mt/gallery/customer-cocktail-toast.jpg",
                "https://www.wom.com.mt/gallery/customer-dining-scene.jpg"
              ],
              "description": "Experience elevated brunch classics, craft cocktails, and 80s Club Tropicana vibes at Word of Mouth Sliema. Open daily with bottomless mimosas & prosecco packages.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Sliema",
                "addressLocality": "Sliema",
                "addressCountry": "MT"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 35.9122,
                "longitude": 14.5019
              },
              "url": "https://www.wom.com.mt",
              "telephone": "+356",
              "email": "info@wom.com.mt",
              "servesCuisine": ["Brunch", "Mediterranean", "International"],
              "priceRange": "€€",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                ],
                "opens": "08:00",
                "closes": "15:00"
              },
              "hasMenu": "https://www.wom.com.mt/menu",
              "acceptsReservations": true,
              "paymentAccepted": ["Cash", "Credit Card"],
              "currenciesAccepted": "EUR",
              "areaServed": "Malta"
            })
          }}
        />
      </head>
      <body
        className={cn(
          'h-full font-sans antialiased',
          fontSans.variable,
          fontHeadline.variable,
          fontCaveat.variable,
          fontMarker.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
