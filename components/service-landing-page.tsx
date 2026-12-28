import WhatsAppButton from "@/components/whatsapp-button";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import { SERVICE_PAGES, type ServicePageData } from "@/lib/service-pages";
import { AUTHOR } from "@/lib/site";

interface ServiceLandingPageProps {
  service: ServicePageData;
}

export default function ServiceLandingPage({ service }: ServiceLandingPageProps) {
  const otherServices = SERVICE_PAGES.filter((item) => item.slug !== service.slug);

  return (
    <div className="relative min-h-screen">
      <div className="bg-grid pointer-events-none fixed inset-0 -z-20" />

      <header className="sticky top-0 z-50 border-b border-(--border) bg-(--background)/90 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-5"
        >
          <Link href="/" className="font-bold tracking-tight text-(--foreground)">
            Stibin <span className="text-(--accent)">Augustine</span>
          </Link>
          <div className="hidden items-center gap-5 text-sm text-(--muted) md:flex">
            <Link href="/services" className="transition-colors hover:text-(--foreground)">
              Services
            </Link>
            <Link href="/#projects" className="transition-colors hover:text-(--foreground)">
              Portfolio
            </Link>
            <Link
              href="/digital-marketing"
              className="transition-colors hover:text-(--foreground)"
            >
              Digital Marketing
            </Link>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <WhatsAppButton />
            <Link href="/#contact" className="rounded-full bg-(--foreground) px-4 py-2 text-xs font-semibold text-(--background)">
              <span className="sm:hidden">Contact</span>
              <span className="hidden sm:inline">Discuss a project</span>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div className="absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="mx-auto max-w-5xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center justify-center gap-2 font-mono text-xs text-(--muted)"
            >
              <Link href="/" className="hover:text-(--foreground)">
                Home
              </Link>
              <span aria-hidden>/</span>
              <Link href="/services" className="hover:text-(--foreground)">
                Services
              </Link>
              <span aria-hidden>/</span>
              <span className="text-(--accent)">{service.shortTitle}</span>
            </nav>

            <div className="text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-(--accent)">
                {service.eyebrow}
              </p>
              <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-(--foreground) sm:text-6xl">
                {service.title}
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-(--muted) sm:text-lg">
                {service.description}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/#contact"
                  className="rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 px-6 py-3 text-sm font-bold text-slate-950"
                >
                  Get a project estimate
                </Link>
                <a
                  href={AUTHOR.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300 transition-colors hover:border-emerald-400"
                >
                  Chat on WhatsApp ↗
                </a>
                <Link
                  href="/#projects"
                  className="rounded-full border border-(--border) bg-(--surface)/70 px-6 py-3 text-sm font-semibold text-(--foreground)"
                >
                  View relevant work
                </Link>
              </div>
              <p className="mt-5 text-xs text-(--muted)">
                Based in Bur Dubai, Dubai, UAE · Available across the UAE and remotely worldwide
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
              Direct answer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
              What I can deliver
            </h2>
            <p className="mt-5 text-base leading-8 text-(--muted)">{service.summary}</p>
          </div>
          <aside className="card p-6" aria-label="Project outcomes">
            <h2 className="text-lg font-bold text-(--foreground)">Typical outcomes</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-(--muted)">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3">
                  <span className="text-cyan-400" aria-hidden>
                    ✓
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="border-y border-(--border) bg-(--surface)/35 px-5 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
              How I can help
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {service.capabilities.map((capability) => (
                <article key={capability.title} className="card h-full p-6">
                  <h3 className="text-lg font-bold text-(--foreground)">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-(--muted)">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
            Decision guide
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
            {service.comparison.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-(--muted)">
            {service.comparison.intro}
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-(--border) bg-(--surface)/60">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-(--border) bg-(--surface-2)/70">
                  <th className="p-4 font-mono text-xs font-semibold uppercase tracking-wider text-(--muted)">
                    Factor
                  </th>
                  <th className="p-4 font-semibold text-(--accent)">
                    {service.comparison.recommendedLabel}
                  </th>
                  <th className="p-4 font-semibold text-(--foreground)">
                    {service.comparison.alternativeLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-(--border)/70">
                {service.comparison.rows.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="p-4 font-semibold text-(--foreground)">
                      {row.criterion}
                    </th>
                    <td className="p-4 text-(--muted)">{row.recommended}</td>
                    <td className="p-4 text-(--muted)">{row.alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border-y border-(--border) bg-(--surface)/35 px-5 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
              Freelance engagement options
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
              Flexible ways to work together
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {service.engagementModels.map((model) => (
                <article key={model.name} className="card flex h-full flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
                      Typical timeline: {model.typicalTimeline}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-(--foreground)">{model.name}</h3>
                    <p className="mt-2 text-xs font-medium text-(--foreground)/85">
                      Best for: {model.bestFor}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-(--muted)">{model.scope}</p>
                  </div>
                  <Link
                    href="/#contact"
                    className="mt-5 inline-flex text-xs font-semibold text-(--accent) hover:underline"
                  >
                    Request scope for this option →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
                Delivery process
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
                A clear route from brief to launch
              </h2>
              <ol className="mt-8 space-y-6">
                {service.process.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-(--accent)">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-bold text-(--foreground)">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-(--muted)">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-6">
              <div className="card p-6 sm:p-8">
                <h2 className="text-xl font-bold text-(--foreground)">
                  Experience you can verify
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-(--muted)">
                  {service.proofPoints.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-cyan-400" aria-hidden>
                        ◆
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 font-mono text-xs font-semibold uppercase tracking-wider text-(--foreground)">
                  Tools &amp; technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.technologies.map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-base font-bold text-(--foreground)">
                  Related projects &amp; proof
                </h3>
                <div className="mt-4 space-y-3">
                  {service.relatedWork.map((work) => (
                    <Link
                      key={work.title}
                      href={work.href}
                      className="block rounded-xl border border-(--border) bg-(--surface-2)/50 p-4 transition-colors hover:border-cyan-400/40"
                    >
                      <span className="text-sm font-semibold text-(--foreground)">
                        {work.title} →
                      </span>
                      <span className="mt-1 block text-xs text-(--muted)">
                        {work.summary}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-(--border) bg-(--surface)/35 px-5 py-16" id="faq">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
              Questions answered
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--foreground)">
              Frequently asked questions
            </h2>
            <div className="mt-8 space-y-4">
              {service.faqs.map((faq) => (
                <details key={faq.question} className="card group p-5 open:border-cyan-400/35">
                  <summary className="cursor-pointer list-none font-semibold text-(--foreground)">
                    {faq.question}
                    <span className="float-right text-(--accent) group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 border-t border-(--border) pt-4 text-sm leading-7 text-(--muted)">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-(--foreground)">
            Explore related freelance services in Dubai
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`} className="card card-hover p-5">
                <span className="text-sm font-semibold text-(--foreground)">
                  {item.shortTitle}
                </span>
                <span className="mt-2 block text-xs text-(--accent)">View service →</span>
              </Link>
            ))}
          </div>
          <div className="mt-5">
            <Link
              href="/digital-marketing"
              className="text-sm font-semibold text-(--accent) hover:underline"
            >
              Digital marketing, Google Ads, Meta Ads &amp; case studies →
            </Link>
          </div>
        </section>

        <section className="px-5 pb-10 pt-4">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/10 via-indigo-500/10 to-fuchsia-500/10 p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold tracking-tight text-(--foreground)">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-(--muted)">
              Share your goal, current stage, and preferred timeline. I’ll recommend the simplest
              practical path and a realistic first scope.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex rounded-full bg-(--foreground) px-6 py-3 text-sm font-bold text-(--background)"
              >
                Contact Stibin
              </Link>
              <a
                href={AUTHOR.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
              >
                WhatsApp {AUTHOR.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
