/**
 * All homepage copy lives here so you can edit text without touching components.
 * Search this file for "TODO" to find every placeholder that needs real data.
 */

export const site = {
  name: "Appalachian Growth Solutions",
  shortName: "AGS",
  url: "https://appalachiangrowthsolutions.com",
  description:
    "Appalachian Growth Solutions delivers SEO, digital marketing, website development and agentic AI that grow real businesses — from automotive dealerships to healthcare, retail and entertainment.",
  email: "hello@appalachiangrowthsolutions.com", // TODO: confirm public contact email
  dealerLogin: "https://dealer.appalachiangrowthsolutions.com",
  /** Legal pages on this site (app/privacy-policy and app/delete-account). */
  privacyPolicy: "/privacy-policy",
  deleteAccount: "/delete-account",
  /** Self-serve demo account on the dealer portal. */
  demoSignup: "https://dealer.appalachiangrowthsolutions.com/signup",
};

export type ProductKey = "automotive" | "tabibistan" | "sports" | "rugs";

export const products: {
  key: ProductKey;
  name: string;
  short: string;
  eyebrow: string;
  headline: string;
  body: string;
  href: string;
  points: string[];
}[] = [
  {
    key: "automotive",
    name: "AGS Automotive",
    short: "Dealer websites, inventory and marketplace posting in one platform.",
    eyebrow: "Dealerships run on one connected platform",
    headline: "The operating system for modern dealerships",
    body: "Dealer websites, a full dealer portal, inventory management, CarGurus feeds, Facebook Marketplace posting and a mobile dealer app — all on one multi-tenant platform.",
    href: "/automotive",
    points: ["Dealer portal & mobile app", "CarGurus feed", "Marketplace posting"],
  },
  {
    key: "tabibistan",
    name: "Tabibistan",
    short: "Online pharmacy, doctor consultations and telehealth.",
    eyebrow: "Healthcare, delivered digitally",
    headline: "Care, consults and prescriptions in a single app",
    body: "A full-stack healthcare e-commerce and telehealth platform: online pharmacy ordering, doctor consultations, WhatsApp OTP sign-in and automated prescription fulfillment.",
    href: "/automotive#tabibistan",
    points: ["Online pharmacy", "Doctor consultations", "WhatsApp OTP login"],
  },
  {
    key: "sports",
    name: "Indoor Sports",
    short: "Golf simulators, bays and real-time booking.",
    eyebrow: "Play all year, book in seconds",
    headline: "Indoor golf and sports, engineered for fun",
    body: "Simulator bays, leagues and events with real-time availability, online booking and memberships — a premium venue experience from the first tap to the final swing.",
    href: "/automotive#indoor-sports",
    points: ["Simulator bays", "Live booking", "Leagues & events"],
  },
  {
    key: "rugs",
    name: "AGS Rugs",
    short: "A premium e-commerce rugs brand we built and run.",
    eyebrow: "Commerce we build and operate ourselves",
    headline: "Handpicked rugs, sold beautifully online",
    body: "A rugs brand designed, built and grown in-house — fast storefront, rich product pages and SEO that brings buyers in. Proof of everything we sell to clients.",
    href: "/automotive#rugs",
    points: ["Custom storefront", "Product SEO", "Conversion-tuned checkout"],
  },
];

export const services = [
  {
    key: "seo",
    name: "SEO",
    short: "Rank where your customers search.",
    body: "Local SEO, Google Business Profile management and keyword-driven content that move you up the results and turn searches into calls, visits and sales.",
    bullets: ["Local SEO & Google Business Profile", "Keyword research & content strategy", "Technical audits & monthly ranking reports"],
  },
  {
    key: "marketing",
    name: "Digital Marketing",
    short: "Campaigns that bring real leads.",
    body: "Paid social, Google Ads, Facebook Marketplace and email campaigns built around one goal: more qualified leads for less money, tracked down to the sale.",
    bullets: ["Facebook, Instagram & Google Ads", "Lead generation & retargeting", "Clear reporting on cost per lead"],
  },
  {
    key: "web",
    name: "Website Development",
    short: "Fast, beautiful sites that sell.",
    body: "Custom websites, e-commerce stores and dealership sites — designed to convert, engineered to load instantly and easy for your team to update.",
    bullets: ["Custom design, no templates", "E-commerce, dealer & booking sites", "Built for speed and Core Web Vitals"],
  },
  {
    key: "ai",
    name: "Agentic AI Development",
    short: "AI agents that do the work for you.",
    body: "Custom AI agents that answer leads, book appointments, post inventory and run repetitive workflows around the clock — connected to the tools you already use.",
    bullets: ["AI chat & lead follow-up agents", "Workflow automation across your apps", "Built on your data, with human oversight"],
  },
];

/** The two platforms AGS builds and runs itself (shown under "Products" in the header). */
export const coreProducts = products.filter((p) => p.key === "automotive" || p.key === "tabibistan");

/** Client work (shown under "Our Clients" in the header and on /portfolio). */
export const clients = [
  { key: "peerless", name: "Peerless Auto Sales", short: "Dealer website, inventory and admin dashboard.", industry: "Automotive", href: "/portfolio#peerless" },
  { key: "happy", name: "Happy Motors", short: "Dealer website and Google Business Profile growth.", industry: "Automotive", href: "/portfolio#happy-motors" },
  { key: "golf", name: "Salem Golf Zone", short: "Indoor golf simulator booking website.", industry: "Sports & recreation", href: "/portfolio#salem-golf-zone" },
  { key: "rugs", name: "AGS Rugs", short: "E-commerce rug catalog with local SEO.", industry: "Retail & e-commerce", href: "/portfolio#ags-rugs" },
];

