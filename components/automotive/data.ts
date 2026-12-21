/** Content for the AGS Automotive product page. Times are chapter starts in /videos/ags-platform-demo.mp4. */

export const TOUR = {
  /* full platform demo, 4K source (web encode at 1440p); chapter starts follow its captions and scene cuts */
  src: "/videos/ags-platform-demo.mp4",
  poster: "/videos/ags-platform-demo-poster.jpg",
  length: "2:56",
  chapters: [
    { t: 0, label: "Dashboard & AI command bar" },
    { t: 12, label: "Inventory & AI VIN decoder" },
    { t: 36, label: "Walkaround video listings" },
    { t: 53, label: "Website, themes & storefront" },
    { t: 86, label: "Leads, visitors & CRM" },
    { t: 125, label: "Syndication, deals & forms" },
  ],
};

export type ModuleId = "websites" | "design" | "content" | "inventory" | "crm" | "intelligence" | "cargurus" | "facebook" | "deals" | "tools" | "admin";

/** Real screen recordings and screenshots live in /public/automotive. */
export type Media =
  | { kind: "clip"; src: string; poster: string; w: number; h: number }
  | { kind: "img"; src: string; w: number; h: number }
  | { kind: "mock" };

export type Overlay = { src: string; w: number; h: number; pos: "br" | "bl" | "tr"; width: string; label?: string } | { mock: "pipeline"; pos: "br" | "bl" | "tr"; width: string };

export type Module = {
  id: ModuleId;
  short: string;
  eyebrow: string;
  title: string;
  lead: string;
  points: string[];
  chips: string[];
  /** chapter in the tour video, if the video covers it */
  t?: number;
  url: string;
  media: Media;
  overlays?: Overlay[];
};

const A = "/automotive";
const clip = (name: string): Media => ({ kind: "clip", src: `${A}/${name}.mp4`, poster: `${A}/${name}.jpg`, w: 1440, h: 665 });
const shot = (name: string, w = 1600, h = 739): Media => ({ kind: "img", src: `${A}/${name}.webp`, w, h });

