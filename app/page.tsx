import type { Metadata } from "next";
import Portfolio from "@/components/portfolio";
import { HOMEPAGE_FAQS } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Developer & Digital Marketer Dubai | Stibin",
  },
  description:
    "Hire Stibin Augustine, a Dubai freelance Next.js web, WordPress & Flutter app developer and SEO, AEO, GEO, Google Ads & Meta Ads specialist.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Freelance Developer & Digital Marketer in Dubai | Stibin Augustine",
    description:
      "4+ years shipping Next.js web apps, Flutter iOS/Android mobile apps, AI integrations, #1 Google SEO rankings, and high-ROI Google & Meta Ads in Dubai, UAE.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Developer & Digital Marketer in Dubai | Stibin Augustine",
    description:
      "Freelance Next.js, WordPress & Flutter Developer and SEO / Digital Marketing Specialist in Dubai, UAE.",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Stibin Augustine | Freelance Developer & Digital Marketer in Dubai",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      inLanguage: "en-AE",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: HOMEPAGE_FAQS.map((faq) => ({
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Portfolio />
    </>
  );
}
