import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorBoundary from "@/components/ErrorBoundary";

// Optimized fonts with preload and fallback
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap", 
  weight: ["400", "500", "600", "700"],
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

export const metadata: Metadata = {
  title: {
    default: "Bromo Adventure Travel | Nepal Trekking & Himalayan Adventures",
    template: "%s | Bromo Adventure Travel"
  },
  description: "Experience Nepal's best trekking, tours & climbing with expert guides. 15+ years of safe Himalayan adventures. Book your journey today!",
  keywords: ["Nepal trekking", "Everest Base Camp", "Annapurna Circuit", "mountain climbing", "adventure travel", "Himalayan expeditions"],
  authors: [{ name: "Bromo Adventure Travel", url: "https://bromoadventure.com" }],
  creator: "Bromo Adventure Travel",
  publisher: "Bromo Adventure Travel",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Bromo Adventure Travel | Premier Nepal Adventures",
    description: "Expert-guided treks & tours in Nepal. Safe, sustainable adventures in the Himalayas.",
    siteName: "Bromo Adventure Travel",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bromo Adventure Travel - Nepal Trekking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bromo Adventure Travel | Nepal Adventures",
    description: "Expert-guided Himalayan adventures in Nepal",
    images: ["/images/twitter-card.jpg"],
  },
  alternates: {
    canonical: "https://bromoadventure.com",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} ${roboto.variable} font-inter antialiased text-gray-900 leading-relaxed`}
        suppressHydrationWarning={true}
      >
        <ErrorBoundary>
          <div className="min-h-dvh flex flex-col bg-white">
            <Suspense fallback={<LoadingSpinner />}>
              <main className="flex-1" role="main" aria-label="Main content">
                {children}
              </main>
            </Suspense>
            <Suspense fallback={<div className="h-20 bg-gray-100 skeleton" />}>
              <Footer />
            </Suspense>
          </div>
        </ErrorBoundary>
        <div id="portal-root" />
      </body>
    </html>
  );
}