export const nav = {
  products: coreProducts.map((p) => ({ label: p.name, desc: p.short, href: p.key === "automotive" ? "/automotive" : "/portfolio#tabibistan", key: p.key })),
  clients: clients.map((c) => ({ label: c.name, desc: c.short, href: c.href, key: c.key })),
  services: services.map((s) => ({ label: s.name, desc: s.short, href: `/#services`, key: s.key })),
  links: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "Company", href: "/#company" },
    { label: "Pricing", href: "#contact" },
  ],
};

/** Client and product logos shown in the strip under the homepage hero. `h` is the display height in px (balances wide vs tall marks). */
export const marquee = [
  { name: "Peerless Auto Sales", src: "/clients/peerless-auto-sales.webp", w: 778, h: 200, display: 42 },
  { name: "Happy Motors", src: "/clients/happy-motors.webp", w: 321, h: 200, display: 56 },
  { name: "Tabibistan", src: "/clients/tabibistan.webp", w: 234, h: 200, display: 62 },
  { name: "Salem Golf Zone", src: "/clients/salem-golf-zone.webp", w: 306, h: 200, display: 56 },
  { name: "AGS Automotive", src: "/brand/ags-automotive-logo.webp", w: 900, h: 409, display: 48 },
];

/** The four services shown in the pinned 3D-cube section right after the hero. */
export const storySteps = [
  {
    kicker: "01 — SEO",
    title: "Show up first when customers search.",
    body: "Local SEO, Google Business Profile and content built from real keyword data put you in front of buyers at the exact moment they are looking.",
    tag: "SEO",
  },
  {
    kicker: "02 — Digital Marketing",
    title: "Turn attention into real leads.",
    body: "Facebook, Instagram, Google Ads and Marketplace campaigns that reach the right buyers — tracked from the first click to the final sale.",
    tag: "Digital Marketing",
  },
  {
    kicker: "03 — Website Development",
    title: "Websites built to win the sale.",
    body: "Fast, custom websites, e-commerce stores and dealer sites with clear offers and frictionless forms — every page designed to earn the call, booking or order.",
    tag: "Website Development",
  },
  {
    kicker: "04 — Agentic AI Development",
    title: "Let AI agents do the heavy lifting.",
    body: "Custom AI agents that answer leads in seconds, book appointments, post inventory and follow up around the clock — connected to the tools you already use.",
    tag: "Agentic AI",
  },
];

export const caseStudies = [
  { client: "Peerless Auto Sales", type: "Dealer website + portal", result: "TODO: add a real result", accent: "#5b4cff", product: "automotive" as const },
  { client: "Happy Motors", type: "Dealer website + Google Business Profile", result: "TODO: add a real result", accent: "#ff6a3d", product: "automotive" as const },
  { client: "Tabibistan", type: "Healthcare e-commerce & telehealth", result: "TODO: add a real result", accent: "#0e7c5a", product: "tabibistan" as const },
  { client: "AGS Rugs", type: "E-commerce storefront + SEO", result: "TODO: add a real result", accent: "#a960ee", product: "rugs" as const },
  { client: "Indoor Golf", type: "Venue website + booking", result: "TODO: add a real result", accent: "#ff3d9a", product: "sports" as const },
];

/** TODO: replace every value with real numbers. */
export const stats = [
  { value: 50, suffix: "+", label: "Websites launched" },
  { value: 25, suffix: "+", label: "Dealers on the platform" },
  { value: 1200, suffix: "+", label: "Keywords ranked" },
  { value: 10, suffix: "k+", label: "Leads generated" },
];

/** TODO: replace with real client quotes. These are clearly placeholders — do not publish as-is. */
export const testimonials = [
  {
    quote: "Placeholder — add a real quote from a dealership client describing what changed after launching with AGS.",
    name: "Client name",
    role: "Owner, Dealership",
  },
  {
    quote: "Placeholder — add a real quote from an SEO client about rankings, calls or leads.",
    name: "Client name",
    role: "Marketing lead",
  },
  {
    quote: "Placeholder — add a real quote from a website client about the design and build process.",
    name: "Client name",
    role: "Founder",
  },
];

export const footer = {
  mission: "Software, websites and SEO that help real businesses grow — built in the spirit of the Appalachian ridge: steady, strong and always climbing.",
  columns: [
    {
      title: "Products",
      links: [
        { label: "AGS Automotive", href: "/automotive" },
        { label: "Tabibistan", href: "/portfolio#tabibistan" },
        { label: "Dealer login", href: site.dealerLogin },
      ],
    },
    { title: "Services", links: services.map((s) => ({ label: s.name, href: `/#services` })) },
    { title: "Our Clients", links: [...clients.map((c) => ({ label: c.name, href: c.href })), { label: "Full portfolio", href: "/portfolio" }] },
    {
      title: "Company",
      links: [
        { label: "About", href: "/#company" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Careers", href: "#careers" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
  // TODO: add your real social profile URLs
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};
