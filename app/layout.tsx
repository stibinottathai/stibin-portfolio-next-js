import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ChatWidget from '@/components/chat-widget';
import { AUTHOR, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stibin Augustine | AI Engineer in Dubai",
    template: "%s | Stibin Augustine",
  },
  description:
    "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
  keywords: [
    "Stibin Augustine",
    "freelance full stack developer Dubai",
    "freelance web developer Dubai",
    "Next.js developer Dubai",
    "WordPress developer Dubai",
    "Flutter developer Dubai",
    "freelance app developer UAE",
    "AI developer Dubai",
    "AI Engineer Dubai",
    "AI Forward Deployed Engineer Dubai",
    "SEO freelancer Dubai",
    "digital marketing freelancer Dubai",
    "AEO GEO consultant Dubai",
    "Google Ads specialist Dubai",
    "Meta Ads specialist UAE",
  ],
  authors: [{ name: AUTHOR.name, url: SITE_URL }],
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Stibin Augustine | AI Engineer in Dubai",
    description:
      "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stibin Augustine | AI Engineer in Dubai",
    description:
      "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
    creator: "@stibinaugustine",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
    "geo.position": "25.26320;55.29720",
    ICBM: "25.26320, 55.29720",
  },
  verification: {
    google: "google729fcc3e471b4f22",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const rootStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR.name,
      givenName: AUTHOR.givenName,
      familyName: AUTHOR.familyName,
      jobTitle: AUTHOR.jobTitle,
      description:
        "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
      url: SITE_URL,
      image: `${SITE_URL}/icon-512.png`,
      email: `mailto:${AUTHOR.email}`,
      telephone: AUTHOR.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: AUTHOR.location.streetAddress,
        addressLocality: AUTHOR.location.addressLocality,
        addressRegion: AUTHOR.location.addressRegion,
        addressCountry: AUTHOR.location.addressCountry,
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      knowsAbout: [
        "AI Engineering",
        "Forward Deployed Engineering",
        "Retrieval-Augmented Generation",
        "LangChain",
        "Full-Stack Web Development",
        "Next.js",
        "React.js",
        "TypeScript",
        "Node.js",
        "WordPress",
        "Flutter",
        "Dart",
        "Mobile App Development",
        "Clean Architecture",
        "Firebase",
        "Supabase",
        "REST APIs",
        "AI Integrations",
        "OpenAI API",
        "Workflow Automation",
        "Technical SEO",
        "Local SEO Dubai",
        "Answer Engine Optimization (AEO)",
        "Generative Engine Optimization (GEO)",
        "Google Ads",
        "Meta Ads",
      ],
      sameAs: [...AUTHOR.sameAs],
      worksFor: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#business`,
        name: "Stibin Augustine — AI Engineering, Software Development & Digital Marketing",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Stibin Augustine — Freelance Web, App, AI & SEO Services Dubai",
      url: SITE_URL,
      image: `${SITE_URL}/icon-512.png`,
      telephone: AUTHOR.phone,
      email: AUTHOR.email,
      priceRange: "$$",
      founder: { "@id": `${SITE_URL}/#person` },
      address: {
        "@type": "PostalAddress",
        streetAddress: AUTHOR.location.streetAddress,
        addressLocality: AUTHOR.location.addressLocality,
        addressRegion: AUTHOR.location.addressRegion,
        addressCountry: AUTHOR.location.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.2632,
        longitude: 55.2972,
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "City", name: "Abu Dhabi" },
        { "@type": "City", name: "Sharjah" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [...AUTHOR.sameAs],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
      inLanguage: "en-AE",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(rootStructuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <div className="scroll-progress" aria-hidden="true" />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
