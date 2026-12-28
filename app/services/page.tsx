import type { Metadata } from "next";
import WhatsAppButton from "@/components/whatsapp-button";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import { SERVICE_PAGES, SITE_URL } from "@/lib/service-pages";
import { AUTHOR, SITE_NAME } from "@/lib/site";

const pageUrl = `${SITE_URL}/services`;

export const metadata: Metadata = {
  title: { absolute: "Freelance Developer & SEO Services Dubai | Stibin" },
  description:
    "Explore freelance web, Next.js, WordPress, Flutter app, AI integration & SEO consultant services in Dubai by Stibin Augustine. Request a scope today.",
  keywords: [
    "freelance developer Dubai",
    "freelance web developer Dubai",
    "freelance app developer Dubai",
    "Next.js developer Dubai",
    "WordPress developer Dubai",
    "Flutter developer Dubai",
    "SEO freelancer Dubai",
    "AI developer Dubai",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Freelance Developer, AI & SEO Services in Dubai | Stibin Augustine",
    description:
      "Web, Next.js, WordPress, Flutter mobile apps, AI integrations, and technical SEO services for Dubai, UAE, and remote clients.",
    url: pageUrl,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Developer, AI & SEO Services in Dubai | Stibin Augustine",
    description:
      "Hire Stibin Augustine for Next.js, WordPress, Flutter apps, AI workflows, and technical SEO in Dubai, UAE.",
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        name: "Freelance developer, AI & SEO services in Dubai",
        itemListElement: [
          ...SERVICE_PAGES.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: `${SITE_URL}/services/${service.slug}`,
          })),
          {
            "@type": "ListItem",
            position: SERVICE_PAGES.length + 1,
            name: "Digital Marketing, SEO, AEO, GEO & Paid Ads in Dubai",
            url: `${SITE_URL}/digital-marketing`,
          },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="bg-grid pointer-events-none fixed inset-0 -z-20" />
      <header className="sticky top-0 z-50 border-b border-(--border) bg-(--background)/90 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between px-3 max-sm:py-3 sm:px-5"
        >
          <Link href="/" className="font-bold tracking-tight text-(--foreground)">
            Stibin <span className="text-(--accent)">Augustine</span>
          </Link>
          <div className="order-last flex w-full justify-center gap-5 pt-2 text-sm sm:order-none sm:w-auto sm:pt-0">
            <Link href="/#projects" className="text-(--muted) hover:text-(--foreground)">
              Portfolio
            </Link>
            <Link href="/digital-marketing" className="text-(--muted) hover:text-(--foreground)">
              Digital Marketing
            </Link>
          </div>
          <div className="flex items-center gap-2 text-sm sm:gap-4">
            <WhatsAppButton />
            <Link
              href="/#contact"
              className="rounded-full bg-(--foreground) px-4 py-2 text-xs font-semibold text-(--background)"
            >
              Contact
            </Link>
          </div>
        </nav>
      </header>
      <main>
        <section className="mx-auto max-w-5xl px-5 pb-14 pt-16 text-center sm:pt-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
            Bur Dubai · UAE &amp; Remote Worldwide
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-(--foreground) sm:text-6xl">
            Freelance developer, AI &amp; SEO services in Dubai
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-(--muted) sm:text-lg">
            Production engineering and search growth handled together—from fast Next.js and
            WordPress websites to cross-platform Flutter apps, AI integrations, and #1-ranked
            technical SEO campaigns.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 px-6 py-3 text-sm font-bold text-slate-950"
            >
              Discuss your project
            </Link>
            <a
              href={AUTHOR.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
            >
              WhatsApp {AUTHOR.phoneDisplay}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICE_PAGES.map((service) => (
              <article key={service.slug} className="card card-hover flex h-full flex-col p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
                  {service.eyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-(--foreground)">
                  {service.title}
                </h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-(--muted)">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.technologies.slice(0, 5).map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 text-sm font-semibold text-(--accent) hover:underline"
                >
                  Explore {service.shortTitle.toLowerCase()} →
                </Link>
              </article>
            ))}
            <article className="card card-hover flex h-full flex-col p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
                SEO · AEO · GEO · Paid media
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-(--foreground)">
                Digital Marketing in Dubai
              </h2>
              <p className="mt-4 flex-1 text-sm leading-7 text-(--muted)">
                Full-funnel digital growth: technical and on-page SEO, answer engine optimization,
                generative engine optimization, Google Ads, Meta Ads, and proven #1 Google ranking
                case studies.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Technical SEO", "Google Ads", "Meta Ads", "AEO & GEO", "CRO"].map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/digital-marketing"
                className="mt-6 text-sm font-semibold text-(--accent) hover:underline"
              >
                Explore digital marketing →
              </Link>
            </article>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-(--foreground)">
            Not sure which service fits?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-(--muted)">
            Share the business outcome you need. I can recommend the simplest suitable stack,
            realistic timeline, and clearest first scope.
          </p>
          <Link
            href="/#contact"
            className="mt-7 inline-flex rounded-full bg-(--foreground) px-6 py-3 text-sm font-bold text-(--background)"
          >
            Discuss your project
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
