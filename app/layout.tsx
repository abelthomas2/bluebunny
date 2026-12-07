import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/app/lib/siteMetadata";
import { faqItems } from "@/app/lib/faq";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Monospace fallback for non-Apple devices. Menlo (what the site was designed on)
// is Apple's build of DejaVu Sans Mono, so this is the same design self-hosted.
// Apple devices match Menlo first and never download it (see globals.css).
const dejavuMono = localFont({
  src: [
    { path: "./fonts/DejaVuSansMono.woff", weight: "400", style: "normal" },
    { path: "./fonts/DejaVuSansMono-Bold.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-dejavu-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  // The files are subset to Latin; declaring that range means browsers that
  // already matched Menlo never fetch them for emoji or other non-Latin glyphs.
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+2022, U+FEFF, U+FFFD",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gobluebunny.com'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  // Favicon: the bunny head on Apron Blue. Next links app/favicon.ico (16 to 256 px) by itself, with a
  // content hash in its URL, so browsers (Safari above all) fetch it again whenever it changes.
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://gobluebunny.com',
    siteName: 'Blue Bunny Turnover Services',
    images: [{ url: '/newbannerforbothpages.png', width: 2400, height: 1257 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/newbannerforbothpages.png'],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5DAFD5",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": "https://gobluebunny.com/#business",
      "name": "Blue Bunny Turnover Services",
      "description": "Vacation rental, Airbnb, and short-term rental cleaning for property managers in Orlando.",
      "url": "https://gobluebunny.com",
      "image": "https://gobluebunny.com/newbannerforbothpages.png",
      "telephone": "+19047385631",
      "email": "hello@gobluebunny.com",
      "areaServed": [
        "Orlando", "Kissimmee", "Davenport", "ChampionsGate",
        "Four Corners", "Lake Buena Vista", "International Drive"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Turnover Cleaning Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vacation Rental Cleaning" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Short-Term Rental Cleaning" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Airbnb Cleaning" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "VRBO Cleaning" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Turnover Cleaning" } }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": faqItems.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": { "@type": "Answer", "text": item.answer },
      }))
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${dejavuMono.variable} antialiased bg-[#06080C]`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  )
}
