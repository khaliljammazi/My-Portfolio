import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@blossom-carousel/react/style.css";
import { PillNav } from "./components/PillNav";
import { DeferredChatBot } from "./components/DeferredChatBot";
import { Footer } from "./components/Footer";
import { ThemeProvider } from "./components/ThemeProvider";
import { MusicPlayer } from "./components/MusicPlayer";
import { MusicProvider } from "./context/MusicContext";
import { LoadingScreen } from "./components/LoadingScreen";
import { SpeedInsights } from '@vercel/speed-insights/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://khalil-jammazi.vercel.app'),
  title: {
    default: "Mohamed Khalil Jammazi | Full-Stack Engineer",
    template: "%s | Mohamed Khalil Jammazi"
  },
  description: "Full-Stack Engineer with 4+ years of experience building enterprise web applications in banking, telecom, and retail — React, Angular, Nuxt.js, Java, Spring Boot, Kafka, and Liferay DXP.",
  keywords: [
    "Mohamed Khalil Jammazi",
    "Full-Stack Engineer",
    "Software Engineer",
    "React Developer",
    "Angular Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Java Developer",
    "Spring Boot Developer",
    "TypeScript",
    "JavaScript",
    "Web Development",
    "Frontend Developer",
    "Backend Developer",
    "Node.js",
    "Apache Kafka",
    "Liferay DXP",
    "Keycloak",
    "Docker",
    "Kubernetes",
    "MongoDB",
    "PostgreSQL",
    "REST APIs",
    "AI/RAG",
    "Freelance Developer",
    "Portfolio"
  ],
  authors: [{ name: "Mohamed Khalil Jammazi" }],
  creator: "Mohamed Khalil Jammazi",
  publisher: "Mohamed Khalil Jammazi",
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
    url: "https://khalil-jammazi.vercel.app",
    title: "Mohamed Khalil Jammazi | Full-Stack Engineer",
    description: "Enterprise web engineering across banking, telecom, retail, analytics, and AI/RAG platforms.",
    siteName: "Mohamed Khalil Jammazi Portfolio",
    images: [
      {
        url: "/img/avatar.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed Khalil Jammazi - Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Khalil Jammazi | Full-Stack Engineer",
    description: "Enterprise web engineering across banking, telecom, retail, analytics, and AI/RAG platforms.",
    images: ["/img/avatar.jpg"],
    creator: "@jammazikhalil",
  },
  alternates: {
    canonical: "https://khalil-jammazi.vercel.app",
  },
  verification: {
    google: "r5CXw8Undrb8A1Yn_NG4WyTz0qB_xkGP2z2oaYMOV-k",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8b5cf6" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Mohamed Khalil Jammazi",
              "url": "https://khalil-jammazi.vercel.app",
              "image": "https://khalil-jammazi.vercel.app/img/avatar.jpg",
              "sameAs": [
                "https://github.com/khaliljammazi",
                "https://www.linkedin.com/in/khalil-jammazi/",
                "https://twitter.com/jammazikhalil"
              ],
              "jobTitle": "Full-Stack Engineer",
              "worksFor": {
                "@type": "Organization",
                "name": "BEA (Banque Extérieure d'Algérie)"
              },
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "ESPRIT, Tunis"
              },
              "description": "Full-Stack Engineer building high-traffic portals, digital banking platforms, micro-frontends, and API-driven enterprise applications.",
              "knowsAbout": [
                "React", "Angular", "Next.js", "Nuxt.js", "Vue.js", "TypeScript", "JavaScript",
                "Java", "Spring Boot", "Apache Kafka", "Liferay DXP", "Keycloak",
                "Node.js", "REST APIs", "Docker", "Kubernetes",
                "MongoDB", "PostgreSQL", "Elasticsearch", "Redis", "Qlik Sense", "AI/RAG"
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <MusicProvider>
            <LoadingScreen />
            <PillNav />
            {children}
            <Footer />
            <DeferredChatBot />
            <MusicPlayer />
          </MusicProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
