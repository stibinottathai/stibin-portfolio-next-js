"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  loadCachedContent,
  DEFAULT_CONTENT,
  CORE_SERVICES,
  HOMEPAGE_FAQS,
  type PortfolioContent,
  type Project,
  type Certification,
} from "@/lib/content";
import { STRINGS, type UIStrings } from "@/lib/i18n";
import Reveal from "./reveal";
import SiteFooter from "./site-footer";

/* ------------------------------------------------------------------ */
/* Typing effect for hero roles                                        */
/* ------------------------------------------------------------------ */

function TypedRoles({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0] ?? "");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (roles.length === 0) return;
    const current = roles[roleIndex % roles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 0);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1),
          ),
        deleting ? 35 : 65,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles]);

  return (
    <span className="text-gradient font-semibold">
      {text}
      <span className="caret" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Theme + language toggles                                            */
/* ------------------------------------------------------------------ */

function SunIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setTheme(
        document.documentElement.dataset.theme === "light" ? "light" : "dark",
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable (private mode) — theme still applies this visit.
    }
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      suppressHydrationWarning
      className="group relative flex size-7.5 sm:size-8 items-center justify-center rounded-full border border-(--border) bg-(--surface-2)/80 text-(--muted) transition-all hover:border-cyan-400/50 hover:text-(--foreground) hover:scale-105 active:scale-95 dark:border-cyan-500/30 dark:bg-slate-900/90 dark:text-cyan-200 dark:hover:border-cyan-400 cursor-pointer"
    >
      <span className="sr-only">Toggle theme</span>
      {theme === null ? (
        <span className="size-2 rounded-full bg-(--muted)/40 animate-pulse" />
      ) : theme === "dark" ? (
        <SunIcon className="size-3.5 transition-transform duration-300 group-hover:rotate-45 text-amber-300" />
      ) : (
        <MoonIcon className="size-3.5 transition-transform duration-300 group-hover:-rotate-12 text-slate-700" />
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

function Nav({
  name,
  photoUrl,
  t,
}: {
  name: string;
  photoUrl: string;
  t: UIStrings;
}) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "#skills", label: t.nav.skills },
    { href: "#experience", label: t.nav.experience },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-(--border) bg-(--background)/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        {/* Brand / Profile */}
        <div className="flex items-center gap-3">
          <a href="#top" className="flex items-center gap-2.5 sm:gap-3 group">
            <span className="relative flex size-9 sm:size-10 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 via-indigo-400 to-fuchsia-400 p-[2px] transition-transform group-hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoUrl || "/avatar.svg"}
                alt={`Profile of ${name} — Full-Stack Developer & Digital Marketer in Dubai`}
                width={40}
                height={40}
                decoding="async"
                className="size-full rounded-full object-cover bg-(--surface)"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/avatar.svg";
                }}
              />
              <span className="absolute -bottom-0.5 -end-0.5 flex size-2.5 items-center justify-center rounded-full bg-(--surface)">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </span>
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-(--foreground) transition-all group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:via-indigo-300 group-hover:to-fuchsia-300">
                {name}
              </span>
              <span className="font-mono text-[9px] tracking-wider uppercase font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 dark:from-cyan-300 dark:via-indigo-300 dark:to-fuchsia-300">
                Full-Stack &amp; Digital Marketing · Dubai
              </span>
            </div>
          </a>
        </div>

        {/* Center Streamlined Desktop Nav Links (Floating Glass Pill) */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-(--border) bg-(--surface-2)/60 p-1 backdrop-blur dark:border-cyan-500/30 dark:bg-slate-900/85 dark:backdrop-blur-xl">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1 text-xs font-medium text-(--muted) transition-all hover:bg-(--surface) hover:text-(--foreground) dark:hover:bg-gradient-to-r dark:hover:from-cyan-500/20 dark:hover:to-indigo-500/20 dark:hover:text-cyan-200 dark:hover:border dark:hover:border-cyan-400/30"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/digital-marketing"
            className="inline-flex items-center gap-1.5 rounded-full border border-(--border) bg-(--chip-bg) px-3.5 py-1.5 font-mono text-[11px] font-medium text-(--muted) transition-all hover:border-cyan-400 hover:text-(--foreground) dark:border-cyan-500/40 dark:bg-cyan-950/40 dark:text-cyan-200 dark:hover:border-cyan-300"
          >
            <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Marketing &amp; SEO →
          </Link>

          <ThemeToggle />

          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 px-4.5 py-1.5 text-xs font-semibold text-slate-950 transition-all hover:scale-[1.04]"
          >
            {t.nav.hireMe}
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="flex size-9 items-center justify-center rounded-lg border border-(--border) bg-(--card-bg) text-(--foreground) dark:border-cyan-500/40 dark:bg-slate-900/80 dark:text-cyan-200"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            <span className="text-base">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="border-t border-(--border) bg-(--background)/95 px-5 py-4 backdrop-blur-xl md:hidden animate-in slide-in-from-top-2 duration-200 dark:bg-slate-950/95 dark:border-cyan-500/25">
          <div className="flex flex-col space-y-2.5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-(--muted) transition-colors hover:text-(--foreground) dark:hover:text-cyan-300"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-(--border) dark:border-cyan-500/20 flex flex-col gap-2.5">
              <Link
                href="/digital-marketing"
                onClick={() => setOpen(false)}
                className="text-xs font-medium text-(--accent)"
              >
                ✦ Digital Marketing &amp; SEO Services →
              </Link>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="w-full text-center rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 py-2 text-xs font-semibold text-slate-950"
              >
                {t.nav.hireMe}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal direction="up" className="mb-6 sm:mb-8">
      <div className="relative">
        <p className="mb-1.5 font-mono text-xs font-semibold tracking-[0.25em] text-(--accent) uppercase flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {kicker}
        </p>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-(--foreground)">
          {title}
        </h2>
        <div className="mt-3 h-[2px] w-12 bg-gradient-to-r from-cyan-400 via-indigo-500 to-transparent rounded-full" />
      </div>
    </Reveal>
  );
}

