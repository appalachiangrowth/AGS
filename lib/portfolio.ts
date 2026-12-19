/**
 * Everything shown on /portfolio. Edit copy and numbers here.
 * TODO: confirm every result/metric with real data before publishing.
 */

export type WorkKind = "product" | "client" | "service";

/** Real photos (Unsplash license) — a drawn gradient shows if one can't load. */
export const PHOTOS = {
  carSunset: "photo-1600112218627-1a108bf83e1a",
  carWhiteSuv: "photo-1506244856291-8910ea843e81",
  carPickup: "photo-1621786805936-65e5e163c1e9",
  carSedan: "photo-1560267806-265372a71e48",
  carSantaFe: "photo-1646728502468-06d9c7b3c2c2",
  golfBall: "photo-1627955433445-d233480dd65d",
  golfer: "photo-1763042485152-90f540ca8704",
  rugRoom: "photo-1688584270451-a0e8fe6df4e6",
  rugs: "photo-1761639502675-442d396c516f",
  doctor: "photo-1758691462651-611d730c5272",
} as const;

export const unsplash = (id: string, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export type WorkItem = {
  id: string; // anchor on /portfolio
  kind: WorkKind;
  title: string;
  industry: string;
  blurb: string;
  services: string[];
  media:
    | { type: "photo"; src: string; pos?: string; headline?: string; sub?: string }
    | { type: "screenshot"; src: string }
    | { type: "dealer" }
    | { type: "seo" | "marketing" | "web" | "ai" };
  metric?: { value: string; label: string };
  size?: "wide" | "normal";
};

/** Brand logos by work/case id (case ids drop their "case-" prefix). Items without one show no logo chip. */
export const LOGOS: Record<string, string> = {
  "dealer-platform": "/brand/ags-automotive-logo.webp",
  tabibistan: "/clients/tabibistan.webp",
  peerless: "/clients/peerless-auto-sales.webp",
  "happy-motors": "/clients/happy-motors.webp",
  "salem-golf-zone": "/clients/salem-golf-zone.webp",
};
export const logoFor = (id: string) => LOGOS[id.replace(/^case-/, "")];

export const WORK: WorkItem[] = [
  {
    id: "dealer-platform",
    kind: "product",
    title: "AGS Automotive — DealerPlatform",
    industry: "Automotive SaaS",
    blurb: "A multi-tenant platform that runs a dealership: websites, inventory, leads, trade-ins, financing and marketplace posting.",
    services: ["Product", "Web app", "Agentic AI"],
    media: { type: "dealer" },
    metric: { value: "25+", label: "dealers on the platform" },
    size: "wide",
  },
  {
    id: "tabibistan",
    kind: "product",
    title: "Tabibistan — Tele-Hospital",
    industry: "Healthcare",
    blurb: "Online pharmacy, doctor consultations, lab bookings and automated prescription fulfillment with WhatsApp OTP sign-in.",
    services: ["Product", "E-commerce", "Telehealth"],
    media: { type: "screenshot", src: "/images/tabibistan-desktop.png" },
    metric: { value: "+340%", label: "booking efficiency" },
    size: "wide",
  },
  {
    id: "peerless",
    kind: "client",
    title: "Peerless Auto Sales",
    industry: "Automotive",
    blurb: "A fast dealer website with live inventory and an admin dashboard that posts vehicles straight to Facebook.",
    services: ["Website", "SEO", "Marketing"],
    media: { type: "photo", src: PHOTOS.carSunset, pos: "55% 50%", headline: "Quality used cars", sub: "Peerless Auto Sales" },
  },
  {
    id: "happy-motors",
    kind: "client",
    title: "Happy Motors",
    industry: "Automotive",
    blurb: "Dealer website plus Google Business Profile work that brings in local calls and visits.",
    services: ["Website", "Local SEO"],
    media: { type: "photo", src: PHOTOS.carSedan, pos: "50% 45%", headline: "Drive happy", sub: "Happy Motors" },
  },
  {
    id: "salem-golf-zone",
    kind: "client",
    title: "Salem Golf Zone",
    industry: "Sports & recreation",
    blurb: "Indoor golf simulator site with live bay availability, a booking flow and memberships.",
    services: ["Website", "Booking", "SEO"],
    media: { type: "photo", src: PHOTOS.golfBall, pos: "50% 60%", headline: "Indoor golf, any weather", sub: "Salem Golf Zone" },
  },
  {
    id: "ags-rugs",
    kind: "client",
    title: "AGS Rugs",
    industry: "Retail & e-commerce",
    blurb: "An e-commerce rug catalog with visual filters, rich product pages and local SEO.",
    services: ["E-commerce", "SEO"],
    media: { type: "photo", src: PHOTOS.rugRoom, pos: "50% 60%", headline: "Timeless rugs", sub: "AGS Rugs" },
  },
  {
    id: "seo",
    kind: "service",
    title: "SEO",
    industry: "Service",
    blurb: "Local SEO, Google Business Profile and keyword-led content that put clients first when buyers search.",
    services: ["Local SEO", "GBP", "Content"],
    media: { type: "seo" },
    metric: { value: "1,200+", label: "keywords ranked" },
  },
  {
    id: "digital-marketing",
    kind: "service",
    title: "Digital Marketing",
    industry: "Service",
    blurb: "Facebook, Instagram, Google Ads and Marketplace campaigns tracked from first click to sale.",
    services: ["Paid social", "Google Ads", "Retargeting"],
    media: { type: "marketing" },
    metric: { value: "10k+", label: "leads generated" },
  },
  {
    id: "website-development",
    kind: "service",
    title: "Website Development",
    industry: "Service",
    blurb: "Custom websites, dealer sites, booking sites and stores — fast, beautiful and easy to update.",
    services: ["Custom design", "E-commerce", "Speed"],
    media: { type: "web" },
    metric: { value: "50+", label: "websites launched" },
  },
  {
    id: "agentic-ai",
    kind: "service",
    title: "Agentic AI Development",
    industry: "Service",
    blurb: "AI agents that answer leads, book appointments and post inventory around the clock.",
    services: ["AI agents", "Automation", "Integrations"],
    media: { type: "ai" },
  },
];

/** In-depth stories, shown as alternating spotlights. */
export const CASES = [
  {
    id: "case-dealer-platform",
    kind: "Flagship product",
    title: "AGS Automotive — DealerPlatform",
    industry: "Automotive SaaS",
    challenge: "Dealers juggled a website, an inventory tool, marketplace posting and lead inboxes that never talked to each other.",
    built: ["Dealer inventory dashboard and portals", "AI vehicle entry and video import", "Trade-in and financing workflows", "Syndication to CarGurus, Cars.com and Facebook"],
    results: ["Automated inventory sync", "AI visitor intelligence", "25+ dealers onboard"],
    media: { type: "dealer" as const },
  },
  {
    id: "case-tabibistan",
    kind: "Flagship product",
    title: "Tabibistan — Healthcare Tele-Hospital",
    industry: "Healthcare",
    challenge: "Patients needed one place to see a doctor, book lab tests and get medicines delivered — without long queues.",
    built: ["Doctor consultation dashboard", "Online lab test bookings", "Pharmacy order management", "Map-based lab recommendations"],
    results: ["4 unified portals", "+340% booking efficiency", "WhatsApp OTP sign-in"],
    media: { type: "screenshot" as const, src: "/images/tabibistan-desktop.png" },
  },
  {
    id: "case-salem-golf-zone",
    kind: "Client project",
    title: "Salem Golf Zone",
    industry: "Sports & recreation",
    challenge: "An indoor golf venue wanted players to see free simulator bays and book them in seconds, day or night.",
    built: ["Simulator booking interface", "Bay availability scheduler", "Local membership flow"],
    results: ["24/7 simulator bay bookings", "Custom booking engine"],
    media: { type: "photo" as const, src: PHOTOS.golfer, pos: "50% 50%" },
  },
  {
    id: "case-ags-rugs",
    kind: "Client project",
    title: "AGS Rugs",
    industry: "Retail & e-commerce",
    challenge: "A rug business needed a catalog that sells visually and ranks for high-intent local searches.",
    built: ["E-commerce rug catalog", "Visual filter system", "Local SEO and performance tracking"],
    results: ["High-intent local SEO", "Custom inquiry funnel"],
    media: { type: "photo" as const, src: PHOTOS.rugs, pos: "50% 50%" },
  },
];

/** How a project runs, start to finish. */
export const PROCESS = [
  { step: "01", title: "Discover", body: "We learn your market, your buyers and your numbers, then agree on what success looks like." },
  { step: "02", title: "Design", body: "Custom UI and content built around how your customers actually decide — no templates." },
  { step: "03", title: "Build", body: "Fast, accessible sites and apps, connected to the tools you already use." },
  { step: "04", title: "Grow", body: "SEO, campaigns and AI agents keep the leads coming, with clear monthly reporting." },
];
