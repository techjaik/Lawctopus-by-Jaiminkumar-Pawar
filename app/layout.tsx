import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, IBM_Plex_Mono } from "next/font/google";
import ScrollProvider from "@/components/layout/ScrollProvider";
import "./globals.css";

// Google Fonts Setup
const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// SEO & Metadata Configuration
export const metadata: Metadata = {
  title: "Mastering Contract Drafting & Freelancing | Lawctopus",
  description: "Join 20,000+ legal professionals. 6-month online course with 54 live sessions, 24+ contract templates, and AI-powered learning. Enroll now.",
  metadataBase: new URL("https://lawctopus.com"),
  alternates: {
    canonical: "/courses/contract-drafting",
  },
  openGraph: {
    title: "Mastering Contract Drafting & Freelancing | Lawctopus",
    description: "Join 20,000+ legal professionals. 6-month online course with 54 live sessions, 24+ contract templates, and AI-powered learning. Enroll now.",
    url: "https://lawctopus.com/courses/contract-drafting",
    siteName: "Lawctopus",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lawctopus Contract Drafting Course",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mastering Contract Drafting & Freelancing | Lawctopus",
    description: "Join 20,000+ legal professionals. 6-month online course with 54 live sessions, 24+ contract templates, and AI-powered learning. Enroll now.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Course Schema (JSON-LD Structured Data)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Mastering Contract Drafting & Freelancing",
    "description": "Join 20,000+ legal professionals. 6-month online course with 54 live sessions, 24+ contract templates, and AI-powered learning.",
    "provider": {
      "@type": "Organization",
      "name": "Lawctopus",
      "sameAs": "https://lawctopus.com"
    },
    "offers": {
      "@type": "Offer",
      "price": "14999",
      "priceCurrency": "INR",
      "category": "Professional Education"
    }
  };

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-gold-light/40 selection:text-ink">
        <ScrollProvider>
          {children}
        </ScrollProvider>
      </body>
    </html>
  );
}