function Hero({ content, t }: { content: PortfolioContent; t: UIStrings }) {
  const { hero } = content;
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14">
      {/* Aurora background */}
      <div className="absolute inset-0 -z-10">
        <div className="aurora absolute -top-20 left-[10%] size-[420px] bg-cyan-500/60" />
        <div
          className="aurora absolute top-40 right-[5%] size-[380px] bg-indigo-500/60"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="aurora absolute -bottom-32 left-[40%] size-[350px] bg-fuchsia-500/40"
          style={{ animationDelay: "-9s" }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 lg:grid-cols-[1fr_auto] lg:gap-14">
        <div>
          <Reveal eager>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {hero.availability}
            </span>
          </Reveal>

          <Reveal eager>
            <h1 className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              <span>{t.hero.greeting} </span>
              <span className="text-gradient">{hero.name}</span>
            </h1>
            <p className="mt-3 font-mono text-xs sm:text-sm font-semibold tracking-wide text-(--accent)">
              Freelance Full-Stack Web Developer · Flutter App Engineer · SEO &amp; Digital Marketer in Dubai, UAE
            </p>
          </Reveal>

          <Reveal eager>
            <p className="mt-5 text-xl text-(--muted) sm:text-2xl">
              <TypedRoles roles={hero.roles} />
            </p>
          </Reveal>

          <Reveal eager>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-(--muted) sm:text-lg">
              {hero.tagline}
            </p>
          </Reveal>

          <Reveal eager>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.03]"
              >
                {t.hero.viewWork}
              </a>
              <a
                href="#contact"
                className="rounded-full border border-(--border) px-7 py-3 text-sm font-semibold transition-colors hover:border-cyan-400/40 hover:text-(--accent)"
              >
                {t.hero.getInTouch}
              </a>
              {hero.resumeUrl && (
                <a
                  href={hero.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-(--muted) underline-offset-4 hover:text-(--foreground) hover:underline"
                >
                  {t.hero.downloadCV}
                </a>
              )}
            </div>
          </Reveal>

          <Reveal eager>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-(--muted)">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden>📍</span> {hero.location}
              </span>
              <a
                href={`mailto:${hero.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-(--accent)"
              >
                <span aria-hidden>✉️</span> {hero.email}
              </a>
              <a
                href={`tel:${hero.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-(--accent)"
              >
                <span aria-hidden>📞</span> {hero.phone}
              </a>
            </div>
          </Reveal>
        </div>

        {hero.photoUrl && (
          <Reveal eager className="hidden lg:block">
            <div className="group relative w-80">
              <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-br from-cyan-400 via-indigo-400 to-fuchsia-400 opacity-50 blur-xl transition-opacity duration-500 group-hover:opacity-80" />
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-cyan-400 via-indigo-400 to-fuchsia-400 opacity-70" />
              {/* eslint-disable-next-line @next/next/no-img-element -- src can be a data URI or any external host set from the admin panel */}
              <img
                src={hero.photoUrl}
                alt={`${hero.name} — Full-Stack Developer and Digital Marketer in Dubai, UAE`}
                width={320}
                height={400}
                loading="lazy"
                decoding="async"
                className="relative aspect-4/5 w-full rounded-[2rem] object-cover"
              />
              <span className="absolute -end-3 -bottom-4 rounded-xl border border-(--border) bg-(--surface-2)/95 px-4 py-2 font-mono text-xs text-(--accent) shadow-lg backdrop-blur">
                {hero.headline}
              </span>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function AboutSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  const { about } = content;
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14">
      <SectionHeading
        kicker={t.sections.aboutKicker}
        title={t.sections.aboutTitle}
      />
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal direction="left" className="lg:col-span-3">
          <p className="text-base leading-relaxed text-(--muted) sm:text-lg">
            {about.summary}
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {about.stats.map((s, i) => (
            <Reveal key={i} direction="scale" delay={i * 90}>
              <div className="card card-hover flex flex-col items-center justify-center p-5 text-center h-full">
                <p className="text-gradient text-3xl font-bold">{s.value}</p>
                <p className="mt-1.5 text-xs leading-snug text-(--muted)">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ t }: { t: UIStrings }) {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14">
      <SectionHeading
        kicker={t.sections.servicesKicker}
        title={t.sections.servicesTitle}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {CORE_SERVICES.map((srv, i) => (
          <Reveal key={srv.id} delay={i * 90}>
            <div className="card card-hover flex h-full flex-col p-6 sm:p-7 justify-between">
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold text-(--accent) uppercase tracking-wider">
                    {srv.category}
                  </span>
                  <span className="rounded-full bg-(--chip-bg) px-2.5 py-0.5 font-mono text-[10px] text-(--muted) border border-(--border)">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-(--foreground)">
                  {srv.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-(--muted)">
                  {srv.description}
                </p>

                <div className="mt-5 space-y-2">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-(--foreground)/80">
                    Key Deliverables:
                  </p>
                  <ul className="space-y-1.5 text-xs text-(--muted)">
                    {srv.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-0.5">✔</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-(--border)/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {srv.tech.map((t) => (
                    <span key={t} className="chip !px-2.5 !py-1 !text-[0.68rem]">
                      {t}
                    </span>
                  ))}
                </div>
                {srv.link && (
                  <Link
                    href={srv.link}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-(--accent) hover:underline"
                  >
                    {srv.linkText || "Learn More →"}
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-cyan-500/20 bg-(--surface-2)/40">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              Looking for a specific freelance specialist in Dubai?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { href: "/services/web-developer-dubai", label: "Web Developer Dubai" },
                { href: "/services/nextjs-developer-dubai", label: "Next.js Developer" },
                { href: "/services/wordpress-developer-dubai", label: "WordPress Developer" },
                { href: "/services/app-developer-dubai", label: "App Developer Dubai" },
                { href: "/services/flutter-developer-dubai", label: "Flutter Developer" },
                { href: "/services/seo-freelancer-dubai", label: "SEO Consultant Dubai" },
                { href: "/services/ai-developer-dubai", label: "AI Developer Dubai" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:border-cyan-400/50 hover:text-(--foreground) transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-(--accent) hover:bg-cyan-400/20 transition-colors text-center"
          >
            All Services →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

const SKILL_ICONS = ["📱", "🌐", "🗄️", "🛠️", "⚡", "🎯"];

function SkillsSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14">
      <SectionHeading
        kicker={t.sections.skillsKicker}
        title={t.sections.skillsTitle}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {content.skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 80}>
            <div className="card card-hover h-full p-6">
              <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold">
                <span aria-hidden>{SKILL_ICONS[i % SKILL_ICONS.length]}</span>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-cyan-500/20 bg-(--surface-2)/40">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              Looking for a specific freelance specialist in Dubai?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { href: "/services/web-developer-dubai", label: "Web Developer Dubai" },
                { href: "/services/nextjs-developer-dubai", label: "Next.js Developer" },
                { href: "/services/wordpress-developer-dubai", label: "WordPress Developer" },
                { href: "/services/app-developer-dubai", label: "App Developer Dubai" },
                { href: "/services/flutter-developer-dubai", label: "Flutter Developer" },
                { href: "/services/seo-freelancer-dubai", label: "SEO Consultant Dubai" },
                { href: "/services/ai-developer-dubai", label: "AI Developer Dubai" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:border-cyan-400/50 hover:text-(--foreground) transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-(--accent) hover:bg-cyan-400/20 transition-colors text-center"
          >
            All Services →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function ExperienceSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14"
    >
      <SectionHeading
        kicker={t.sections.experienceKicker}
        title={t.sections.experienceTitle}
      />
      <div className="relative ms-2 space-y-10 border-s border-(--border) ps-8 sm:ms-4 sm:ps-12">
        {content.experience.map((job, i) => (
          <Reveal key={i} direction="left" delay={i * 90}>
            <div className="relative">
              <span className="absolute top-1.5 -start-[41px] flex size-4 items-center justify-center sm:-start-[57px]">
                <span className="size-3 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-400 ring-4 ring-cyan-400/15" />
              </span>
              <div className="card card-hover p-6 sm:p-7">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-(--accent)">
                      {job.company}
                    </p>
                  </div>
                  <div className="text-end text-xs text-(--muted)">
                    <p className="font-mono">{job.period}</p>
                    <p className="mt-0.5">{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {job.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-(--muted)"
                    >
                      <span className="mt-1 text-(--accent)" aria-hidden>
                        ▹
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-cyan-500/20 bg-(--surface-2)/40">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              Looking for a specific freelance specialist in Dubai?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { href: "/services/web-developer-dubai", label: "Web Developer Dubai" },
                { href: "/services/nextjs-developer-dubai", label: "Next.js Developer" },
                { href: "/services/wordpress-developer-dubai", label: "WordPress Developer" },
                { href: "/services/app-developer-dubai", label: "App Developer Dubai" },
                { href: "/services/flutter-developer-dubai", label: "Flutter Developer" },
                { href: "/services/seo-freelancer-dubai", label: "SEO Consultant Dubai" },
                { href: "/services/ai-developer-dubai", label: "AI Developer Dubai" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:border-cyan-400/50 hover:text-(--foreground) transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-(--accent) hover:bg-cyan-400/20 transition-colors text-center"
          >
            All Services →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function ProjectCard({
  project,
  delay,
  t,
}: {
  project: Project;
  delay: number;
  t: UIStrings;
}) {
  const inner = (
    <div className="card card-hover flex h-full flex-col p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className={`rounded-md px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide uppercase ${
            project.category === "Mobile"
              ? "bg-indigo-400/10 text-indigo-700 dark:text-indigo-300"
              : "bg-cyan-400/10 text-cyan-700 dark:text-cyan-300"
          }`}
        >
          {project.category === "Mobile" ? t.projects.mobile : t.projects.web}
        </span>
        <span className="text-xs text-(--muted)">{project.tag}</span>
      </div>
      <h3 className="text-base font-semibold">
        {project.title}
        {project.link && (
          <span className="ms-1.5 text-(--accent)" aria-hidden>
            ↗
          </span>
        )}
      </h3>
      <p className="mt-2.5 grow text-sm leading-relaxed text-(--muted)">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <span key={tech} className="chip !px-2.5 !py-1 !text-[0.68rem]">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <Reveal direction="scale" delay={delay} className="h-full">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="block h-full"
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </Reveal>
  );
}

function ProjectsSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  const [filter, setFilter] = useState<"All" | "Mobile" | "Web">("All");

  const projects = useMemo(() => {
    const list =
      filter === "All"
        ? content.projects
        : content.projects.filter((p) => p.category === filter);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [content.projects, filter]);

  const filterLabels: Record<"All" | "Mobile" | "Web", string> = {
    All: t.projects.all,
    Mobile: t.projects.mobile,
    Web: t.projects.web,
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14"
    >
      <SectionHeading
        kicker={t.sections.projectsKicker}
        title={t.sections.projectsTitle}
      />

      <Reveal>
        <div className="mb-6 sm:mb-8 flex gap-2">
          {(["All", "Mobile", "Web"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-(--foreground) text-(--background)"
                  : "border border-(--border) text-(--muted) hover:text-(--foreground)"
              }`}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} delay={(i % 3) * 80} t={t} />
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-cyan-500/20 bg-(--surface-2)/40">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              Looking for a specific freelance specialist in Dubai?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { href: "/services/web-developer-dubai", label: "Web Developer Dubai" },
                { href: "/services/nextjs-developer-dubai", label: "Next.js Developer" },
                { href: "/services/wordpress-developer-dubai", label: "WordPress Developer" },
                { href: "/services/app-developer-dubai", label: "App Developer Dubai" },
                { href: "/services/flutter-developer-dubai", label: "Flutter Developer" },
                { href: "/services/seo-freelancer-dubai", label: "SEO Consultant Dubai" },
                { href: "/services/ai-developer-dubai", label: "AI Developer Dubai" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:border-cyan-400/50 hover:text-(--foreground) transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-(--accent) hover:bg-cyan-400/20 transition-colors text-center"
          >
            All Services →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function CertificationsSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const certifications =
    content?.certifications && content.certifications.length > 0
      ? content.certifications
      : DEFAULT_CONTENT.certifications;

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14"
    >
      <SectionHeading
        kicker={t.sections.certificationsKicker}
        title={t.sections.certificationsTitle}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title + i} delay={(i % 3) * 80}>
            <div className="card card-hover group flex h-full flex-col justify-between p-6 relative overflow-hidden border border-(--border)/80 hover:border-cyan-400/50">
              {/* Card ambient aura */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-500/[0.04] via-transparent to-indigo-500/[0.04] opacity-60 transition-opacity group-hover:opacity-100" />

              <div>
                {/* Header row: Badge / Issuer & Date */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {cert.badge || "Verified Credential"}
                  </span>
                  <span className="font-mono text-[11px] text-(--muted)">
                    {cert.issueDate}
                  </span>
                </div>

                {/* Badge Image if present */}
                {cert.badgeUrl && (
                  <div
                    onClick={() => cert.certificateUrl && setSelectedCert(cert)}
                    className={`mb-4 flex items-center justify-center p-3 rounded-xl bg-(--surface-2)/60 border border-(--border)/60 group-hover:border-cyan-400/30 transition-colors ${
                      cert.certificateUrl ? "cursor-pointer" : ""
                    }`}
                    title={cert.certificateUrl ? "Click to view full certificate" : undefined}
                  >
                    {cert.badgeUrl.startsWith("/") ? (
                      <Image
                        src={cert.badgeUrl}
                        alt={`${cert.title} Badge — Stibin Augustine`}
                        width={818}
                        height={1024}
                        sizes="(max-width: 640px) 90px, 102px"
                        className="h-28 sm:h-32 w-auto object-contain transition-transform group-hover:scale-105 duration-300 drop-shadow-md"
                      />
                    ) : (
                      // Admin-managed remote and data URLs cannot use the allow-listed optimizer.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={cert.badgeUrl}
                        alt={`${cert.title} Badge — Stibin Augustine`}
                        width={818}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        className="h-28 sm:h-32 w-auto object-contain transition-transform group-hover:scale-105 duration-300 drop-shadow-md"
                      />
                    )}
                  </div>
                )}

                {/* Title */}
                <h3 className="text-base font-bold tracking-tight text-(--foreground) transition-colors group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="mt-1 font-mono text-xs font-semibold text-(--accent)">
                  {cert.issuer}
                </p>

                {/* Description */}
                {cert.description && (
                  <p className="mt-2.5 text-xs leading-relaxed text-(--muted)">
                    {cert.description}
                  </p>
                )}

                {/* Skills Chips */}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="chip !px-2.5 !py-0.5 !text-[0.68rem] bg-(--chip-bg) border-(--border)/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer: Credential ID / Verification Link / Certificate Preview */}
              <div className="mt-5 pt-4 border-t border-(--border)/60 flex items-center justify-between gap-2 text-xs">
                {cert.credentialId ? (
                  <span className="font-mono text-[10px] text-(--muted) tracking-wider">
                    ID: {cert.credentialId}
                  </span>
                ) : (
                  <span />
                )}

                {cert.certificateUrl ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-(--accent) hover:underline cursor-pointer"
                  >
                    <span>View Certificate</span>
                    <span aria-hidden>↗</span>
                  </button>
                ) : cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-(--accent) hover:underline"
                  >
                    <span>Verify</span>
                    <span aria-hidden>↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Certificate Modal Lightbox */}
      {selectedCert && selectedCert.certificateUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-3xl w-full card p-5 sm:p-6 bg-(--surface) border-cyan-400/40 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-(--border)">
              <div>
                <span className="font-mono text-[10px] font-bold text-(--accent) uppercase tracking-wider">
                  Verified Certificate · {selectedCert.issuer}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-(--foreground)">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="flex size-8 items-center justify-center rounded-full bg-(--surface-2) border border-(--border) text-(--muted) hover:text-(--foreground) hover:border-cyan-400 cursor-pointer"
                aria-label="Close certificate preview"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-(--border)/80 bg-slate-950/30 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedCert.certificateUrl}
                alt={`${selectedCert.title} Official Certificate — Stibin Augustine`}
                width={1600}
                height={1200}
                decoding="async"
                className="w-full h-auto object-contain max-h-[70vh] rounded-lg shadow-lg"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-mono text-(--muted)">
                Recipient: <strong className="text-(--foreground)">Stibin Augustine</strong> · {selectedCert.issueDate}
              </span>
              <a
                href={selectedCert.certificateUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-4 py-1.5 font-semibold text-slate-950 transition-transform hover:scale-105"
              >
                <span>Open Full Image ↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function EducationSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14"
    >
      <SectionHeading
        kicker={t.sections.educationKicker}
        title={t.sections.educationTitle}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {content.education.map((edu, i) => (
          <Reveal key={i} delay={i * 90}>
            <div className="card card-hover h-full p-6">
              <p className="font-mono text-xs text-(--accent)">{edu.period}</p>
              <h3 className="mt-2 text-lg font-semibold">{edu.school}</h3>
              <p className="mt-1 text-sm text-(--muted)">{edu.degree}</p>
              {edu.details && (
                <p className="mt-3 text-xs leading-relaxed text-(--muted)">
                  {edu.details}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 border-cyan-500/20 bg-(--surface-2)/40">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              Looking for a specific freelance specialist in Dubai?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { href: "/services/web-developer-dubai", label: "Web Developer Dubai" },
                { href: "/services/nextjs-developer-dubai", label: "Next.js Developer" },
                { href: "/services/wordpress-developer-dubai", label: "WordPress Developer" },
                { href: "/services/app-developer-dubai", label: "App Developer Dubai" },
                { href: "/services/flutter-developer-dubai", label: "Flutter Developer" },
                { href: "/services/seo-freelancer-dubai", label: "SEO Consultant Dubai" },
                { href: "/services/ai-developer-dubai", label: "AI Developer Dubai" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="chip hover:border-cyan-400/50 hover:text-(--foreground) transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/services"
            className="shrink-0 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-(--accent) hover:bg-cyan-400/20 transition-colors text-center"
          >
            All Services →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function ContactForm({ t }: { t: UIStrings }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setState("sending");
    try {
      const { sendMessage } = await import("@/lib/messages");
      await sendMessage(form);
      setState("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/5 p-8 text-center">
        <p className="text-4xl" aria-hidden>
          ✅
        </p>
        <h3 className="mt-4 text-lg font-semibold">{t.contact.sentTitle}</h3>
        <p className="mt-2 text-sm text-(--muted)">{t.contact.sentBody}</p>
        <button
          onClick={() => setState("idle")}
          className="mt-6 text-xs font-medium text-(--accent) hover:underline"
        >
          {t.contact.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="contact-name">
            {t.contact.yourName}
          </label>
          <input
            id="contact-name"
            className="input"
            value={form.name}
            required
            maxLength={100}
            placeholder={t.contact.namePlaceholder}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            suppressHydrationWarning
          />
        </div>
        <div>
          <label className="label" htmlFor="contact-email">
            {t.contact.yourEmail}
          </label>
          <input
            id="contact-email"
            className="input"
            type="email"
            value={form.email}
            required
            maxLength={200}
            placeholder={t.contact.emailPlaceholder}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            suppressHydrationWarning
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="contact-message">
          {t.contact.message}
        </label>
        <textarea
          id="contact-message"
          className="input resize-y leading-relaxed"
          rows={5}
          value={form.message}
          required
          maxLength={3000}
          placeholder={t.contact.messagePlaceholder}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          suppressHydrationWarning
        />
      </div>
      {state === "error" && (
        <p className="text-xs text-red-600 dark:text-red-300">
          {t.contact.error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        suppressHydrationWarning
        className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.02] disabled:opacity-50"
      >
        {state === "sending" ? t.contact.sending : t.contact.send}
      </button>
    </form>
  );
}

function ContactSection({
  content,
  t,
}: {
  content: PortfolioContent;
  t: UIStrings;
}) {
  const { hero, socials } = content;
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <Reveal direction="scale">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-[0.25em] text-(--accent) uppercase">
                  {t.sections.contactKicker}
                </p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {t.contact.titleA}{" "}
                  <span className="text-gradient">{t.contact.titleB}</span>
                </h2>
                <p className="mt-5 text-(--muted)">
                  {t.contact.lead(hero.location.split(",")[0])}
                </p>
                <div className="mt-8 space-y-3 text-sm">
                  <a
                    href={`mailto:${hero.email}`}
                    className="flex items-center gap-3 text-(--muted) transition-colors hover:text-(--accent)"
                  >
                    <span aria-hidden>✉️</span> {hero.email}
                  </a>
                  <a
                    href={`tel:${hero.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-(--muted) transition-colors hover:text-(--accent)"
                  >
                    <span aria-hidden>📞</span> {hero.phone}
                  </a>
                  <p className="flex items-center gap-3 text-(--muted)">
                    <span aria-hidden>📍</span> {hero.location}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target={s.url.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="text-sm text-(--muted) underline-offset-4 transition-colors hover:text-(--accent) hover:underline"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
              <ContactForm t={t} />
            </div>
          </div>
        </Reveal>
      </div>

      <SiteFooter variant="main" />
    </section>
  );
}

function AEOFAQSection({ t }: { t: UIStrings }) {
  const [isSectionOpen, setIsSectionOpen] = useState<boolean>(true);
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]);

  const toggleQuestion = (i: number) => {
    setOpenIndices((prev) =>
      prev.includes(i) ? prev.filter((idx) => idx !== i) : [...prev, i],
    );
  };

  const toggleAllQuestions = () => {
    if (openIndices.length === HOMEPAGE_FAQS.length) {
      setOpenIndices([]);
    } else {
      setOpenIndices(HOMEPAGE_FAQS.map((_, idx) => idx));
    }
  };

  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:py-14">

      {/* Expandable Section Header Card */}
      <Reveal>
        <div
          onClick={() => setIsSectionOpen((prev) => !prev)}
          className="card card-hover group relative overflow-hidden p-6 sm:p-8 cursor-pointer border border-cyan-500/30 bg-(--surface-2)/60 backdrop-blur-md transition-all duration-300 hover:border-cyan-400"
          role="button"
          tabIndex={0}
          aria-expanded={isSectionOpen}
          aria-controls="faq-content-container"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsSectionOpen((prev) => !prev);
            }
          }}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500/10 via-transparent to-indigo-500/10 opacity-50 transition-opacity group-hover:opacity-100" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.25em] text-(--accent) uppercase">
                  {t.sections.faqKicker}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                  <span className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  {HOMEPAGE_FAQS.length} Q&amp;As
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--foreground)">
                {t.sections.faqTitle}
              </h2>
              <p className="text-xs sm:text-sm text-(--muted) max-w-2xl">
                Click to expand direct answers regarding services, technology stack, project workflows, Dubai local consulting, and remote availability.
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <span className="hidden sm:inline-block font-mono text-xs font-semibold text-cyan-300 group-hover:underline">
                {isSectionOpen ? "Collapse Section" : "Expand Section"}
              </span>
              <div
                className={`flex size-11 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300 font-mono text-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-cyan-400 group-hover:text-slate-950 ${
                  isSectionOpen ? "rotate-180 bg-cyan-400 text-slate-950" : ""
                }`}
              >
                ↓
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Expandable Section Body */}
      {isSectionOpen && (
        <div id="faq-content-container" className="mt-8 animate-in fade-in slide-in-from-top-3 duration-300">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Context Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="card p-6 border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 via-transparent to-indigo-500/5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-(--accent) uppercase tracking-wider mb-2">
                  <span className="size-2 rounded-full bg-cyan-400 animate-pulse" />
                  Help &amp; Overview
                </span>
                <h3 className="text-lg font-bold text-(--foreground)">
                  Clear answers for clients &amp; partners
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-(--muted) leading-relaxed">
                  Concise information to help you quickly understand my workflow, technical expertise, and how we can collaborate on your next project.
                </p>

                {/* Quick Expand Controls */}
                <div className="mt-5 pt-4 border-t border-(--border)/80 flex flex-col gap-2.5">
                  <button
                    onClick={toggleAllQuestions}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-mono text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-400/20 hover:border-cyan-400/50 cursor-pointer"
                  >
                    <span>
                      {openIndices.length === HOMEPAGE_FAQS.length
                        ? "Collapse All Answers ↑"
                        : "Expand All Answers ↓"}
                    </span>
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-(--accent) hover:underline pt-1 text-center"
                  >
                    Have a custom question? Contact directly →
                  </a>
                </div>
              </div>
            </div>

            {/* Right Expandable Accordion List */}
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center justify-between pb-1 px-1">
                <span className="font-mono text-xs text-(--muted)">
                  Showing all {HOMEPAGE_FAQS.length} Questions
                </span>
                <button
                  onClick={toggleAllQuestions}
                  className="text-xs font-medium text-(--accent) hover:underline cursor-pointer"
                >
                  {openIndices.length === HOMEPAGE_FAQS.length ? "Collapse All" : "Expand All"}
                </button>
              </div>

              {HOMEPAGE_FAQS.map((faq, i) => {
                const isOpen = openIndices.includes(i);
                return (
                  <div
                    key={i}
                    className={`card overflow-hidden border transition-all duration-200 ${
                      isOpen
                        ? "border-cyan-400/50 bg-(--surface-2)/60 shadow-md shadow-cyan-500/5"
                        : "border-(--border)/80 hover:border-cyan-400/40 bg-(--card-bg)"
                    }`}
                  >
                    <button
                      onClick={() => toggleQuestion(i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-start cursor-pointer transition-colors"
                    >
                      <span className="flex items-center gap-3 font-semibold text-sm sm:text-base text-(--foreground)">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isOpen ? "text-cyan-400 font-bold" : "text-(--accent)"
                          }`}
                        >
                          Q{i + 1}.
                        </span>
                        {faq.question}
                      </span>
                      <span
                        className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-mono transition-all duration-200 ${
                          isOpen
                            ? "rotate-180 bg-cyan-400 text-slate-950 border-cyan-400 font-bold"
                            : "border-(--border) text-(--muted) hover:border-cyan-400/40"
                        }`}
                      >
                        ↓
                      </span>
                    </button>
                    <div
                      className={`px-5 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-(--muted) border-t border-(--border)/50 bg-(--surface-2)/40 ${
                        isOpen ? "animate-in fade-in slide-in-from-top-1 duration-200" : "hidden"
                      }`}
                    >
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                );
              })}

              <div className="pt-3 text-center">
                <button
                  onClick={() => setIsSectionOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-(--muted) hover:text-(--foreground) hover:underline cursor-pointer"
                >
                  <span>Collapse FAQ Section ↑</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function GEOEntitySummarySection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-6">
      <Reveal>
        <div className="card relative overflow-hidden p-6 sm:p-8 border border-cyan-500/20 bg-(--surface-2)/40 backdrop-blur-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-(--border)/70 pb-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400" />
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-(--foreground)">
                Professional Entity &amp; Verified Summary
              </h2>
            </div>
            <span className="font-mono text-[10px] text-(--accent) rounded-full bg-cyan-500/10 px-2.5 py-0.5 border border-cyan-500/20">
              Dubai, UAE &amp; Global Availability
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            <div>
              <p className="font-mono text-[11px] font-semibold text-(--accent) uppercase">
                Identity &amp; Title
              </p>
              <p className="mt-1 font-semibold text-(--foreground)">Stibin Augustine</p>
              <p className="text-(--muted) mt-0.5">
                Full-Stack Developer &amp; Digital Marketing Specialist
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold text-(--accent) uppercase">
                Location &amp; Scope
              </p>
              <p className="mt-1 font-semibold text-(--foreground)">Bur Dubai, Dubai, UAE</p>
              <p className="text-(--muted) mt-0.5">
                On-site UAE roles/consulting + Remote global clients
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold text-(--accent) uppercase">
                Engineering Stack
              </p>
              <p className="mt-1 font-semibold text-(--foreground)">Next.js, React, Flutter, TypeScript</p>
              <p className="text-(--muted) mt-0.5">
                Node.js, Dart, Firebase, Supabase, AI APIs &amp; Automations
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold text-(--accent) uppercase">
                Search &amp; Growth
              </p>
              <p className="mt-1 font-semibold text-(--foreground)">SEO, AEO, GEO &amp; PPC Ads</p>
              <p className="text-(--muted) mt-0.5">
                Google Ads, Meta Ads, Proven #1 Google Organic Rankings
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  // Initialize with DEFAULT_CONTENT so Next.js SSR renders complete HTML for search engines and AI bots!
  const [content, setContent] = useState<PortfolioContent>(DEFAULT_CONTENT);

  useEffect(() => {
    const cached = loadCachedContent();
    if (cached) queueMicrotask(() => setContent(cached));

    let unsubscribeContent: (() => void) | undefined;
    let cancelled = false;

    // Keep Firebase and Analytics out of the critical rendering path. The
    // static HTML is complete; live CMS updates can safely connect afterward.
    const timer = window.setTimeout(async () => {
      const [{ subscribeContent }, { initAnalytics }] = await Promise.all([
        import("@/lib/content-store"),
        import("@/lib/firebase"),
      ]);
      if (cancelled) return;
      unsubscribeContent = subscribeContent(setContent);
      void initAnalytics();
    }, 10000);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      unsubscribeContent?.();
    };
  }, []);

  const t = STRINGS.en;

  return (
    <div className="relative">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-20" />
      <Nav
        name={content.hero.name}
        photoUrl={content.hero.photoUrl}
        t={t}
      />
      <main>
        <Hero content={content} t={t} />
        <AboutSection content={content} t={t} />
        <ServicesSection t={t} />
        <SkillsSection content={content} t={t} />
        <ExperienceSection content={content} t={t} />
        <ProjectsSection content={content} t={t} />
        <CertificationsSection content={content} t={t} />
        <EducationSection content={content} t={t} />
        <GEOEntitySummarySection />
        <AEOFAQSection t={t} />
        <ContactSection content={content} t={t} />
      </main>
    </div>
  );
}
