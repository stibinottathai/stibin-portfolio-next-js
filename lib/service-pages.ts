import { SITE_URL } from "@/lib/site";

export { SITE_URL };

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceComparisonRow {
  criterion: string;
  recommended: string;
  alternative: string;
}

export interface ServiceEngagementModel {
  name: string;
  bestFor: string;
  scope: string;
  typicalTimeline: string;
}

export interface ServiceRelatedWork {
  title: string;
  summary: string;
  href: string;
}

export interface ServicePageData {
  slug: string;
  lastModified: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  summary: string;
  keywords: string[];
  outcomes: string[];
  capabilities: Array<{
    title: string;
    description: string;
  }>;
  comparison: {
    heading: string;
    intro: string;
    recommendedLabel: string;
    alternativeLabel: string;
    rows: ServiceComparisonRow[];
  };
  engagementModels: ServiceEngagementModel[];
  process: Array<{
    title: string;
    description: string;
  }>;
  technologies: string[];
  proofPoints: string[];
  relatedWork: ServiceRelatedWork[];
  faqs: ServiceFaq[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "web-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "Freelance web development · Dubai, UAE",
    title: "Freelance Web Developer in Dubai",
    shortTitle: "Web Development",
    metaTitle: "Freelance Web Developer in Dubai, UAE | Stibin Augustine",
    metaDescription:
      "Hire Stibin Augustine, a freelance web developer in Dubai for fast Next.js, React, WordPress & full-stack websites engineered for Google SEO and leads.",
    description:
      "Custom, search-ready websites and web applications for Dubai businesses—from fast marketing sites to secure full-stack platforms built to convert visitors into leads.",
    summary:
      "Stibin Augustine is a Dubai-based freelance web developer with 5 years of hands-on experience shipping business websites, SaaS platforms, client portals, and e-commerce builds. Every project combines semantic HTML, server-rendered technical SEO, mobile-first Core Web Vitals, and conversion-focused UX so your website ranks on Google and generates qualified freelance or B2B enquiries without agency overhead.",
    keywords: [
      "freelance web developer Dubai",
      "web developer in Dubai",
      "web developer UAE",
      "full stack web developer Dubai",
      "custom website development Dubai",
      "SEO friendly web developer Dubai",
    ],
    outcomes: [
      "Fast, mobile-first website engineered for Core Web Vitals (LCP, INP, CLS)",
      "Clean URL hierarchy, canonicals, schema JSON-LD, and crawlable navigation",
      "Conversion-focused layout with WhatsApp, form tracking, and GA4 events",
      "Maintainable codebase with zero vendor lock-in and clear documentation",
    ],
    capabilities: [
      {
        title: "Business & Lead-Gen Websites",
        description:
          "High-trust company, service, and portfolio websites structured around real buyer intent so prospects in Dubai and the UAE understand your offer within seconds and contact you directly.",
      },
      {
        title: "Full-Stack Web Applications",
        description:
          "Authenticated customer portals, admin dashboards, booking workflows, e-commerce storefronts, and custom internal tools backed by Firebase, Supabase, or REST APIs.",
      },
      {
        title: "Website Redesign & Speed Rescue",
        description:
          "Upgrading slow, outdated, or non-ranking websites into modern Next.js or clean WordPress builds while preserving URL equity with 301 redirect mapping and improved mobile UX.",
      },
    ],
    comparison: {
      heading: "Freelance Senior Developer vs. Traditional Dubai Web Agency",
      intro:
        "Choosing how to build your website affects speed, code quality, search rankings, and budget. Here is how working directly with a full-stack freelance developer compares to a typical multi-layer agency.",
      recommendedLabel: "Working with Stibin (Direct)",
      alternativeLabel: "Traditional Agency",
      rows: [
        {
          criterion: "Who builds your site",
          recommended: "Senior engineer & SEO specialist directly on every commit",
          alternative: "Account manager handoff to junior or outsourced contractors",
        },
        {
          criterion: "SEO & Core Web Vitals",
          recommended: "Built into the architecture from day one (SSR, schema, INP/LCP)",
          alternative: "Often treated as a separate paid add-on after launch",
        },
        {
          criterion: "Turnaround & iteration",
          recommended: "Direct WhatsApp/call communication with weekly milestone demos",
          alternative: "Multi-week ticket queues and slow revision cycles",
        },
        {
          criterion: "Cost structure",
          recommended: "Transparent project or sprint pricing with no agency retainer bloat",
          alternative: "High overhead baked into project quotes",
        },
      ],
    },
    engagementModels: [
      {
        name: "Business Website Launch",
        bestFor: "Dubai SMEs, consultants, clinics, agencies, and service brands needing inbound leads",
        scope: "Information architecture, responsive UI, technical SEO setup, contact/WhatsApp funnels, and Search Console launch",
        typicalTimeline: "2–4 weeks",
      },
      {
        name: "Custom Full-Stack Web App",
        bestFor: "Startups and growing companies needing portals, SaaS dashboards, or e-commerce",
        scope: "Authentication, database design, REST APIs, admin panel, payment integration, and production deployment",
        typicalTimeline: "4–8 weeks",
      },
      {
        name: "Website Audit & Growth Sprint",
        bestFor: "Existing websites losing traffic, failing Core Web Vitals, or struggling to convert",
        scope: "Technical SEO + speed diagnostics, UX cleanup, schema implementation, and landing page conversion fixes",
        typicalTimeline: "1–2 weeks",
      },
    ],
    process: [
      {
        title: "Discovery & Intent Mapping",
        description:
          "Clarify your target buyers, commercial keywords, required features, and how enquiries will be captured and measured.",
      },
      {
        title: "Architecture & Wireframing",
        description:
          "Plan the page hierarchy, URL structure, stack choice (Next.js or WordPress), and technical SEO blueprint before writing production code.",
      },
      {
        title: "Full-Stack Build & QA",
        description:
          "Implement responsive UI, backend integrations, metadata, and structured data with mobile usability and speed checks at every milestone.",
      },
      {
        title: "Launch, Indexing & Handover",
        description:
          "Deploy to production, verify SSL/headers, submit XML sitemaps in Google Search Console, and provide a clear walkthrough.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "WordPress",
      "Firebase",
      "Supabase",
      "Tailwind CSS",
    ],
    proofPoints: [
      "5 years of production full-stack web and mobile engineering",
      "Built Brandovastudio.com, ranking #1 on Google for high-intent commercial queries",
      "Shipped ReVault (9-category e-commerce), Daily Updates News, and ATS AI CV Builder",
      "Based in Bur Dubai with direct availability across Dubai, UAE, and remote clients",
    ],
    relatedWork: [
      {
        title: "Brandovastudio.com — #1 Google Ranking Website",
        summary: "SEO-first cross-border web platform generating high-intent inbound buyer enquiries.",
        href: "/digital-marketing#case-studies",
      },
      {
        title: "ReVault — Full-Stack Next.js E-Commerce",
        summary: "9-category electronics store with search filtering, multi-admin roles, and Firebase backend.",
        href: "/#projects",
      },
    ],
    faqs: [
      {
        question: "How do I hire a freelance web developer near me in Dubai?",
        answer:
          "Stibin Augustine is based in Bur Dubai and works with businesses across Dubai, Abu Dhabi, Sharjah, and remotely worldwide. Send your requirements via the contact form or WhatsApp (+971 56 556 4136) for a discovery call and clear project scope.",
      },
      {
        question: "What does a freelance web developer in Dubai cost?",
        answer:
          "Pricing depends on page count, custom functionality, integrations (payments, CMS, bookings, APIs), and whether you need a marketing site or a full-stack web application. After a brief discovery call, you receive a transparent fixed-scope quote or sprint estimate.",
      },
      {
        question: "Can you build a website that ranks on Google?",
        answer:
          "Yes. Every build includes semantic HTML, server-rendered content, clean canonical URLs, JSON-LD structured data, XML sitemaps, mobile responsiveness, Core Web Vitals tuning, and Search Console setup—plus optional ongoing SEO and content execution.",
      },
      {
        question: "Do you handle hosting, domains, and post-launch support?",
        answer:
          "Yes. I configure Vercel or cloud hosting, custom domains, SSL, security headers, and analytics, and offer flexible ongoing support for updates, SEO improvements, and new features.",
      },
    ],
  },
  {
    slug: "nextjs-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "Next.js & React engineering · Dubai, UAE",
    title: "Freelance Next.js Developer in Dubai",
    shortTitle: "Next.js Development",
    metaTitle: "Freelance Next.js Developer in Dubai, UAE | Stibin Augustine",
    metaDescription:
      "Dubai freelance Next.js developer for fast, SSR/SEO-ready React websites, SaaS dashboards, and TypeScript platforms. Get a clear scope and quote.",
    description:
      "Production Next.js App Router and React engineering for businesses that need sub-second speed, crawlable SEO architecture, and a scalable TypeScript codebase.",
    summary:
      "I engineer modern Next.js applications using the App Router, React Server Components, TypeScript, and clean API boundaries. Unlike client-only React SPAs that hide content from crawlers or suffer slow first paints, my Next.js builds deliver complete server-rendered HTML, structured JSON-LD, optimized images, and smooth client interactivity for marketing sites, SaaS products, and e-commerce platforms.",
    keywords: [
      "freelance Next.js developer Dubai",
      "Next.js developer Dubai",
      "NextJS developer UAE",
      "React developer Dubai",
      "TypeScript developer Dubai",
      "Next.js SEO developer",
    ],
    outcomes: [
      "Server-rendered HTML so Googlebot and AI crawlers index every page cleanly",
      "Optimized Core Web Vitals with minimal client JavaScript and fast transitions",
      "Strict TypeScript and modular React components for long-term maintainability",
      "Seamless Firebase, Supabase, Stripe, OpenAI, and REST API integrations",
    ],
    capabilities: [
      {
        title: "SEO-First Next.js Websites",
        description:
          "Marketing websites, service hubs, and publishing platforms built with App Router SSR/SSG, dynamic metadata, Open Graph images, and automated XML sitemaps.",
      },
      {
        title: "SaaS Products & Admin Portals",
        description:
          "Role-based dashboards, authentication, multi-step forms, real-time Firestore/Postgres data views, and internal workflow tools.",
      },
      {
        title: "Legacy React / WordPress Migrations",
        description:
          "Safe migration from slow Create React App SPAs or bloated WordPress themes to Next.js with complete 301 redirect mapping and metadata parity.",
      },
    ],
    comparison: {
      heading: "Next.js App Router vs. Client-Side React SPA or Standard CMS",
      intro:
        "If organic search visibility and application interactivity both matter, rendering strategy makes or breaks your results.",
      recommendedLabel: "Next.js (App Router SSR/SSG)",
      alternativeLabel: "Client-Side React SPA",
      rows: [
        {
          criterion: "Initial HTML & SEO indexing",
          recommended: "Full HTML + metadata + JSON-LD delivered on first byte",
          alternative: "Empty shell until JS downloads and executes",
        },
        {
          criterion: "AI search & crawler visibility",
          recommended: "Readable immediately by Googlebot, Bing, and AI search fetchers",
          alternative: "Non-JS fetchers often miss primary page copy",
        },
        {
          criterion: "Performance (LCP & INP)",
          recommended: "Server Components keep JS bundles lean and LCP fast",
          alternative: "Large hydration bundles hurt mobile speed",
        },
        {
          criterion: "Dynamic OG & sitemaps",
          recommended: "Native file conventions for sitemaps, robots, and OG images",
          alternative: "Requires custom build scripts or external prerendering",
        },
      ],
    },
    engagementModels: [
      {
        name: "Next.js Marketing & SEO Build",
        bestFor: "Brands wanting a fast, high-ranking service or product website",
        scope: "App Router SSR/SSG setup, custom Tailwind UI, schema graph, dynamic OG images, and Vercel deployment",
        typicalTimeline: "2–4 weeks",
      },
      {
        name: "Full-Stack SaaS / Portal MVP",
        bestFor: "Founders launching a web product with auth, database, and billing",
        scope: "TypeScript architecture, auth, Firestore/Supabase schema, admin dashboard, and API integrations",
        typicalTimeline: "4–8 weeks",
      },
      {
        name: "Codebase Audit & CWV Fix",
        bestFor: "Teams with an existing Next.js app that is slow or failing SEO audits",
        scope: "Bundle trimming, RSC conversion, caching/revalidation fixes, metadata cleanup, and accessibility QA",
        typicalTimeline: "1–2 weeks",
      },
    ],
    process: [
      {
        title: "Technical Discovery",
        description:
          "Review business objectives, user flows, data requirements, SEO targets, and third-party APIs.",
      },
      {
        title: "Rendering & Data Architecture",
        description:
          "Decide what is static vs. dynamic, design clean TypeScript models, and map SEO-safe routes.",
      },
      {
        title: "Iterative Engineering",
        description:
          "Build accessible UI components, server actions/routes, and structured data with preview deployments on Vercel.",
      },
      {
        title: "Production Hardening",
        description:
          "Verify security headers, redirects, canonicals, lighthouse scores, and analytics tracking before launch.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Firebase",
      "Supabase",
      "REST APIs",
      "Vercel",
    ],
    proofPoints: [
      "Multiple production Next.js platforms shipped across e-commerce, news, security, and AI",
      "Deep alignment between App Router technical SEO and Core Web Vitals",
      "Hands-on experience integrating Firebase, Supabase, Web Crypto API, and LLMs",
      "Available locally in Dubai and remotely worldwide",
    ],
    relatedWork: [
      {
        title: "Daily Updates News — Content Platform",
        summary: "9-category publishing architecture built in Next.js, TypeScript, and Supabase for SEO speed.",
        href: "/#projects",
      },
      {
        title: "Personal Password Manager — Zero-Trust Web App",
        summary: "Client-side AES-256 encrypted vault built with Next.js, TypeScript, and Web Crypto API.",
        href: "/#projects",
      },
    ],
    faqs: [
      {
        question: "Why hire a freelance Next.js developer in Dubai?",
        answer:
          "Working with a Dubai-based freelance Next.js specialist gives you direct engineering communication, local market context, and faster delivery without paying agency margins. Next.js excels for businesses needing both modern React UX and strong Google rankings.",
      },
      {
        question: "Is Next.js good for Google SEO and AI search?",
        answer:
          "Yes. Next.js supports server-side rendering, static generation, native metadata APIs, XML sitemaps, and JSON-LD structured data in the initial HTML response, making pages easy for Googlebot and AI search crawlers to parse.",
      },
      {
        question: "Can you migrate an existing React or WordPress site to Next.js?",
        answer:
          "Yes. Migrations start with a full URL, metadata, and backlink audit so permanent 301 redirects preserve rankings while upgrading speed and architecture.",
      },
      {
        question: "Can you jump into an existing Next.js repository?",
        answer:
          "Yes. I regularly audit and extend existing Next.js codebases—fixing Core Web Vitals, resolving hydration or SEO issues, upgrading App Router patterns, and shipping new product features.",
      },
    ],
  },
  {
    slug: "wordpress-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "WordPress websites · Dubai, UAE",
    title: "Freelance WordPress Developer in Dubai",
    shortTitle: "WordPress Development",
    metaTitle: "Freelance WordPress Developer in Dubai | Stibin Augustine",
    metaDescription:
      "Freelance WordPress developer in Dubai for editable business websites, high-converting Google Ads landing pages, speed optimization & SEO cleanup.",
    description:
      "Practical, fast-loading WordPress websites for Dubai businesses that want effortless content editing paired with strong technical SEO and conversion design.",
    summary:
      "I help Dubai and UAE businesses launch and upgrade WordPress websites without plugin bloat or fragile templates. Whether you need a structured corporate website, high-converting landing pages for Google Ads and Meta Ads, or technical SEO and Core Web Vitals cleanup on an existing WordPress site, every build prioritizes clean layout hierarchy, mobile usability, and measurable lead generation.",
    keywords: [
      "freelance WordPress developer Dubai",
      "WordPress developer Dubai",
      "WordPress developer UAE",
      "WordPress speed optimization Dubai",
      "WordPress SEO Dubai",
      "WordPress landing page developer",
    ],
    outcomes: [
      "An easy-to-edit WordPress site your team can update without breaking layouts",
      "Trimmed scripts, optimized images, and caching for fast mobile loading",
      "Clean on-page SEO headings, schema, canonicals, and XML sitemaps",
      "Conversion-ready contact forms, WhatsApp CTAs, and ad tracking setup",
    ],
    capabilities: [
      {
        title: "Corporate & Service Websites",
        description:
          "Clean multi-page WordPress sites designed around your core services, Dubai local trust signals, and clear enquiry pathways.",
      },
      {
        title: "PPC & SEO Landing Pages",
        description:
          "Dedicated landing pages built for Google Ads and Meta Ads campaigns with fast load times, clear value propositions, and event tracking.",
      },
      {
        title: "WordPress Speed & SEO Cleanup",
        description:
          "Removing plugin bloat, fixing CLS/LCP bottlenecks, resolving duplicate archive indexation, and hardening site security.",
      },
    ],
    comparison: {
      heading: "WordPress vs. Custom Next.js: Which Should Your Business Choose?",
      intro:
        "I build both WordPress and Next.js sites, so I recommend whichever stack fits your editing workflow, budget, and growth roadmap best.",
      recommendedLabel: "WordPress",
      alternativeLabel: "Next.js (Custom React)",
      rows: [
        {
          criterion: "Best suited for",
          recommended: "Marketing sites, blogs, and teams wanting visual CMS editing",
          alternative: "Custom web apps, SaaS dashboards, and ultra-fast bespoke builds",
        },
        {
          criterion: "Content editing",
          recommended: "Familiar WordPress dashboard for non-technical editors",
          alternative: "Code-managed or paired with a headless CMS",
        },
        {
          criterion: "Speed & security",
          recommended: "Fast when built lean with minimal plugins and good caching",
          alternative: "Naturally lightweight static/edge delivery with minimal attack surface",
        },
        {
          criterion: "Ongoing cost",
          recommended: "Managed WordPress hosting + periodic plugin/core updates",
          alternative: "Low-cost edge hosting (e.g. Vercel) with zero plugin maintenance",
        },
      ],
    },
    engagementModels: [
      {
        name: "WordPress Business Site",
        bestFor: "Local service companies, consultancies, and SMEs in Dubai",
        scope: "Custom-configured theme/blocks, service pages, contact/WhatsApp integration, on-page SEO, and analytics",
        typicalTimeline: "2–3 weeks",
      },
      {
        name: "WordPress Speed & SEO Rescue",
        bestFor: "Existing WordPress sites suffering from slow mobile scores or poor rankings",
        scope: "Plugin audit, asset/font optimization, caching setup, sitemap/robots cleanup, and metadata fixes",
        typicalTimeline: "1 week",
      },
      {
        name: "Ad Campaign Landing Pages",
        bestFor: "Businesses running Google Ads or Meta Ads in the UAE",
        scope: "High-converting page templates, A/B-ready copy structure, and pixel/conversion tracking",
        typicalTimeline: "5–10 days",
      },
    ],
    process: [
      {
        title: "Site & Goal Audit",
        description:
          "Review your services, target Dubai search terms, current WordPress setup (if any), and team editing needs.",
      },
      {
        title: "Lean Architecture",
        description:
          "Map service pages and landing pages while keeping plugins minimal so performance stays high.",
      },
      {
        title: "Build, SEO & Tracking",
        description:
          "Configure responsive layouts, forms, technical SEO, speed optimizations, and GA4/Search Console.",
      },
      {
        title: "Training & Support",
        description:
          "Hand over a clean dashboard with a short editing guide and optional monthly maintenance.",
      },
    ],
    technologies: [
      "WordPress",
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "Technical SEO",
      "Google Analytics",
      "Search Console",
    ],
    proofPoints: [
      "Combines hands-on web development with Google Ads, Meta Ads, and technical SEO",
      "Focuses on lean, fast WordPress setups rather than bloated multi-purpose themes",
      "Proven track record generating organic leads and #1 Google rankings",
      "Available in Bur Dubai for local UAE collaboration and remotely",
    ],
    relatedWork: [
      {
        title: "Digital Marketing & SEO Case Studies",
        summary: "See how technical SEO and conversion-focused landing pages achieved #1 Google rankings.",
        href: "/digital-marketing#case-studies",
      },
      {
        title: "Explore Next.js Development",
        summary: "Compare WordPress with a custom Next.js build if you need application-level speed or portals.",
        href: "/services/nextjs-developer-dubai",
      },
    ],
    faqs: [
      {
        question: "Are you a freelance WordPress developer in Dubai?",
        answer:
          "Yes. Stibin Augustine is based in Bur Dubai and works on WordPress builds, landing pages, speed optimization, and SEO improvements for businesses across Dubai, the UAE, and remotely.",
      },
      {
        question: "Can you fix a slow or poorly ranking WordPress website?",
        answer:
          "Yes. Most slow WordPress sites suffer from heavy page builders, unoptimized images, and excessive plugins. I audit and streamline the site, improve Core Web Vitals, clean up indexation/canonical issues, and sharpen on-page SEO.",
      },
      {
        question: "Do you provide WordPress SEO and Google Ads landing pages?",
        answer:
          "Yes. Because I handle both development and digital marketing, I can build dedicated WordPress landing pages structured for Quality Score, fast mobile load, and conversion tracking.",
      },
      {
        question: "Should I choose WordPress or Next.js?",
        answer:
          "Choose WordPress if your team wants a familiar visual dashboard to publish pages and blog posts frequently. Choose Next.js if you need custom software features, strict performance budgets, or zero plugin overhead.",
      },
    ],
  },
  {
    slug: "app-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "iOS & Android app development · Dubai, UAE",
    title: "Freelance App Developer in Dubai",
    shortTitle: "Mobile App Development",
    metaTitle: "Freelance App Developer in Dubai | iOS & Android | Stibin",
    metaDescription:
      "Hire a freelance mobile app developer in Dubai with 5 years of software development experience building iOS & Android Flutter apps, startup MVPs, fintech, and enterprise mobile products.",
    description:
      "End-to-end iOS and Android mobile app development in Dubai—from startup MVPs to secure fintech and enterprise workforce applications.",
    summary:
      "I am a freelance mobile app developer in Dubai with 5 years of production experience building cross-platform iOS and Android applications using Flutter, Dart, Firebase, and REST APIs. My shipped work includes an enterprise HR app for the Qatar Olympic Committee and a UAE cross-border fintech remittance platform with KYC and payment integrations—giving startups and businesses reliable delivery without hiring two separate native teams.",
    keywords: [
      "freelance app developer Dubai",
      "mobile app developer Dubai",
      "app developer UAE",
      "iOS and Android app developer Dubai",
      "startup MVP app developer Dubai",
      "cross platform app developer UAE",
    ],
    outcomes: [
      "Single maintainable codebase targeting both Apple App Store and Google Play",
      "Clean Architecture with predictable state management (Riverpod / Bloc)",
      "Secure authentication, KYC, payment gateways, and push notifications",
      "Smooth 60fps UI, offline support, and store submission guidance",
    ],
    capabilities: [
      {
        title: "Startup Mobile MVPs",
        description:
          "Lean first versions scoped to validate your product with real users quickly while keeping the architecture clean enough to scale after traction.",
      },
      {
        title: "Fintech, Business & Enterprise Apps",
        description:
          "Role-based workflows, approvals, billing, inventory, construction tracking, and financial platforms with encrypted storage and token security.",
      },
      {
        title: "App Rescue & Feature Expansion",
        description:
          "Taking over existing mobile codebases to fix crashes, reduce frame drops, refactor messy state, and ship new API-backed features.",
      },
    ],
    comparison: {
      heading: "Cross-Platform Flutter vs. Separate Native iOS & Android Teams",
      intro:
        "For most Dubai startups and SMEs, shipping simultaneously on iOS and Android without doubling engineering cost is critical.",
      recommendedLabel: "Flutter (Cross-Platform)",
      alternativeLabel: "Separate Swift + Kotlin",
      rows: [
        {
          criterion: "Budget & team size",
          recommended: "One developer and one codebase for both iOS and Android",
          alternative: "Requires separate iOS and Android developers (approx. 2x cost)",
        },
        {
          criterion: "Time to launch MVP",
          recommended: "Simultaneous iOS + Android release with shared business logic",
          alternative: "Sequential launches or duplicated feature effort",
        },
        {
          criterion: "UI consistency & speed",
          recommended: "Compiled ARM native performance with consistent custom UI",
          alternative: "Platform-specific UI maintained independently in two codebases",
        },
        {
          criterion: "Maintenance",
          recommended: "Fix a bug or add a feature once across both platforms",
          alternative: "Every update must be built and QA-tested twice",
        },
      ],
    },
    engagementModels: [
      {
        name: "MVP Launch Sprint",
        bestFor: "Founders validating a new mobile app idea in the UAE or globally",
        scope: "Core user flows, auth, Firebase/API backend, responsive UI, and TestFlight/Play internal testing builds",
        typicalTimeline: "4–8 weeks",
      },
      {
        name: "Business / Enterprise App",
        bestFor: "Companies digitizing field ops, HR, billing, or customer services",
        scope: "Clean Architecture, role permissions, offline sync, push notifications, and production API integrations",
        typicalTimeline: "6–12 weeks",
      },
      {
        name: "Dedicated Mobile Developer Retainer",
        bestFor: "Product teams needing ongoing feature releases and store maintenance",
        scope: "Weekly feature sprints, bug fixes, OS/SDK upgrades, and performance profiling",
        typicalTimeline: "Monthly",
      },
    ],
    process: [
      {
        title: "Product & Scope Definition",
        description:
          "Turn your idea into prioritized user journeys, screen inventory, and an MVP release plan without feature bloat.",
      },
      {
        title: "Architecture & Integration Plan",
        description:
          "Design the state layer, API contracts, security model, and offline/notification behavior.",
      },
      {
        title: "Milestone Builds",
        description:
          "Deliver testable Android and iOS builds iteratively so you can review real progress on your phone every week.",
      },
      {
        title: "QA & Store Release",
        description:
          "Profile startup time and frame stability, prepare store assets, and support App Store & Google Play submission.",
      },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Bloc",
      "Firebase",
      "REST APIs",
      "Clean Architecture",
      "iOS & Android",
    ],
    proofPoints: [
      "5 years in software development, specializing in cross-platform Flutter apps",
      "Delivered Khadoom enterprise HR app for the Qatar Olympic Committee",
      "Co-developed LM Pay UAE cross-border remittance platform (10+ countries)",
      "Built QuickReceipt, Smart Wallet AI, Shop Ledger, and Site Ledger apps",
    ],
    relatedWork: [
      {
        title: "Khadoom — Qatar Olympic Committee",
        summary: "Enterprise mobile & web HR workflow app built with Flutter, Riverpod, and Clean Architecture.",
        href: "/#projects",
      },
      {
        title: "LM Pay — UAE Cross-Border Remittance",
        summary: "Fintech app with multi-currency rates, KYC onboarding, and secure payment flows.",
        href: "/#projects",
      },
    ],
    faqs: [
      {
        question: "How do I hire an app developer near me in Dubai?",
        answer:
          "Stibin Augustine is based in Bur Dubai and works with startups and companies across Dubai, the UAE, and remotely. Reach out with your app idea, target users, and whether you already have designs or a backend API to schedule a scoping call.",
      },
      {
        question: "Do you build both Android and iOS apps?",
        answer:
          "Yes. Using Flutter, I deliver production apps for both iOS and Android from a single maintainable codebase, handling platform-specific permissions, notifications, and store builds.",
      },
      {
        question: "What if I only have an app idea and no designs or backend yet?",
        answer:
          "That is very common for MVPs. I can help narrow the first scope, set up a scalable Firebase or Supabase backend, build a clean responsive UI, and get a working version onto real devices quickly.",
      },
      {
        question: "What industries have you built mobile apps for?",
        answer:
          "My shipped portfolio spans GovTech/enterprise HR (Qatar Olympic Committee), UAE fintech/remittance (LM Pay), retail billing & inventory (QuickReceipt, Shop Ledger), construction operations (Site Ledger), and AI personal finance (Smart Wallet).",
      },
    ],
  },
  {
    slug: "flutter-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "Flutter specialist · Dubai, UAE",
    title: "Freelance Flutter Developer in Dubai",
    shortTitle: "Flutter Development",
    metaTitle: "Freelance Flutter Developer in Dubai, UAE | Stibin Augustine",
    metaDescription:
      "Senior freelance Flutter developer in Dubai with 5 years of software development experience building iOS, Android & web apps using Riverpod, Bloc, Clean Architecture and Firebase.",
    description:
      "Senior Flutter engineering for startups and enterprise teams—clean architecture, Riverpod/Bloc state management, reusable design systems, and rock-solid API layers.",
    summary:
      "With 5 years in software development and Flutter projects across enterprise GovTech and UAE fintech, I build Flutter applications that stay fast and maintainable as teams and features grow. From architecting 30+ reusable responsive components for the Qatar Olympic Committee to optimizing startup speed and token security on LM Pay, I help companies ship reliable Flutter Mobile and Web products without technical debt.",
    keywords: [
      "Flutter developer Dubai",
      "freelance Flutter developer Dubai",
      "Flutter developer UAE",
      "Riverpod developer Dubai",
      "Flutter Clean Architecture developer",
      "Dart developer UAE",
    ],
    outcomes: [
      "Clean Architecture separating presentation, domain, and data layers",
      "Predictable state management with Riverpod, Bloc, or Provider",
      "Reusable responsive component libraries across mobile, tablet, and Flutter Web",
      "Optimized startup speed, lazy loading, and encrypted local token storage",
    ],
    capabilities: [
      {
        title: "Greenfield Flutter Architecture",
        description:
          "Setting up project structure, flavor environments, routing, Riverpod/Bloc state, and a reusable design system from day one.",
      },
      {
        title: "Enterprise & Fintech Flutter",
        description:
          "Complex role permissions, approval workflows, KYC onboarding, multi-currency REST integrations, and secure local storage.",
      },
      {
        title: "Flutter Audits & Refactoring",
        description:
          "Eliminating frame jank, untangling spaghetti state management, fixing memory leaks, and upgrading outdated Flutter packages.",
      },
    ],
    comparison: {
      heading: "Clean Architecture Flutter vs. Quick Prototype Code",
      intro:
        "Many Flutter apps start fast and grind to a halt after six months when UI, business logic, and API calls are tangled together.",
      recommendedLabel: "Clean Architecture + Riverpod/Bloc",
      alternativeLabel: "Unstructured Prototype Code",
      rows: [
        {
          criterion: "Feature velocity at month 6+",
          recommended: "Fast—new screens plug into existing domain & repository layers",
          alternative: "Slow—changing one screen breaks unrelated widgets",
        },
        {
          criterion: "Testability & debugging",
          recommended: "Isolated state and repository layers make bugs easy to trace",
          alternative: "Side effects scattered inside widget trees",
        },
        {
          criterion: "API & backend changes",
          recommended: "DTOs and repositories shield the UI from backend changes",
          alternative: "Requires rewriting UI widgets whenever APIs evolve",
        },
        {
          criterion: "Team onboarding",
          recommended: "Predictable folder conventions any Flutter engineer understands",
          alternative: "High onboarding friction and hidden coupling",
        },
      ],
    },
    engagementModels: [
      {
        name: "Full Flutter App Delivery",
        bestFor: "Businesses building a new iOS, Android, or Flutter Web product",
        scope: "Architecture setup, UI system, state management, backend/API integration, and release builds",
        typicalTimeline: "4–10 weeks",
      },
      {
        name: "Senior Flutter Augmentation",
        bestFor: "Engineering teams in Dubai or GCC needing an experienced Flutter contractor",
        scope: "Feature delivery, PR reviews, component library buildout, and API integration alongside your team",
        typicalTimeline: "Monthly / Sprint",
      },
      {
        name: "Flutter Codebase & Performance Audit",
        bestFor: "Apps experiencing frame drops, crashes, or slow feature velocity",
        scope: "Architecture review, widget rebuild profiling, dependency audit, and prioritized refactoring plan",
        typicalTimeline: "1 week",
      },
    ],
    process: [
      {
        title: "Technical Scoping",
        description:
          "Define screens, state flows, offline needs, authentication, and backend API contracts.",
      },
      {
        title: "Foundation & UI Kit",
        description:
          "Configure Clean Architecture layers, theming, responsive breakpoints, and core shared widgets.",
      },
      {
        title: "Feature Sprints",
        description:
          "Ship connected screens with proper loading, empty, retry, and error states—never happy-path only.",
      },
      {
        title: "Profiling & Handover",
        description:
          "Profile frame times on real devices, run static analysis, and deliver clean documented code.",
      },
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Bloc",
      "Provider",
      "Firebase",
      "REST APIs",
      "Clean Architecture",
    ],
    proofPoints: [
      "5 years in software development, including Flutter projects (App Station / Applab, Active Lobby, Tazy Solutions)",
      "Built 30+ reusable responsive Flutter Mobile & Web components (~25% faster feature delivery)",
      "Production experience with Riverpod, Bloc, Provider, MVVM, and Clean Architecture",
      "Delivered government enterprise HR (Khadoom) and UAE remittance (LM Pay) apps",
    ],
    relatedWork: [
      {
        title: "App Station / Qatar Olympic Committee",
        summary: "Architected Khadoom in Flutter + Riverpod + Clean Architecture across mobile and web.",
        href: "/#experience",
      },
      {
        title: "Explore Mobile App Development",
        summary: "Overview of iOS & Android MVP and business app delivery options in Dubai.",
        href: "/services/app-developer-dubai",
      },
    ],
    faqs: [
      {
        question: "Who is a Flutter developer in Dubai with enterprise experience?",
        answer:
          "Stibin Augustine is a Dubai-based Flutter engineer with 5 years of production experience, including Khadoom for the Qatar Olympic Committee and the LM Pay UAE cross-border remittance platform.",
      },
      {
        question: "Which Flutter state management libraries do you work with?",
        answer:
          "I have shipped production apps using Riverpod, Bloc, and Provider. For new projects I usually recommend Riverpod or Bloc paired with Clean Architecture, while seamlessly supporting Provider or existing conventions on active codebases.",
      },
      {
        question: "Can Flutter power web apps as well as mobile?",
        answer:
          "Yes—for internal portals and authenticated apps (like Khadoom and LM Pay), Flutter Web works well alongside iOS and Android. For public SEO-driven marketing websites, I recommend Next.js or WordPress instead.",
      },
      {
        question: "Can you optimize an existing sluggish Flutter app?",
        answer:
          "Yes. I profile widget rebuilds, implement lazy loading and caching, clean up state subscriptions, and refactor heavy build methods to restore smooth 60fps performance.",
      },
    ],
  },
  {
    slug: "seo-freelancer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "Technical SEO, Local SEO, AEO & GEO · Dubai, UAE",
    title: "Freelance SEO Consultant in Dubai",
    shortTitle: "SEO & AI Search",
    metaTitle: "Freelance SEO Consultant in Dubai | Technical & Local SEO",
    metaDescription:
      "Hire a freelance SEO consultant in Dubai with proven #1 Google rankings. Technical SEO audits, local UAE SEO, Core Web Vitals & AEO/GEO implemented in code.",
    description:
      "Hands-on technical SEO, local Dubai SEO, and AI search visibility (AEO & GEO) executed directly in code—engineered to rank your business for high-intent buyer searches.",
    summary:
      "Most SEO freelancers only send spreadsheets full of issues your developer never fixes. Because I am both a full-stack web developer and SEO specialist in Dubai, I audit, architect, and directly implement technical SEO, schema JSON-LD, Core Web Vitals optimizations, internal linking, and commercial landing pages—helping brands win #1 Google organic rankings and visibility across Google AI Overviews, ChatGPT, and Perplexity.",
    keywords: [
      "SEO freelancer Dubai",
      "freelance SEO consultant Dubai",
      "technical SEO expert Dubai",
      "local SEO Dubai",
      "SEO services UAE",
      "AEO GEO consultant Dubai",
    ],
    outcomes: [
      "Clean crawlability, canonicalization, XML sitemaps, and zero wasted index bloat",
      "Commercial-intent service pages structured to capture buyer leads in Dubai & UAE",
      "Verified Schema.org JSON-LD graphs (LocalBusiness, Service, Person, BreadcrumbList)",
      "Faster LCP, INP, and CLS scores implemented directly in Next.js, React, or CMS",
    ],
    capabilities: [
      {
        title: "Technical SEO & Core Web Vitals",
        description:
          "Full crawl diagnostics, SSR vs. CSR rendering fixes, canonical/redirect cleanup, security headers, image optimization, and INP/LCP engineering.",
      },
      {
        title: "Local Dubai & UAE SEO",
        description:
          "Optimizing Google Business Profile signals, local landing pages, UAE NAP consistency, and service-area structured data to capture high-intent local searches.",
      },
      {
        title: "Content Architecture, AEO & GEO",
        description:
          "Keyword clustering around commercial buyer intent, clear answer-first page structure, internal link graphs, and entity clarity for AI search engines.",
      },
    ],
    comparison: {
      heading: "Developer-Led SEO vs. Traditional Report-Only SEO",
      intro:
        "Modern rankings depend heavily on site architecture, rendering speed, structured data, and search-experience alignment—areas where strategy and code overlap.",
      recommendedLabel: "Developer + SEO Specialist (Stibin)",
      alternativeLabel: "Report-Only SEO Freelancer",
      rows: [
        {
          criterion: "Technical fixes",
          recommended: "Implemented directly in Next.js, React, WordPress, or HTML",
          alternative: "Delivered as PDF tickets waiting weeks for a dev team",
        },
        {
          criterion: "JavaScript & SSR SEO",
          recommended: "Deep knowledge of hydration, RSC, metadata, and bot rendering",
          alternative: "Often misses CSR/canonical/hydration conflicts",
        },
        {
          criterion: "Schema & Entity Graph",
          recommended: "Custom connected @graph JSON-LD matching page content",
          alternative: "Relies on generic automated plugins",
        },
        {
          criterion: "Conversion & UX (SXO)",
          recommended: "Aligns SERP intent with fast, clear landing page CTAs",
          alternative: "Focuses only on traffic vanity metrics",
        },
      ],
    },
    engagementModels: [
      {
        name: "Full Technical & On-Page SEO Audit + Fix Sprint",
        bestFor: "Sites not indexing cleanly, losing traffic, or launching a redesign",
        scope: "Full site crawl, technical/schema/canonical fixes implemented in code, sitemap & GSC verification",
        typicalTimeline: "1–2 weeks",
      },
      {
        name: "Monthly SEO & Lead Growth Retainer",
        bestFor: "Dubai businesses scaling organic leads month over month",
        scope: "Keyword clustering, new commercial service/landing pages, Search Console tracking, and ongoing optimization",
        typicalTimeline: "Monthly",
      },
      {
        name: "New Website SEO Launch Package",
        bestFor: "Startups and companies building or migrating a website",
        scope: "URL architecture, 301 redirect map, metadata templates, schema graph, and post-launch indexing QA",
        typicalTimeline: "2–3 weeks",
      },
    ],
    process: [
      {
        title: "Baseline & Crawl Audit",
        description:
          "Inspect live indexing, Search Console coverage, redirects, robots/sitemap health, speed, and SERP competitors.",
      },
      {
        title: "Keyword & Page-Type Mapping",
        description:
          "Identify high-intent commercial queries your buyers actually search and align each keyword to the right page type.",
      },
      {
        title: "Direct Code & Content Execution",
        description:
          "Fix technical bottlenecks, build or upgrade service pages, implement JSON-LD, and strengthen internal links.",
      },
      {
        title: "Measurement & Iteration",
        description:
          "Track impressions, clicks, rankings, and lead conversions in Google Search Console and refine pages based on real data.",
      },
    ],
    technologies: [
      "Google Search Console",
      "Technical SEO",
      "Schema.org JSON-LD",
      "Core Web Vitals",
      "Next.js SSR",
      "WordPress SEO",
      "Local SEO",
      "GA4",
    ],
    proofPoints: [
      "Achieved #1 Google organic ranking on Brandovastudio.com for 'buy laptops from dubai to india'",
      "Full-stack engineering background eliminates the dev-vs-SEO bottleneck",
      "Combines classic Google Search fundamentals with AEO & GEO entity optimization",
      "Available for local UAE businesses in Bur Dubai and remote international clients",
    ],
    relatedWork: [
      {
        title: "Brandovastudio.com — #1 Google Ranking Case Study",
        summary: "How technical SEO, commercial keyword targeting, and conversion UX captured #1 Google rankings.",
        href: "/digital-marketing#case-studies",
      },
      {
        title: "Digital Marketing, Google Ads & Meta Ads",
        summary: "Pair organic SEO with paid Google & Meta campaigns for immediate lead flow.",
        href: "/digital-marketing",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to generate freelance or business leads in Dubai?",
        answer:
          "Technical fixes and indexing cleanups can show improvements in Google Search Console within 2–6 weeks, while competitive commercial keywords typically build strong momentum over 2–4 months depending on competition, site authority, and content depth. Pairing SEO with Google Ads can capture leads immediately while organic rankings climb.",
      },
      {
        question: "What is included in your technical SEO audit and fix service?",
        answer:
          "I check crawlability (robots.txt, XML sitemaps), canonicalization and www/non-www redirects, SSR/JS rendering parity, Core Web Vitals (LCP, INP, CLS), heading hierarchy, internal linking, Schema.org JSON-LD validation, and Google Search Console errors—and implement the fixes directly.",
      },
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No honest SEO specialist can ethically guarantee a specific #1 position because Google controls the algorithm and competitors evolve. What I guarantee is rigorous technical execution, intent-aligned pages, transparent Search Console reporting, and proven methodology backed by real #1 results I have delivered.",
      },
      {
        question: "Can you do SEO for Next.js, React, and WordPress websites?",
        answer:
          "Yes. I specialize in Next.js/React SEO (solving client-side rendering, metadata, and hydration issues) as well as WordPress and custom HTML websites.",
      },
    ],
  },
  {
    slug: "ai-developer-dubai",
    lastModified: "2026-12-05",
    eyebrow: "AI engineering · Dubai, UAE",
    title: "AI Engineer & AI Forward Deployed Engineer in Dubai",
    shortTitle: "AI Engineering",
    metaTitle: "AI Engineer in Dubai | Forward Deployed AI & Automation",
    metaDescription:
      "Hire a freelance AI developer in Dubai to build OpenAI/LLM integrations, custom AI assistants, Next.js & Flutter AI apps, and workflow automations.",
    description:
      "I work with your team to build AI assistants around your documents, connect them to existing tools, and deploy them in the apps you use every day.",
    summary:
      "As an AI Forward Deployed Engineer, I start with the people doing the work. Together we choose a task, test a prototype against real questions, and refine it before rollout. DocuAgent is one example. It uses FastAPI, LangChain and ChromaDB to answer questions about documents and show the files behind each response.",
    keywords: [
      "freelance AI developer Dubai",
      "AI developer Dubai",
      "AI integration developer UAE",
      "OpenAI developer Dubai",
      "AI automation freelancer Dubai",
      "LLM app developer Dubai",
    ],
    outcomes: [
      "Production AI features embedded inside your Next.js web app or Flutter mobile app",
      "Structured prompt pipelines with validation, fallback handling, and cost controls",
      "Automated internal workflows replacing hours of manual data entry or drafting",
      "Clean, secure API architecture keeping keys and customer data protected",
    ],
    capabilities: [
      {
        title: "LLM & OpenAI API Integrations",
        description:
          "Adding intelligent summarization, classification, structured JSON extraction, smart search, and content generation directly into existing products.",
      },
      {
        title: "Custom AI Assistants & Chatbots",
        description:
          "Domain-grounded assistants trained on your approved product docs, FAQs, or workflows to qualify leads and answer customer questions accurately.",
      },
      {
        title: "AI Workflow & Business Automation",
        description:
          "Connecting forms, CRMs, spreadsheets, and content/marketing pipelines so repetitive operational steps run automatically with human review gates.",
      },
    ],
    comparison: {
      heading: "Custom AI Product Integration vs. Off-the-Shelf No-Code Bots",
      intro:
        "Simple no-code bots work for basic routing, while custom full-stack integration unlocks real product differentiation, security, and reliability.",
      recommendedLabel: "Custom Full-Stack AI Integration",
      alternativeLabel: "Generic No-Code Widget",
      rows: [
        {
          criterion: "User experience",
          recommended: "Native to your Next.js web or Flutter mobile UI",
          alternative: "Generic third-party popup widget disconnected from app state",
        },
        {
          criterion: "Data & security control",
          recommended: "Server-side API proxies, validation, and role-based access",
          alternative: "Limited control over data retention and prompt injection guards",
        },
        {
          criterion: "Structured outputs",
          recommended: "Typed JSON schemas powering real UI actions and database writes",
          alternative: "Mostly unstructured chat text",
        },
        {
          criterion: "Cost predictability",
          recommended: "Model routing, caching, and token budgets tailored to each task",
          alternative: "Per-seat or per-message SaaS markups",
        },
      ],
    },
    engagementModels: [
      {
        name: "AI Feature Integration Sprint",
        bestFor: "Existing web or mobile apps adding AI capabilities",
        scope: "Prompt/schema engineering, server-side LLM endpoints, streaming UI, and error/rate-limit handling",
        typicalTimeline: "1–3 weeks",
      },
      {
        name: "AI SaaS / Tool MVP",
        bestFor: "Founders launching an AI-powered niche tool or B2B platform",
        scope: "Next.js or Flutter frontend, auth, database, AI pipeline, usage tracking, and deployment",
        typicalTimeline: "4–7 weeks",
      },
      {
        name: "Business Workflow Automation",
        bestFor: "Teams automating lead qualification, reporting, or content operations",
        scope: "Workflow mapping, API connectors, AI processing steps, and monitoring alerts",
        typicalTimeline: "1–2 weeks",
      },
    ],
    process: [
      {
        title: "Use-Case & ROI Scoping",
        description:
          "Identify where AI saves real time or creates user value—and where deterministic code is simpler and cheaper.",
      },
      {
        title: "Prompt & Schema Design",
        description:
          "Design structured inputs/outputs, grounding rules, and evaluation cases before wiring into production.",
      },
      {
        title: "Full-Stack Implementation",
        description:
          "Build secure server routes, streaming responses, caching, and clean UI inside Next.js or Flutter.",
      },
      {
        title: "Guardrails & Monitoring",
        description:
          "Add input validation, rate limits, fallback states, and cost/latency checks prior to launch.",
      },
    ],
    technologies: [
      "OpenAI API",
      "LLMs",
      "Next.js",
      "TypeScript",
      "Flutter",
      "Python",
      "Firebase",
      "REST APIs",
    ],
    proofPoints: [
      "Built ATS AI CV Builder and Smart Wallet AI Expense Tracker",
      "Intel & Digital India AI Aware + AI Appreciate 2025 certified",
      "5 years in software development, including Next.js web apps and Flutter mobile apps",
      "Available in Dubai, UAE and remotely for startups and businesses",
    ],
    relatedWork: [
      {
        title: "ATS AI CV Builder — AI Web Tool",
        summary: "Next.js + Firebase application generating keyword-aligned resumes for Gulf job markets.",
        href: "/#projects",
      },
      {
        title: "Smart Wallet — AI Expense Tracker",
        summary: "Flutter mobile app analyzing spending patterns and surfacing actionable financial insights.",
        href: "/#projects",
      },
    ],
    faqs: [
      {
        question: "What kind of AI projects can you build as a freelance AI developer in Dubai?",
        answer:
          "I build LLM-powered web and mobile features (smart assistants, document/data analyzers, AI resume and workflow tools), custom customer-support/lead chatbots grounded in your docs, and automated marketing or operations pipelines.",
      },
      {
        question: "Can you add AI features to my existing Next.js or Flutter app?",
        answer:
          "Yes. I design secure server-side API endpoints so API keys stay hidden, implement streaming or structured JSON responses, and integrate the UI natively into your existing React, Next.js, or Flutter codebase.",
      },
      {
        question: "How do you keep AI API costs and hallucinations under control?",
        answer:
          "By choosing the right model size per task, caching repeated queries, grounding responses in your verified data, enforcing strict JSON schemas, and adding deterministic validation and rate limits.",
      },
      {
        question: "Do you work on-site in Dubai or remotely?",
        answer:
          "Both. I am based in Bur Dubai for local UAE consultations and work remotely with startups and companies across the GCC, Europe, North America, and Asia.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((service) => service.slug === slug);
}
