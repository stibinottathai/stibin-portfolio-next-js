import type { Metadata } from "next";
import DigitalMarketingView from "@/components/digital-marketing/digital-marketing-view";
import { MARKETING_FAQS } from "@/lib/marketing-content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const pageUrl = `${SITE_URL}/digital-marketing`;

export const metadata: Metadata = {
  title: { absolute: "Digital Marketing Freelancer Dubai | Stibin Augustine" },
  description:
    "Dubai digital marketing freelancer for technical SEO, local SEO, AEO, GEO, Google Ads, Meta Ads and conversion-focused websites. Based in Bur Dubai.",
  keywords: [
    "digital marketing freelancer Dubai",
    "freelance digital marketer UAE",
    "SEO freelancer Dubai",
    "SEO consultant UAE",
    "AEO expert Dubai",
    "GEO Generative Engine Optimization Dubai",
    "Google Ads specialist Dubai",
    "Meta Ads specialist UAE",
    "technical SEO consultant Dubai",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Digital Marketing Freelancer in Dubai | SEO, AEO, GEO & Paid Ads",
    description:
      "Strategic digital marketing, Google & Meta Ads, technical SEO (#1 Google rankings), and AEO/GEO optimization in Dubai, UAE.",
    url: pageUrl,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Freelancer in Dubai | SEO, AEO, GEO & Paid Ads",
    description:
      "Technical SEO (#1 Google rankings), AEO/GEO, Google Ads, Meta Ads & conversion engineering in Dubai, UAE.",
  },
};

export default function DigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Digital Marketing & SEO",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${pageUrl}/#service`,
        name: "Stibin Augustine — Digital Marketing, Paid Ads & SEO Services",
        url: pageUrl,
        description:
          "Strategic Digital Marketing, Google Ads, Meta Ads Management, Social Media Strategy, Technical SEO, AEO, and GEO optimization services combining marketing strategy with modern web engineering.",
        provider: {
          "@id": `${SITE_URL}/#person`,
        },
        areaServed: [
          {
            "@type": "Country",
            name: "United Arab Emirates",
          },
          {
            "@type": "City",
            name: "Dubai",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Marketing, Paid Ads & SEO Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Search Engine Optimization (SEO & #1 Rankings)",
                description:
                  "Technical SEO, On-page SEO, commercial intent keyword research, and search ranking execution.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Google Ads & PPC Campaign Management",
                description:
                  "Search Ads, Display campaigns, Performance Max, and high-conversion landing page funnels.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Meta Ads (Facebook & Instagram Advertising)",
                description:
                  "Audience targeting, lookalikes, creative split testing, and retargeting funnels.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Social Media Management & Strategy",
                description:
                  "Brand growth, content calendar scheduling, community engagement, and multi-channel distribution.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI & Generative Engine Optimization (GEO / AEO)",
                description:
                  "Optimizing digital presence and entity signals for Google AI Overviews, ChatGPT, Perplexity, and Gemini.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI Tools & Workflow Automation",
                description:
                  "Implementing AI agents, prompt engineering, and automated content and marketing workflows.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Full-Stack Website Development & Modernization",
                description:
                  "Next.js, React, and modern platform upgrades engineered for Core Web Vitals and search visibility.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        mainEntity: MARKETING_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <DigitalMarketingView />
    </>
  );
}