export const MODULES: Module[] = [
  {
    id: "websites",
    short: "Live website",
    eyebrow: "Dealer websites",
    title: "A fast storefront on your own domain, fed by live inventory.",
    lead: "Every dealership gets a mobile-first website that shows each vehicle you publish, with financing and trade-in requests built into every vehicle page.",
    points: [
      "Custom domain storefront with SSL",
      "Inventory, vehicle pages and photo galleries update instantly",
      "Apply for financing and value-my-trade-in on every car",
      "Click-to-call, directions and Facebook links",
      "Pages & URLs engine: slugs, meta titles, canonicals and 301 redirects",
    ],
    chips: ["Custom domain", "Financing & trade-in", "SEO built in"],
    t: 20,
    url: "sites.appalachiangrowthsolutions.com/inventory",
    media: clip("clip-site"),
    overlays: [{ src: `${A}/seo-pages.webp`, w: 1449, h: 762, pos: "bl", width: "34%", label: "Pages & URLs" }],
  },
  {
    id: "design",
    short: "Themes",
    eyebrow: "Themes & design studio",
    title: "Pick a design, see it live, switch any time.",
    lead: "Browse ready-made themes like Classic, Apex Drift and Halcyon with a live preview of your own site. Need something custom? Describe it, add a voice note or reference images, and track the request.",
    points: [
      "Theme gallery with a live preview of your website",
      "Brand color presets or match your logo",
      "Add pages and build your own theme",
      "Requests with voice notes, images and status from our team",
    ],
    chips: ["Live preview", "Brand colors", "Custom requests"],
    url: "dealer.appalachiangrowthsolutions.com/dealer/design",
    media: clip("clip-design"),
    overlays: [{ src: `${A}/crop-requests.webp`, w: 900, h: 398, pos: "br", width: "40%", label: "My requests" }],
  },
  {
    id: "content",
    short: "Website content",
    eyebrow: "Website content",
    title: "Write it once. Every design uses it.",
    lead: "Edit the words on every page with a live preview beside you. Headlines, intros, featured vehicles and footers save once and carry across whichever theme you choose.",
    points: [
      "Home, about, contact, inventory, blog and footer text",
      "Live preview on desktop and mobile while you type",
      "Suggested text and *star* highlights in headlines",
      "Earlier versions you can restore",
      "Google & sharing and photo branding settings",
    ],
    chips: ["Live preview", "Version history", "Suggested text"],
    url: "dealer.appalachiangrowthsolutions.com/dealer/content",
    media: clip("clip-content"),
  },
  {
    id: "inventory",
    short: "Inventory",
    eyebrow: "Inventory & publishing",
    title: "Add a car once. It goes to your site, CarGurus and Facebook.",
    lead: "See every vehicle with price, mileage, status and where it is listed. The vehicle editor checks required details, puts photos on a studio background and publishes everywhere in one click.",
    points: [
      "Inventory list with status, price, mileage and listing badges",
      "Photo Studio: studio background on upload, drag to reorder",
      "Ready-to-publish checklist with required details",
      "Publish to your website, CarGurus and Facebook together",
      "VIN decode, AI Quick Add and CSV/XML import",
    ],
    chips: ["Photo Studio", "One-click publish", "VIN decode"],
    t: 50,
    url: "dealer.appalachiangrowthsolutions.com/dealer/inventory",
    media: clip("clip-inventory"),
    overlays: [{ src: `${A}/crop-editor.webp`, w: 900, h: 351, pos: "br", width: "44%", label: "Vehicle editor · Photo Studio" }],
  },
  {
    id: "crm",
    short: "Leads",
    eyebrow: "Leads & inquiries",
    title: "Every inquiry in one inbox, with the buyer's full story.",
    lead: "General questions, vehicle inquiries, financing and trade-in requests land in one place. Open any lead to see every page they visited, how far they scrolled, call clicks and where they are.",
    points: [
      "One inbox for vehicle, financing and trade-in requests",
      "Hot lead, repeat visitor and viewed-car badges",
      "Visit timeline: pages, scroll depth and time on site",
      "Status, private notes and email alerts to your team",
      "Search by name, email, phone or message, export to CSV",
    ],
    chips: ["Hot leads", "Visit timeline", "Email alerts"],
    t: 85,
    url: "dealer.appalachiangrowthsolutions.com/dealer/leads",
    media: shot("rv-leads"),
    overlays: [{ src: `${A}/rv-lead-detail.webp`, w: 1100, h: 899, pos: "tr", width: "40%", label: "Lead detail · visit timeline" }],
  },
  {
    id: "intelligence",
    short: "Visitor intelligence",
    eyebrow: "Visitor intelligence",
    title: "See who is shopping, what they want and who is ready to buy.",
    lead: "Visitors, repeat visitors, vehicle page views, calls and identified leads for every dealership. Each car gets a demand score from views, repeat visits, calls and leads.",
    points: [
      "Daily visitors, repeat visitors and vehicle page views",
      "Live visitor feed with high-intent badges",
      "Demand score for every vehicle in stock",
      "Visitors by city, state and country",
      "Call and WhatsApp clicks, and leads linked to visitors",
    ],
    chips: ["High intent", "Demand score", "By area"],
    url: "dealer.appalachiangrowthsolutions.com/platform/intelligence",
    media: { kind: "img", src: `${A}/intel-demand.webp`, w: 1474, h: 775 },
    overlays: [{ src: `${A}/intel-kpis.webp`, w: 1509, h: 730, pos: "tr", width: "42%", label: "Last 7 days" }],
  },
  {
    id: "cargurus",
    short: "CarGurus",
    eyebrow: "Automated CarGurus syndication",
    title: "Your CarGurus feed builds and sends itself.",
    lead: "Inventory shows which cars are CarGurus-ready and exactly what is missing on the rest. The feed is generated from live data and delivered over SFTP, XML or CSV after a dry-run check.",
    points: [
      "CarGurus status on every vehicle: ready or details missing",
      "Daily SFTP, XML and CSV feeds from live data",
      "Dry-run validation before anything is sent",
      "Zero manual CSV exports",
    ],
    chips: ["SFTP · XML · CSV", "Dry-run", "Per-car audit"],
    t: 110,
    url: "dealer.appalachiangrowthsolutions.com/dealer/inventory",
    media: shot("rv-inventory"),
    overlays: [{ mock: "pipeline", pos: "br", width: "44%" }],
  },
  {
    id: "facebook",
    short: "Facebook",
    eyebrow: "Facebook automation",
    title: "Post to Marketplace and your Pages without the copy-paste.",
    lead: "Choose a vehicle and the FB Poster fills in the listing, photos, description and hashtags. Daily limits, cooldowns and duplicate checks keep your accounts safe.",
    points: [
      "Facebook Marketplace and Business Pages",
      "Vehicle details and photos filled in for you",
      "Emoji, description and hashtag helpers",
      "Rate limits, cooldowns and duplicate protection",
      "Posting history for every vehicle",
    ],
    chips: ["Marketplace", "Cooldown guards", "No duplicates"],
    t: 135,
    url: "dealer.appalachiangrowthsolutions.com/dealer/facebook",
    media: shot("rv-facebook"),
  },
  {
    id: "deals",
    short: "Deals & forms",
    eyebrow: "Deals & paperwork",
    title: "From handshake to signed paperwork in one place.",
    lead: "Build the deal with buyer, vehicle, trade-in and financing, then print every document from the same screen. State forms are filled in for you.",
    points: ["Deal sheets with trade-in and financing", "Bill of sale and buyer's guide", "VSA 17A state forms filled automatically", "One-click deal packet as a PDF"],
    chips: ["Bill of sale", "VSA 17A", "Deal packet"],
    url: "dealer.appalachiangrowthsolutions.com/dealer/deals",
    media: { kind: "mock" },
  },
  {
    id: "tools",
    short: "Blog & team",
    eyebrow: "Blog, business details & team",
    title: "Blog posts, business details and staff access, all built in.",
    lead: "Write SEO articles with a full editor, keep your name, phone, address and logo in one place, and give every staff member exactly the access they need.",
    points: [
      "Blog editor with cover image, categories, tags and Google title",
      "Custom URL slugs for every post",
      "Business details and logo shown on every page and feed",
      "Team members with roles: dealership admin, sales staff or custom",
      "Turn each area on or off per person",
    ],
    chips: ["Blog & SEO", "Roles", "Business details"],
    url: "dealer.appalachiangrowthsolutions.com/dealer/blog",
    media: shot("rv-blog"),
    overlays: [{ src: `${A}/crop-team.webp`, w: 900, h: 420, pos: "br", width: "44%", label: "Team & permissions" }],
  },
  {
    id: "admin",
    short: "Platform admin",
    eyebrow: "Platform admin command center",
    title: "Run every dealership from one command center.",
    lead: "For operators and agencies: manage accounts, themes and releases, CarGurus audits and SEO across every dealership, and step into any portal to help a customer.",
    points: ["Multi-dealership overview with health status", "Themes and releases rolled out across sites", "CarGurus audits and SEO at scale", "One-click support impersonation", "State forms (VSA 17A) compliance"],
    chips: ["Multi-dealer", "Impersonate", "Releases"],
    t: 165,
    url: "admin.appalachiangrowthsolutions.com/platform",
    media: { kind: "mock" },
  },
];

export const SPRAWL = [
  { label: "Website builder", note: "$299 / mo", x: -330, y: -110 },
  { label: "Separate CRM", note: "$149 / mo", x: -300, y: 110 },
  { label: "Inventory spreadsheets", note: "Manual sync", x: 300, y: -120 },
  { label: "Manual FB posts", note: "14 hrs / week", x: 20, y: -170 },
  { label: "CarGurus CSVs", note: "Error-prone", x: 320, y: 105 },
];
