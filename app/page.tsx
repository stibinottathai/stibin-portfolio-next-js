import type { Metadata } from "next";
import Portfolio from "@/components/portfolio";
import { HOMEPAGE_FAQS } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Stibin Augustine | AI Engineer in Dubai",
  },
  description:
    "Stibin Augustine is an AI Engineer and AI Forward Deployed Engineer in Dubai building document assistants, web platforms and Flutter apps.",
  alternates: {
    canonical: SITE_URL,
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
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: "Stibin Augustine | AI Engineer & AI Forward Deployed Engineer in Dubai",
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
