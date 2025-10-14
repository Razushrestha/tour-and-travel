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
    default: "Tour and Travel Agency Nepal | Tourism Services | Bromo Adventure",
    template: "%s | Bromo Adventure Travel"
  },
  description: "Premier tour and travel agency in Nepal offering comprehensive tourism services. Expert tour guides, tourist places in Kathmandu and Lalitpur, trekking packages, cultural tours, and adventure tourism. Best tour operator for tourists and tourist families visiting Nepal.",
  keywords: ["tour and travel", "tourism in nepal", "tourist places kathmandu", "tourist places lalitpur", "tour and travels kathmandu", "tour and travel agency", "tour and travels near me", "tour and travel agency in nepal", "tour guide nepal", "tourism board nepal", "tour operator nepal", "tourist family packages", "Nepal trekking", "Everest Base Camp", "Annapurna Circuit", "mountain climbing", "adventure travel", "Himalayan expeditions", "tourism minister nepal", "tour packages nepal", "travel agency kathmandu", "travel agency pokhara", "tourna op", "tournament nepal", "tourist bus kathmandu to pokhara", "tourism investment fund", "tour and travel website", "tour agency", "tour guide license nepal", "tour guide training nepal", "tour guide salary nepal", "tour companies nepal", "tour operators kathmandu", "tour desk international nepal", "heritage sites nepal", "cultural tours nepal", "wildlife safari nepal", "adventure tourism nepal", "eco tourism nepal", "sustainable tourism nepal", "responsible tourism nepal", "community tourism nepal", "luxury travel nepal", "budget tours nepal", "group tours nepal", "solo travel nepal", "family tours nepal", "honeymoon packages nepal", "corporate tours nepal", "educational tours nepal", "photography tours nepal", "spiritual tours nepal", "pilgrimage tours nepal", "mountaineering nepal", "peak climbing nepal", "expedition services nepal", "helicopter tours nepal", "mountain flights nepal", "paragliding pokhara", "white water rafting nepal", "jungle safari chitwan", "lumbini pilgrimage", "mustang tour", "langtang trek", "manaslu circuit", "upper dolpo trek", "kanchenjunga trek", "makalu base camp", "dhaulagiri expedition", "island peak climbing", "mera peak climbing", "ama dablam expedition", "everest expedition", "cho oyu expedition", "lhotse expedition", "visa services nepal", "travel insurance nepal", "hotel booking nepal", "flight booking nepal", "airport transfer nepal", "tour guide association nepal", "nepal tourism statistics", "best time visit nepal", "nepal travel requirements", "nepal entry requirements", "covid travel guidelines nepal", "nepal weather forecast", "nepal currency exchange", "nepal shopping guide", "nepal food guide", "nepal culture guide", "nepal festival calendar", "nepal accommodation guide", "travel and tourism", "travel and tours", "travel and tours in nepal", "travel and tourism course in nepal", "travel and tourism class 11", "travel and tourism courses", "travel and tours near me", "travel and tourism in nepal", "travel and tour website", "travel and tour agency in nepal", "travel and tourism management", "travel and tour agency", "travel and tours in kathmandu", "travel and tourism class 12", "travel and tour world", "travel and tour agency near me", "travel and tour advertisement", "travel and tour agency in kathmandu", "travel and tour agencies in ghana", "travel and tour agency in the philippines", "travel and tour assistant iti", "travel and tour agencies in kumasi", "travel and tour agent", "travel and tour agency in cebu", "travel and tour agency in dubai", "travel and tour agencies in accra", "travel and tour agency in qatar", "travel and tour assistant", "travel and tour brochure", "travel and tour business", "travel and tour banner", "travel and tour background", "travel and tour business name ideas", "travel and tour banner design", "travel and tour business plan", "travel and tour business card", "travel and tour business ideas", "travel and tour business names", "travel and tour background design", "travel and tour brochure sample", "travel and tour bus", "travel and tour bill format", "travel and tour bill", "travel and tour company", "travel and tour companies in ghana", "travel and tour companies in nigeria", "travel and tour companies in accra", "travel and tour companies in kenya", "travel and tour companies near me", "travel and tour companies in kumasi", "travel and tour company names", "travel and tour consultant", "travel and tour companies in lagos nigeria", "travel and tour captions", "travel and tour companies in takoradi", "travel and tour companies in dubai", "travel and tour companies in tema", "travel and tour canada", "travel and tour difference", "travel and tour design", "travel and tour description", "travel and tour documents", "travel and tour dubai", "travel and tour design template", "travel and tour delhi", "travel and tourism development index", "travel and tourism degree", "travel and tourism development index 2024", "travel and tourism development index 2024 india rank", "travel and tourism diploma", "travel and tourism definition", "travel and tourism development index 2025", "travel and tourism development index india rank", "travel and tour experts", "travel and tour expo", "travel and tour expo 2025", "travel and tour experts reviews", "travel and tour expo 2024", "travel and tour europe", "travel and tour egypt", "travel and tourism examples", "travel and tourism essay", "travel and tourism exam", "travel and tourism events 2025", "travel and tourism events", "travel and tourism economic impact 2024", "travel and tourism expo", "travel and tourism exhibition 2025", "travel and tour flyer", "travel and tour flyer design", "travel and tour franchise", "travel and tour flyer psd", "travel and tour flyer template", "travel and tour ghana", "travel and tour guide", "travel and tour group", "travel and tourism gcse", "travel and tourism gcse past papers", "travel and tourism grade boundaries 2024", "travel and tourism government jobs", "travel and tourism grade boundaries", "travel and tourism gcse revision", "travel and tourism groups", "travel and tourism grade 11 course", "travel and tourism global", "travel and tour hunters", "travel and tour hong kong", "travel and tours hiring", "travel and tourism hospitality", "travel and tourism hospitality management", "travel and tourism history", "travel and tourism hnc", "travel and tourism hnd", "travel and tourism hindi meaning", "travel and tourism hindi", "travel and tourism hospitality industry", "travel and tourism how college", "travel and tourism house", "travel and tour in ghana", "travel and tour in myanmar", "travel and tour images", "travel and tour in kumasi", "travel and tour in accra", "travel and tour in yangon", "travel and tour islamabad", "travel and tour industry", "travel and tour in takoradi", "travel and tour international", "travel and tour in thailand", "travel and tour invoice", "travel and tour icon", "travel and tour in delhi", "travel and tour in", "travel and tour jobs", "travel and tour job vacancy", "travel and tour jakarta", "travel and tour japan", "travel and tour jaipur", "travel and tourism jobs", "travel and tourism jobs for freshers", "travel and tourism jobs salary", "travel and tourism jobs near me", "travel and tourism job opportunities", "travel and tourism jobs in dubai", "travel and tourism jobs in dubai for freshers", "travel and tourism jobs in south africa", "travel and tourism job vacancy", "travel and tourism jobs in pune for freshers", "travel and tour kumasi", "travel and tour kolkata", "travel and tour kl", "travel and tour kuala lumpur", "travel and tours karachi", "travel and tours kenya", "travel and tourism kenya", "travel and tour logo", "travel and tour logo design", "travel and tour license", "travel and tour license in myanmar", "travel and tour logo ideas", "travel and tour logo png", "travel and tour letterhead", "travel and tour logo template", "travel and tour license in pakistan", "travel and tour logo sample", "travel and tour license in myanmar requirements", "travel and tourism lecturer jobs", "travel and tourism level 3", "travel and tourism logo", "travel and tours lahore", "travel and tour management", "travel and tour management course", "travel and tour meaning", "travel and tour myanmar", "travel and tour miri", "travel and tour malaysia", "travel and tour management course (ttmc)", "travel and tour manager job description", "travel and tour magazine", "travel and tour management pdf", "travel and tour management subject", "travel and tour management system project", "travel and tour meaning in hindi", "travel and tourism management course", "travel and tour near me", "travel and tour nepal", "travel and tour name ideas", "travel and tour news", "travel and tour names", "travel and tour near me open now", "travel and tour", "travel and tour packages", "travel and tour operations", "travel and tour office", "travel and tour office design", "travel and tour office near me", "travel and tour operator management course", "travel and tour operations management", "travel and tour operations pdf", "travel and tour online", "travel and tourism o level past papers", "travel and tourism o level", "travel and tourism organisations", "travel and tourism online courses", "travel and tourism o level syllabus", "travel and tourism o level notes", "travel and tourism office near me", "travel and tour pictures", "travel and tour poster", "travel and tour philippines", "travel and tour packages in ghana", "travel and tour pakistan", "travel and tour poster design", "travel and tour png", "travel and tour presentation", "travel and tourism past papers", "travel and tourism poem", "travel and tourism poem paraphrasing", "travel and tourism pictures", "travel and tourism ppt", "travel and tourism project", "travel and tour quotes", "travel and tour qatar", "travel and tour quotation", "travel and tourism quiz", "travel and tourism question paper", "travel and tourism quotes", "travel and tourism qualifications", "travel and tourism questions", "travel and tours quezon city", "travel and tourism qualifications uk", "travel and tourism quizlet", "travel and tourism question paper class 12", "travel and tourism quiz questions", "travel and tourism qatar", "travel and tourism questionnaire", "travel and tour registration", "travel and tourism research association", "travel and tourism resume for freshers", "travel and tourism revision", "travel and tourism remote jobs", "travel and tourism related jobs", "travel and tourism related words", "travel and tour services", "travel and tour slogan", "travel and tour subject", "travel and tour showcase", "travel and tour schools in ghana", "travel and tour services list", "travel and tour sdn bhd", "travel and tourism stocks", "travel and tourism syllabus", "travel and tourism syllabus a level", "travel and tourism syllabus igcse", "travel and tourism santa monica", "travel and tour template", "travel and tour ticketing business", "travel and tour terminologies", "travel and tours to japan", "travel and tours to cebu", "travel tour to", "travel and tourism news today", "travel and tours in the philippines", "travel and tourism in the news", "travel and tourism near to me", "travel tours to egypt", "travel tours to poland", "travel tours to alaska", "travel and tours travel agency", "travel and tour uk", "travel and tour usa", "travel and tour umrah", "travel and tourism university", "travel and tourism university courses uk", "travel and tourism uniform", "travel and tourism unit 1 past papers", "travel and tourism uni courses", "travel and tourism unit 1", "travel and tours umrah packages", "travel and tourism uae", "travel and tourism unit 1 revision", "travel and tourism university london", "travel and tourism uk", "travel and tourism undergraduate courses", "travel and tour visiting card", "travel and tour vacancy", "travel and tour vietnam", "travel and tour visiting card design", "travel and tourism vacancies", "travel and tourism vocabulary", "travel and tourism vacancies in gauteng", "travel and tours vision", "travel and tours visa", "travel and tourism job vacancies", "travel and tour website template", "travel and tour world news", "travel and tour world logo", "travel and tour world muckrack", "travel and tour world magazine", "travel and tour world durban", "travel and tour world wiki", "travel and tour world machu picchu", "travel and tour world owner", "travel and tour world kolkata office", "travel and tour world (ttw)", "travel and tour world canada", "travel and tour world x", "travel and tourism college", "travel and tourism college in kathmandu", "travel and tourism courses after 12th in nepal", "travel and tourism class 11 pdf", "travel and tourism class 11 model question", "travel and tourism a level", "travel and tourism a level past papers", "travel and tourism apprenticeships", "travel and tourism a level syllabus", "travel and tourism agency", "travel and tourism articles", "travel and tourism a level notes", "travel and tourism agency near me", "travel and tourism apps", "travel and tourism academy", "travel and tourism assessment form", "travel and tourism abu dhabi", "travel and tourism advertisement", "travel and tourism amman", "travel and tourism as", "travel and tourism btec", "travel and tourism book", "travel and tourism business", "travel and tourism btec level 3", "travel and tourism business ideas", "travel and tourism book pdf", "travel and tourism brochure", "travel and tourism board", "travel and tourism benefits", "travel and tourism background", "travel and tourism business card design", "travel and tourism business in dubai", "travel and tourism industry"],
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