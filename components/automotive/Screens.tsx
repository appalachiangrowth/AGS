"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  ChevronDown,
  CircleCheck,
  ClipboardList,
  Clock,
  Copy,
  Database,
  Download,
  Eye,
  FileCheck2,
  FileText,
  Flame,
  Globe,
  House,
  LayoutGrid,
  Lock,
  MapPin,
  Megaphone,
  MessageSquare,
  Monitor,
  Newspaper,
  Palette,
  Phone,
  Plus,
  Receipt,
  Repeat,
  ScanLine,
  Search,
  Send,
  Server,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Target,
  Timer,
  TriangleAlert,
  Upload,
  UserCheck,
  UserCog,
  Users,
  Video,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CarArt } from "@/components/home/StackDevices";

/* Every screen is drawn at a fixed 1200 × 760 and scaled to its box with <ScaledScreen>. */
export const SCREEN = { w: 1200, h: 700 };

/** Runs `fn` every `ms` while the element is on screen (and motion is allowed). */
function useTicker(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [inView, reduce, ms]);
  return { ref, tick, inView };
}

/** Counts to `to` once visible. */
function Num({ to, suffix = "", dec = 0 }: { to: number; suffix?: string; dec?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}
      {suffix}
    </span>
  );
}

const PAINTS: string[][] = [
  ["#f4f6fa", "#b7c0d0"],
  ["#e7473c", "#a3201a"],
  ["#2b3a55", "#111a2b"],
  ["#c9ced8", "#7e8796"],
  ["#2f5bff", "#1a2f99"],
  ["#d9c7a3", "#9b8559"],
];

function Thumb({ i = 0, w = 56, h = 36, type = "suv" as "suv" | "sedan" }) {
  return (
    <span className="flex shrink-0 items-end justify-center overflow-hidden rounded-[6px] bg-[linear-gradient(180deg,#eef2fa,#d9e1ef)]" style={{ width: w, height: h }}>
      <CarArt type={type} paint={PAINTS[i % PAINTS.length]} className="w-[92%] translate-y-[8%]" />
    </span>
  );
}

/* ─────────────────────────── Dealer portal shell ─────────────────────────── */

const NAV = [
  { k: "home", label: "Home", Icon: House },
  { k: "inventory", label: "Inventory", Icon: LayoutGrid },
  { k: "leads", label: "Leads & Inquiries", Icon: MessageSquare },
  { k: "themes", label: "Themes & Designs", Icon: Palette },
  { k: "marketing", label: "Marketing", Icon: Megaphone, sub: ["CarGurus", "Facebook", "Visitor intelligence"] },
  { k: "deals", label: "Deals & Bill of Sale", Icon: Receipt },
  { k: "content", label: "Website Content", Icon: Globe },
  { k: "business", label: "Business Details", Icon: Building2 },
  { k: "blog", label: "Blog & News", Icon: Newspaper },
  { k: "team", label: "Team & Permissions", Icon: UserCog },
];

export function DealerShell({ active, sub, children }: { active: string; sub?: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-full bg-[#f4f6fb] font-sans text-[#0b1033]">
      <aside className="flex w-[224px] shrink-0 flex-col bg-[#0c1330] px-3 py-4 text-white">
        <div className="flex items-center gap-2.5 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#2f5bff,#16a2ec)]">
            <CarArt type="sedan" paint={["#ffffff", "#cfe0ff"]} className="w-7" />
          </span>
          <div className="leading-tight">
            <p className="text-[13.5px] font-semibold">Automotive Motors</p>
            <p className="text-[11px] text-white/50">Dealer Portal</p>
          </div>
        </div>
        <div className="mt-4 flex h-9 items-center justify-center gap-1.5 rounded-[10px] bg-[#2f5bff] text-[12.5px] font-semibold">
          <Plus className="h-3.5 w-3.5" /> Add vehicle
        </div>
        <nav className="mt-4 space-y-0.5 text-[12.5px]">
          {NAV.map(({ k, label, Icon, sub: subs }) => (
            <div key={k}>
              <div className={`flex items-center gap-2.5 rounded-[9px] px-2.5 py-[7px] ${active === k ? "bg-white/12 font-semibold text-white" : "text-white/65"}`}>
                <Icon className="h-3.5 w-3.5" />
                {label}
              </div>
              {subs && active === k && (
                <div className="mb-1 ml-[26px] mt-0.5 space-y-0.5 border-l border-white/10 pl-2.5 text-[11.5px]">
                  {subs.map((s) => (
                    <p key={s} className={`rounded-md px-2 py-1 ${sub === s ? "bg-white/10 text-white" : "text-white/45"}`}>
                      {s}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[54px] shrink-0 items-center gap-3 border-b border-[#e6ebf3] bg-white px-6">
          <div className="flex h-8 w-[360px] items-center gap-2 rounded-[9px] bg-[#f3f5fa] px-3 text-[12px] text-[#8a93ab]">
            <Search className="h-3.5 w-3.5" /> Ask me anything…
            <span className="ml-auto rounded-md bg-[#5b4cff] px-1.5 py-0.5 text-[10px] font-semibold text-white">AI</span>
          </div>
          <div className="ml-auto flex items-center gap-3 text-[#5b6480]">
            <span className="flex items-center gap-1 rounded-full border border-[#e6ebf3] px-2.5 py-1 text-[11px] font-medium text-[#2f5bff]">
              <Monitor className="h-3 w-3" /> View website
            </span>
            <Bell className="h-4 w-4" />
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2f5bff] text-[10.5px] font-bold text-white">AM</span>
          </div>
        </header>
        <main className="relative min-h-0 flex-1 overflow-hidden p-6">{children}</main>
      </div>
    </div>
  );
}

function PageTitle({ title, sub, right }: { title: string; sub: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <h3 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h3>
        <p className="mt-0.5 text-[12.5px] text-[#6b7590]">{sub}</p>
      </div>
      {right}
    </div>
  );
}

const card = "rounded-[14px] border border-[#e6ebf3] bg-white shadow-[0_6px_18px_-14px_rgba(26,31,113,.35)]";

/* ─────────────────────────── 1. Visitor intelligence (hero) ─────────────────────────── */

const KPIS = [
  { label: "Visitors · last 7 days", to: 376, note: "11,747 events", Icon: Users, bar: "#2f5bff" },
  { label: "Repeat visitors", to: 94, note: "25% of visitors · 282 new", Icon: Repeat, bar: "#5b45f5" },
  { label: "Vehicle page views", to: 609, note: "Last 7 days", Icon: Eye, bar: "#16a2ec" },
  { label: "Identified leads", to: 10, note: "2.7% conversion", Icon: UserCheck, bar: "#0ea5e9" },
];

const VISITORS = [
  { id: "D067DC", badge: "new", city: "Raleigh, NC", dealer: "Peerless Auto Sales", cars: ["2003 Mazda MX-5"], views: 1, seen: "1 min ago" },
  { id: "4670A7", badge: "hot", visits: 80, city: "Roanoke, VA", dealer: "Peerless Auto Sales", cars: ["2009 Chevrolet Silverado", "2017 Toyota Tacoma"], views: 5, seen: "4 min ago" },
  { id: "DE8EB5", badge: "repeat", visits: 13, city: "Richmond, VA", dealer: "Happy Motors", cars: [], views: 0, seen: "6 min ago" },
  { id: "2DF95B", badge: "hot", visits: 39, city: "Lynchburg, VA", dealer: "Peerless Auto Sales", cars: ["2017 Toyota Tacoma", "2020 Ford Mustang"], views: 9, seen: "12 min ago" },
  { id: "C57964", badge: "new", city: "Charlottesville, VA", dealer: "Happy Motors", cars: ["2008 Chevrolet Trailblazer"], views: 2, seen: "18 min ago" },
  { id: "3DA27B", badge: "repeat", visits: 19, city: "Salem, VA", dealer: "Peerless Auto Sales", cars: ["2004 Toyota 4Runner"], views: 4, seen: "26 min ago" },
  { id: "9B13E0", badge: "new", city: "Blacksburg, VA", dealer: "Happy Motors", cars: ["2015 BMW 528i"], views: 1, seen: "31 min ago" },
  { id: "A7F2C1", badge: "hot", visits: 22, city: "Roanoke, VA", dealer: "Peerless Auto Sales", cars: ["2020 Ford Mustang"], views: 7, seen: "40 min ago" },
] as const;

type Visitor = (typeof VISITORS)[number];

function Badge({ v }: { v: Visitor }) {
  if (v.badge === "new") return <span className="rounded-full bg-[#e8efff] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#2f5bff]">NEW</span>;
  if (v.badge === "hot")
    return (
      <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[linear-gradient(90deg,#ff9f1a,#ff6a3d)] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
        <Flame className="h-2.5 w-2.5" /> HIGH INTENT
      </span>
    );
  return (
    <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#eeeaff] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#5b45f5]">
      <Repeat className="h-2.5 w-2.5" /> {"visits" in v ? v.visits : 0} VISITS
    </span>
  );
}

function VisitorRow({ v, n }: { v: Visitor; n: number }) {
  return (
    <div className="grid grid-cols-[1.7fr_1.35fr_44px_76px] items-center gap-3 border-b border-[#eef1f6] px-4 py-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef2ff] text-[#4b5cf0]">
          <Users className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="whitespace-nowrap text-[13px] font-bold">Visitor #{v.id}</span>
            <Badge v={v} />
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[10.5px] text-[#6b7590]">
            <span className="flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full bg-[#e9f7fb] px-1.5 py-0.5 font-semibold text-[#0e7490]">
              <MapPin className="h-2.5 w-2.5" />
              {v.city}
            </span>
            <span className="truncate">{v.dealer}</span>
          </div>
        </div>
      </div>
      <div className="flex min-w-0 gap-1.5">
        {v.cars.length === 0 ? (
          <span className="text-[11px] text-[#9aa3b8]">Browsed pages · no vehicle viewed</span>
        ) : (
          v.cars.map((c, i) => (
            <span key={c} className="flex min-w-0 items-center gap-1.5 rounded-[8px] border border-[#cdeef6] bg-[#f3fcff] py-1 pl-1 pr-2">
              <Thumb i={n + i} w={34} h={22} />
              <span className="truncate text-[10.5px] font-medium">{c}</span>
            </span>
          ))
        )}
      </div>
      <span className="flex w-fit items-center gap-1 rounded-full border border-[#cdeef6] bg-[#f3fcff] px-2 py-0.5 text-[10.5px] font-semibold text-[#0e7490]">
        <Eye className="h-2.5 w-2.5" />
        {v.views}
      </span>
      <span className="text-right text-[11px] font-semibold">{v.seen}</span>
    </div>
  );
}

const TOP_CARS = [
  { name: "2004 Toyota 4Runner Limited", views: 40, pct: 100 },
  { name: "2020 Ford Mustang I4 Coupe", views: 31, pct: 78 },
  { name: "2009 Chevrolet Silverado LS", views: 28, pct: 70 },
  { name: "2017 Toyota Tacoma SR5", views: 28, pct: 70 },
  { name: "2008 Chevrolet Trailblazer", views: 24, pct: 60 },
];

export function IntelScreen() {
  const { ref, tick } = useTicker(2600);
  const start = tick % VISITORS.length;
  const rows = Array.from({ length: 4 }, (_, i) => VISITORS[(start + VISITORS.length - i) % VISITORS.length]);
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="marketing" sub="Visitor intelligence">
        <PageTitle
          title="Visitor Intelligence"
          sub="Who visits the dealer websites, what they look at and who is ready to buy."
          right={
            <div className="flex gap-1 rounded-[10px] border border-[#e6ebf3] bg-white p-1 text-[11.5px] font-semibold text-[#5b6480]">
              {["Today", "Yesterday", "Last 7 days", "Last 30 days"].map((t) => (
                <span key={t} className={`rounded-[7px] px-2.5 py-1 ${t === "Last 7 days" ? "bg-[#0c1330] text-white" : ""}`}>
                  {t}
                </span>
              ))}
            </div>
          }
        />
        <div className="mt-4 grid grid-cols-4 gap-3">
          {KPIS.map(({ label, to, note, Icon, bar }) => (
            <div key={label} className={`${card} relative overflow-hidden p-4`}>
              <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: bar }} />
              <div className="flex items-start justify-between">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#5b6480]">{label}</p>
                <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#eef2ff] text-[#2f5bff]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1 text-[30px] font-bold leading-none tracking-[-0.02em]">
                <Num to={to} />
              </p>
              <p className="mt-1.5 text-[11px] text-[#6b7590]">{note}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_300px] gap-3">
          <div className={`${card} overflow-hidden`}>
            <div className="flex items-center justify-between border-b border-[#eef1f6] px-4 py-2.5">
              <p className="flex items-center gap-2 text-[13px] font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e]/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
                </span>
                Live visitors
              </p>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#9aa3b8]">Vehicles viewed · last seen</p>
            </div>
            <div className="relative h-[318px] overflow-hidden">
              <AnimatePresence initial={false}>
                {rows.map((v, i) => (
                  <motion.div
                    key={v.id + (tick - i)}
                    layout
                    initial={{ opacity: 0, y: -24, backgroundColor: "#eef4ff" }}
                    animate={{ opacity: 1, y: 0, backgroundColor: "#ffffff" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], backgroundColor: { duration: 1.8 } }}
                  >
                    <VisitorRow v={v} n={i + start} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className={`${card} p-4`}>
            <p className="text-[13px] font-bold">Top viewed vehicles</p>
            <div className="mt-3 space-y-3">
              {TOP_CARS.map((c, i) => (
                <div key={c.name}>
                  <div className="flex items-center gap-2">
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${i === 0 ? "bg-[#2f5bff] text-white" : "bg-[#eef2ff] text-[#2f5bff]"}`}>{i + 1}</span>
                    <span className="truncate text-[11.5px] font-semibold">{c.name}</span>
                    <span className="ml-auto text-[11px] font-bold">{c.views}</span>
                  </div>
                  <div className="ml-7 mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#eef2fb]">
                    <motion.div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#16a2ec,#2f5bff)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-[10px] border border-[#e3ddff] bg-[#f6f4ff] p-2.5">
                <p className="text-[9.5px] font-bold uppercase tracking-wide text-[#5b45f5]">Repeat</p>
                <p className="text-[20px] font-bold text-[#2d237a]">94</p>
              </div>
              <div className="rounded-[10px] border border-[#d8e6ff] bg-[#f3f8ff] p-2.5">
                <p className="text-[9.5px] font-bold uppercase tracking-wide text-[#2f5bff]">New</p>
                <p className="text-[20px] font-bold text-[#1a2f99]">282</p>
              </div>
            </div>
          </div>
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 2. Storefront + themes ─────────────────────────── */

export const THEMES = [
  { name: "Apex Drift", accent: "#ffb21a", bg: ["#141a33", "#3b2a4d"] },
  { name: "Velocity", accent: "#ff4d4d", bg: ["#0f1115", "#2a2f3a"] },
  { name: "Halcyon", accent: "#38bdf8", bg: ["#0b2540", "#14527a"] },
  { name: "Classic", accent: "#e8c372", bg: ["#1b1b1b", "#3a332a"] },
  { name: "Vroomfox", accent: "#ff7a1a", bg: ["#1d1530", "#4a2142"] },
  { name: "Launch Mode", accent: "#7c5cff", bg: ["#0d0b24", "#2a2366"] },
  { name: "Velora", accent: "#34d399", bg: ["#0b1f1a", "#14463a"] },
];

export function StorefrontScreen() {
  const { ref, tick } = useTicker(2400);
  const th = THEMES[tick % THEMES.length];
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden text-white">
      <motion.div className="absolute inset-0" animate={{ background: `linear-gradient(180deg, ${th.bg[0]} 0%, ${th.bg[1]} 78%, #0a0d18 100%)` }} transition={{ duration: 0.9 }} />
      {/* skyline */}
      <svg aria-hidden viewBox="0 0 1200 200" className="absolute bottom-[150px] left-0 w-full opacity-40" preserveAspectRatio="none">
        <path d="M0 200V120h60V80h40v40h50V60h70v60h40V90h60v30h80V40h60v80h50V100h70v20h60V70h80v50h40V90h70v30h60V60h60v60h70V100h70v100Z" fill="#000" />
      </svg>
      <motion.div aria-hidden className="absolute bottom-[170px] left-[58%] h-[180px] w-[420px] rounded-full blur-[80px]" animate={{ backgroundColor: th.accent, opacity: 0.35 }} transition={{ duration: 0.9 }} />
      <div className="relative flex items-center justify-between px-12 pt-7 text-[13px]">
        <span className="rounded-md border border-white/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.2em] text-white/70">YOUR LOGO</span>
        <div className="flex gap-7 text-white/80">
          {["Home", "Inventory", "Financing", "Trade-in", "Contact"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <motion.span className="rounded-full px-4 py-1.5 text-[12px] font-bold text-[#0b1033]" animate={{ backgroundColor: th.accent }} transition={{ duration: 0.9 }}>
          (540) 555-0142
        </motion.span>
      </div>
      <div className="relative mt-20 px-12">
        <p className="font-mono text-[12px] tracking-[0.3em] text-white/60">— USED VEHICLES IN ROANOKE, VA</p>
        <h4 className="mt-4 max-w-[640px] text-[64px] font-black leading-[0.98] tracking-[-0.03em]">
          Find your next vehicle with{" "}
          <motion.span animate={{ color: th.accent }} transition={{ duration: 0.9 }} className="italic">
            confidence
          </motion.span>
        </h4>
        <div className="mt-8 flex gap-3">
          <motion.span className="rounded-full px-6 py-3 text-[14px] font-bold text-[#0b1033]" animate={{ backgroundColor: th.accent }} transition={{ duration: 0.9 }}>
            Explore our inventory →
          </motion.span>
          <span className="rounded-full border border-white/30 px-6 py-3 text-[14px] font-semibold">Talk to our team</span>
        </div>
      </div>
      <div className="absolute bottom-[62px] left-[330px] w-[480px]">
        <CarArt type="suv" paint={["#f4f6fa", "#9aa6ba"]} className="w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.55)]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[70px] bg-[#0a0d18]" />
      {/* theme pill */}
      <div className="absolute bottom-5 left-12 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] backdrop-blur">
        <Palette className="h-3.5 w-3.5" /> Theme:
        <AnimatePresence mode="wait">
          <motion.b key={th.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
            {th.name}
          </motion.b>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function SeoCard() {
  const title = "Used Cars, Trucks & SUVs in Roanoke, VA | Automotive Motors";
  return (
    <div className="w-[380px] rounded-[16px] border border-white bg-white/95 p-4 text-[#0b1033] shadow-[0_30px_60px_-24px_rgba(26,31,113,.55)] backdrop-blur">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[12.5px] font-bold">
          <Globe className="h-3.5 w-3.5 text-[#2f5bff]" /> Pages &amp; URLs
        </p>
        <span className="rounded-full bg-[#e8f8ef] px-2 py-0.5 text-[10px] font-bold text-[#15803d]">12 redirects active</span>
      </div>
      <p className="mt-3 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8a93ab]">Meta title · 58 chars</p>
      <div className="mt-1 rounded-[8px] border border-[#e6ebf3] px-2.5 py-1.5 text-[11px]">{title}</div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#eef2fb]">
        <motion.div className="h-full rounded-full bg-[#22c55e]" initial={{ width: 0 }} whileInView={{ width: "92%" }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
      </div>
      <p className="mt-3 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8a93ab]">Google preview</p>
      <div className="mt-1 rounded-[10px] bg-[#f7f9fc] p-2.5">
        <p className="flex items-center gap-1.5 text-[10px] text-[#5b6480]">
          <Lock className="h-2.5 w-2.5" /> automotivemotors.com
        </p>
        <p className="mt-0.5 text-[13px] leading-snug text-[#1a0dab]">{title}</p>
        <p className="mt-0.5 text-[10.5px] leading-snug text-[#4d5156]">Browse quality used cars, trucks and SUVs in Roanoke, VA. See photos, prices and financing online.</p>
      </div>
    </div>
  );
}

/* ─────────────────────────── 3. Inventory + AI Quick Add ─────────────────────────── */

const VIN = "2T3P1RFV8NW264915";

export function InventoryScreen() {
  const { ref, tick } = useTicker(110);
  const cycle = tick % 90; // ~10 s loop
  const typed = Math.min(VIN.length, Math.max(0, cycle - 4));
  const decoded = cycle > 30;
  const photos = Math.min(18, Math.max(0, Math.floor((cycle - 36) / 1.6)));
  const described = cycle > 66;
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="inventory">
        <PageTitle
          title="Inventory"
          sub="Published vehicles appear online. Drafts and sold vehicles stay hidden."
          right={
            <div className="flex gap-2 text-[11.5px] font-semibold">
              <span className="flex items-center gap-1 rounded-[9px] border border-[#e6ebf3] bg-white px-3 py-1.5 text-[#5b6480]">
                <Download className="h-3.5 w-3.5" /> Export CSV / XML
              </span>
              <span className="flex items-center gap-1 rounded-[9px] bg-[#2f5bff] px-3 py-1.5 text-white">
                <Plus className="h-3.5 w-3.5" /> Add vehicle
              </span>
            </div>
          }
        />
        <div className="mt-4 grid grid-cols-4 gap-3 opacity-60">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className={`${card} overflow-hidden`}>
              <div className="flex h-[96px] items-end justify-center bg-[linear-gradient(180deg,#eef2fa,#d9e1ef)]">
                <CarArt type={i % 2 ? "sedan" : "suv"} paint={PAINTS[i % PAINTS.length]} className="w-[80%] translate-y-[10%]" />
              </div>
              <div className="p-2.5">
                <div className="h-2.5 w-3/4 rounded bg-[#e6ebf3]" />
                <div className="mt-1.5 h-2 w-1/3 rounded bg-[#eef1f6]" />
              </div>
            </div>
          ))}
        </div>
        {/* AI Quick Add modal */}
        <div className="absolute inset-0 grid place-items-center bg-[#0c1330]/35 backdrop-blur-[2px]">
          <div className="w-[560px] rounded-[18px] bg-white p-5 shadow-[0_40px_80px_-30px_rgba(12,19,48,.6)]">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-[15px] font-bold">
                <Sparkles className="h-4 w-4 text-[#5b45f5]" /> AI Quick Add &amp; VIN Decoder
              </p>
              <AnimatePresence>
                {decoded && (
                  <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1 rounded-full bg-[#e8f8ef] px-2.5 py-1 text-[11px] font-bold text-[#15803d]">
                    <CircleCheck className="h-3.5 w-3.5" /> Decoded
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-[10px] border-2 border-[#2f5bff]/50 bg-[#f7f9ff] px-3 py-2.5 font-mono text-[15px] tracking-[0.12em]">
              <ScanLine className="h-4 w-4 text-[#2f5bff]" />
              <span className="text-[#8a93ab]">VIN</span>
              <span>{VIN.slice(0, typed)}</span>
              {typed < VIN.length && <span className="h-4 w-[2px] animate-pulse bg-[#2f5bff]" />}
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto] gap-4">
              <div className="space-y-2">
                {[
                  ["Vehicle", "2022 Toyota RAV4 XLE AWD"],
                  ["Engine", "2.5L 4-cyl · 8-speed automatic"],
                  ["Mileage", "31,240 mi"],
                ].map(([k, v], i) => (
                  <div key={k} className="flex items-center gap-3 text-[12.5px]">
                    <span className="w-16 text-[10px] font-bold uppercase tracking-wide text-[#8a93ab]">{k}</span>
                    {decoded ? (
                      <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="font-semibold">
                        {v}
                      </motion.span>
                    ) : (
                      <span className="h-3 w-40 animate-pulse rounded bg-[#eef1f6]" />
                    )}
                  </div>
                ))}
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#8a93ab]">List price</p>
                <p className="text-[24px] font-bold text-[#2f5bff]">{decoded ? "$29,450" : "—"}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className={`transition-opacity duration-500 ${photos > i * 3 ? "opacity-100" : "opacity-25"}`}>
                  <Thumb i={4} w={64} h={42} type="suv" />
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-[10px] bg-[#f3f5fa] px-3 py-2 text-[11.5px]">
              <span className="flex items-center gap-1.5 font-semibold">
                <Upload className="h-3.5 w-3.5 text-[#2f5bff]" /> {photos}/18 photos uploaded
              </span>
              <span className={`flex items-center gap-1.5 font-semibold ${described ? "text-[#5b45f5]" : "text-[#9aa3b8]"}`}>
                <Sparkles className="h-3.5 w-3.5" /> {described ? "AI description generated" : "Writing description…"}
              </span>
            </div>
          </div>
        </div>
      </DealerShell>
    </div>
  );
}

export function WalkaroundCard() {
  const { ref, tick } = useTicker(1200);
  const step = tick % 5;
  const steps = ["Exterior", "Interior", "Trunk", "Engine bay"];
  return (
    <div ref={ref} className="w-[340px] rounded-[18px] border border-white/10 bg-[#0c1330] p-4 text-white shadow-[0_30px_60px_-24px_rgba(12,19,48,.7)]">
      <div className="flex items-center justify-between text-[12px]">
        <p className="flex items-center gap-1.5 font-bold">
          <Video className="h-3.5 w-3.5" /> Guided walkaround
        </p>
        <span className="flex items-center gap-1 rounded-full bg-[#ef4444]/20 px-2 py-0.5 text-[10px] font-bold text-[#fca5a5]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ef4444]" /> REC · LANDSCAPE
        </span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {steps.map((s, i) => (
          <div key={s} className={`rounded-[10px] border px-1 py-2.5 text-center text-[10px] font-semibold transition-colors duration-500 ${i < step ? "border-[#22c55e]/50 bg-[#22c55e]/15 text-[#86efac]" : i === step ? "border-[#2f5bff] bg-[#2f5bff]/25" : "border-white/10 text-white/50"}`}>
            <span className="mx-auto mb-1 grid h-5 w-5 place-items-center rounded-full bg-white/10">{i < step ? <Check className="h-3 w-3" /> : i + 1}</span>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── 4. CRM ─────────────────────────── */

const STAGES = ["New inquiry", "Contacted", "Test drive", "Closed won"];
const LEADS = [
  { name: "Marcus Hill", car: "2017 Toyota Tacoma SR5", src: "Website", stage: 2, ago: "2h" },
  { name: "Dana Brooks", car: "2020 Ford Mustang", src: "Marketplace", stage: 1, ago: "5h" },
  { name: "Luis Ortega", car: "2009 Chevrolet Silverado", src: "Website", stage: 3, ago: "1d" },
  { name: "Priya Nair", car: "2004 Toyota 4Runner", src: "Call", stage: 0, ago: "12m" },
];

export function CrmScreen() {
  const { ref, tick } = useTicker(1700);
  const mover = tick % 4; // the highlighted card walks through the pipeline
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="leads">
        <PageTitle
          title="Leads & inquiries"
          sub="Customer messages and vehicle inquiries from your website and marketplaces."
          right={
            <span className="flex items-center gap-1 rounded-[9px] border border-[#e6ebf3] bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#5b6480]">
              <Download className="h-3.5 w-3.5" /> Export CSV
            </span>
          }
        />
        <div className={`${card} mt-4 flex items-center gap-3 px-4 py-2.5 text-[11.5px]`}>
          <span className="font-bold uppercase tracking-wide text-[#8a93ab]">Inquiries emailed to</span>
          <span className="rounded-[8px] bg-[#f3f5fa] px-2.5 py-1 font-medium">sales@automotivemotors.com</span>
          <span className="ml-auto flex items-center gap-1 font-semibold text-[#2f5bff]">
            <Send className="h-3.5 w-3.5" /> Send test email
          </span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {STAGES.map((s, si) => (
            <div key={s} className="rounded-[14px] bg-[#eceff7] p-2.5">
              <p className="flex items-center justify-between px-1 text-[11.5px] font-bold">
                {s}
                <span className="rounded-full bg-white px-1.5 text-[10px] text-[#5b6480]">{LEADS.filter((l) => l.stage === si).length + (si === mover ? 1 : 0)}</span>
              </p>
              <div className="mt-2 min-h-[330px] space-y-2">
                {si === mover && (
                  <motion.div layoutId="crm-mover" transition={{ type: "spring", stiffness: 140, damping: 20 }} className="rounded-[11px] border-2 border-[#2f5bff] bg-white p-3 shadow-[0_14px_30px_-14px_rgba(47,91,255,.7)]">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2f5bff] text-[10px] font-bold text-white">JW</span>
                      <div>
                        <p className="text-[12px] font-bold">Jordan Wells</p>
                        <p className="text-[10.5px] text-[#6b7590]">2022 Toyota RAV4 XLE</p>
                      </div>
                    </div>
                    <p className="mt-2 flex items-center gap-1 rounded-md bg-[#fff7e6] px-2 py-1 text-[10px] font-semibold text-[#b45309]">
                      <Clock className="h-3 w-3" /> Follow up tomorrow, 10:00 AM
                    </p>
                  </motion.div>
                )}
                {LEADS.filter((l) => l.stage === si).map((l) => (
                  <div key={l.name} className="rounded-[11px] border border-[#e6ebf3] bg-white p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[12px] font-bold">{l.name}</p>
                      <span className="text-[10px] text-[#9aa3b8]">{l.ago}</span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] text-[#6b7590]">{l.car}</p>
                    <span className="mt-2 inline-block rounded-full bg-[#eef2ff] px-2 py-0.5 text-[9.5px] font-bold text-[#2f5bff]">{l.src}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 5. Vehicle demand ─────────────────────────── */

const DEMAND = [
  { car: "2020 Ford Mustang I4 Coupe", stock: "D037", price: "$13,600", views: 31, unique: 27, repeat: 1, leads: 1, area: "Roanoke, VA", score: 100 },
  { car: "2017 Toyota Tacoma SR5", stock: "D060", price: "$17,500", views: 28, unique: 15, repeat: 4, leads: 2, area: "Richmond, VA", score: 99 },
  { car: "2004 Toyota 4Runner Limited", stock: "D058", price: "$7,800", views: 40, unique: 20, repeat: 5, leads: 0, area: "Lynchburg, VA", score: 98 },
  { car: "2009 Chevrolet Silverado LS", stock: "D059", price: "$13,500", views: 28, unique: 18, repeat: 2, leads: 2, area: "Salem, VA", score: 97 },
  { car: "2015 BMW 528i", stock: "D055", price: "$6,500", views: 20, unique: 13, repeat: 2, leads: 1, area: "Raleigh, NC", score: 66 },
  { car: "2008 Chevrolet Trailblazer", stock: "D029", price: "$3,900", views: 24, unique: 14, repeat: 3, leads: 0, area: "Richmond, VA", score: 61 },
  { car: "2016 Honda Accord EX", stock: "D041", price: "$11,200", views: 17, unique: 12, repeat: 1, leads: 1, area: "Salem, VA", score: 54 },
  { car: "2013 Jeep Wrangler Sport", stock: "D033", price: "$15,900", views: 15, unique: 11, repeat: 2, leads: 0, area: "Blacksburg, VA", score: 48 },
];
const AREAS = [
  ["Roanoke, VA", 38],
  ["Richmond, VA", 30],
  ["Charlottesville, VA", 15],
  ["Lynchburg, VA", 9],
  ["Raleigh, NC", 7],
] as const;

export function DemandScreen() {
  return (
    <div className="h-full w-full">
      <DealerShell active="marketing" sub="Visitor intelligence">
        <PageTitle title="Vehicle demand" sub="Last 7 days · every vehicle scored by views, repeat visits, calls and leads." />
        <div className="mt-4 grid grid-cols-[1fr_250px] gap-3">
          <div className={`${card} overflow-hidden`}>
            <div className="grid grid-cols-[1.9fr_.7fr_.5fr_.5fr_.5fr_.5fr_1fr] gap-2 border-b border-[#eef1f6] bg-[#f8f9fc] px-4 py-2.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8a93ab]">
              <span>Vehicle</span>
              <span>Price</span>
              <span>Views</span>
              <span>Unique</span>
              <span>Repeat</span>
              <span>Leads</span>
              <span className="text-[#2f5bff]">Demand</span>
            </div>
            {DEMAND.map((d, i) => (
              <div key={d.stock} className="grid grid-cols-[1.9fr_.7fr_.5fr_.5fr_.5fr_.5fr_1fr] items-center gap-2 border-b border-[#eef1f6] px-4 py-2.5 text-[12px]">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Thumb i={i + 1} w={58} h={38} type={i % 2 ? "suv" : "sedan"} />
                  <div className="min-w-0">
                    <p className="truncate font-bold">{d.car}</p>
                    <p className="truncate text-[10px] text-[#8a93ab]">
                      Stock #{d.stock} · <MapPin className="inline h-2.5 w-2.5" /> {d.area}
                    </p>
                  </div>
                </div>
                <span>{d.price}</span>
                <span className="font-bold text-[#0e7490]">{d.views}</span>
                <span>{d.unique}</span>
                <span className="flex w-fit items-center gap-0.5 rounded-full bg-[#eeeaff] px-1.5 py-0.5 text-[10px] font-bold text-[#5b45f5]">
                  <Repeat className="h-2.5 w-2.5" />
                  {d.repeat}
                </span>
                <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${d.leads ? "bg-[#eef2ff] text-[#2f5bff]" : "text-[#9aa3b8]"}`}>{d.leads}</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef2fb]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: d.score > 90 ? "linear-gradient(90deg,#ff9f1a,#ff4d4d)" : "linear-gradient(90deg,#16a2ec,#2f5bff)" }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${d.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: i * 0.08 }}
                    />
                  </div>
                  <span className={`w-7 text-right text-[12px] font-bold ${d.score > 90 ? "text-[#ea580c]" : ""}`}>{d.score}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <div className={`${card} p-4`}>
              <p className="flex items-center gap-1.5 text-[12.5px] font-bold">
                <MapPin className="h-3.5 w-3.5 text-[#0e7490]" /> Visitors by area
              </p>
              <div className="mt-3 space-y-2.5">
                {AREAS.map(([a, n], i) => (
                  <div key={a}>
                    <div className="flex justify-between text-[11px]">
                      <span className="font-medium">{a}</span>
                      <b>{n}</b>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#eef2fb]">
                      <motion.div className="h-full rounded-full bg-[#16a2ec]" initial={{ width: 0 }} whileInView={{ width: `${(n / 38) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${card} p-4`}>
              <p className="flex items-center gap-1.5 text-[12.5px] font-bold">
                <Phone className="h-3.5 w-3.5 text-[#2f5bff]" /> Calls &amp; WhatsApp
              </p>
              <p className="mt-2 text-[26px] font-bold">5</p>
              <p className="text-[11px] text-[#6b7590]">5 calls · 0 WhatsApp</p>
              <p className="mt-3 flex items-center gap-1.5 text-[12.5px] font-bold">
                <Target className="h-3.5 w-3.5 text-[#2f5bff]" /> Conversion
              </p>
              <p className="mt-1 text-[26px] font-bold">2.7%</p>
            </div>
          </div>
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 6. CarGurus feed ─────────────────────────── */

const PIPE = [
  { label: "Live inventory", Icon: Database },
  { label: "SFTP · XML · CSV", Icon: Server },
  { label: "Dry-run validator", Icon: ShieldCheck },
  { label: "CarGurus sync", Icon: Send },
];

export function CarGurusScreen() {
  const { ref, tick } = useTicker(900);
  const at = tick % 6;
  const feed = [
    { car: "2017 Toyota Tacoma SR5", vin: "5TFSZ5AN…", status: "ready" },
    { car: "2020 Ford Mustang I4", vin: "1FA6P8TH…", status: "ready" },
    { car: "2004 Toyota 4Runner", vin: "JTEBT17R…", status: "missing" },
    { car: "2009 Chevrolet Silverado", vin: "1GBHK29…", status: "ready" },
    { car: "2015 BMW 528i", vin: "WBA5A5C5…", status: "ready" },
  ];
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="marketing" sub="CarGurus">
        <PageTitle title="CarGurus feed" sub="Generated automatically from your live inventory and sent every day." />
        <div className="mt-4 grid grid-cols-4 gap-3">
          {[
            ["Active", "38"],
            ["Ready", "36"],
            ["Missing details", "2"],
            ["Last feed sent", "Today, 6:00 AM"],
          ].map(([k, v], i) => (
            <div key={k} className={`${card} p-3.5`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8a93ab]">{k}</p>
              <p className={`mt-1 font-bold ${i === 3 ? "text-[15px]" : "text-[26px]"} ${i === 2 ? "text-[#d97706]" : i === 1 ? "text-[#15803d]" : ""}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-[14px] bg-[#0c1330] px-5 py-4 text-white">
          {PIPE.map(({ label, Icon }, i) => (
            <div key={label} className="contents">
              <div className={`flex items-center gap-2 rounded-[10px] px-3 py-2 text-[12px] font-semibold transition-colors duration-500 ${at >= i + 1 ? "bg-[#2f5bff]" : "bg-white/8"}`}>
                <Icon className="h-4 w-4" />
                {label}
              </div>
              {i < PIPE.length - 1 && (
                <div className="relative mx-2 h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
                  <motion.span className="absolute inset-y-0 left-0 bg-[#7fb1ff]" animate={{ width: at >= i + 2 ? "100%" : "0%" }} transition={{ duration: 0.8 }} />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-[12px] border border-[#fde68a] bg-[#fffbeb] px-4 py-2.5 text-[11.5px] text-[#92400e]">
          <TriangleAlert className="h-4 w-4 shrink-0" /> 1 vehicle needs attention before CarGurus can list it: missing trim and photo count under 8.
        </div>
        <div className={`${card} mt-3 overflow-hidden`}>
          {feed.map((f, i) => (
            <div key={f.car} className="flex items-center gap-3 border-b border-[#eef1f6] px-4 py-2.5 text-[12px] last:border-0">
              <Thumb i={i + 2} w={50} h={32} />
              <span className="w-[220px] font-semibold">{f.car}</span>
              <span className="font-mono text-[11px] text-[#8a93ab]">{f.vin}</span>
              <span className="ml-auto">
                {f.status === "ready" ? (
                  <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold transition-colors duration-500 ${at >= 4 ? "bg-[#e8f8ef] text-[#15803d]" : "bg-[#eef2ff] text-[#2f5bff]"}`}>
                    <Check className="h-3 w-3" /> {at >= 4 ? "Sent" : "Ready"}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-[#fff7e6] px-2 py-0.5 text-[10.5px] font-bold text-[#b45309]">
                    <TriangleAlert className="h-3 w-3" /> Missing details
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 7. Facebook poster ─────────────────────────── */

function FbMark({ className = "" }: { className?: string }) {
  return (
    <span className={`grid place-items-center rounded-full bg-[#1877f2] font-bold text-white ${className}`}>
      <span className="translate-y-[1px] text-[0.9em] leading-none">f</span>
    </span>
  );
}

export function FacebookScreen() {
  const { ref, tick } = useTicker(1500);
  const posted = Math.min(3, tick % 6);
  const history = [
    { car: "2017 Toyota Tacoma SR5", where: "Marketplace", ago: "just now" },
    { car: "2020 Ford Mustang I4", where: "Automotive Motors Page", ago: "38 min ago" },
    { car: "2009 Chevrolet Silverado", where: "Marketplace", ago: "2 h ago" },
  ];
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="marketing" sub="Facebook">
        <PageTitle title="FB Poster" sub="Post vehicles to Facebook Marketplace and your Business Pages." />
        <div className={`${card} mt-4 flex items-center gap-3 px-4 py-3`}>
          <FbMark className="h-8 w-8 text-[18px]" />
          <div>
            <p className="text-[13px] font-bold">Facebook connected</p>
            <p className="text-[11px] text-[#6b7590]">Automotive Motors · 2 Pages</p>
          </div>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-[#e8f8ef] px-2.5 py-1 text-[10.5px] font-bold text-[#15803d]">
            <ShieldCheck className="h-3.5 w-3.5" /> Account safe
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[
            ["Marketplace · last 24 h", posted, 5],
            ["Business pages · last 24 h", 1, 5],
          ].map(([k, n, max]) => (
            <div key={k as string} className={`${card} p-4`}>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8a93ab]">{k}</p>
              <p className="mt-1 text-[22px] font-bold">
                {n} / {max} <span className="text-[12px] font-medium text-[#6b7590]">listings used</span>
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eef2fb]">
                <motion.div className="h-full rounded-full bg-[#1877f2]" animate={{ width: `${((n as number) / (max as number)) * 100}%` }} transition={{ duration: 0.6 }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-[1fr_1fr] gap-3">
          <div className={`${card} p-4`}>
            <p className="text-[13px] font-bold">Create a post</p>
            <div className="mt-3 flex items-center justify-between rounded-[9px] border border-[#e6ebf3] px-3 py-2 text-[12px]">
              <span className="flex items-center gap-2">
                <Thumb i={3} w={40} h={26} /> 2022 Toyota RAV4 XLE AWD
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#8a93ab]" />
            </div>
            <div className="mt-3 space-y-1.5 text-[11.5px]">
              {[
                [Shuffle, "Copy and photo order randomised"],
                [Timer, "Cooldown: next post in 14 min"],
                [Copy, "Duplicate check passed"],
              ].map(([I, t], i) => {
                const Icon = I as typeof Shuffle;
                return (
                  <p key={i} className="flex items-center gap-2 rounded-[8px] bg-[#f6f8fc] px-2.5 py-1.5">
                    <Icon className="h-3.5 w-3.5 text-[#2f5bff]" /> {t as string}
                  </p>
                );
              })}
            </div>
            <div className="mt-3 flex h-9 items-center justify-center gap-1.5 rounded-[9px] bg-[#1877f2] text-[12.5px] font-bold text-white">
              <Send className="h-3.5 w-3.5" /> Post now
            </div>
          </div>
          <div className={`${card} p-4`}>
            <p className="text-[13px] font-bold">Posting history</p>
            <div className="mt-2 space-y-2">
              {history.map((h, i) => (
                <motion.div
                  key={h.car + (i === 0 ? tick : "")}
                  initial={i === 0 ? { opacity: 0, y: -8 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[#eef1f6] p-2"
                >
                  <Thumb i={i + 1} w={46} h={30} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-bold">{h.car}</p>
                    <p className="text-[10px] text-[#6b7590]">
                      {h.where} · {h.ago}
                    </p>
                  </div>
                  <CircleCheck className="h-4 w-4 text-[#22c55e]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 8. Deals & forms ─────────────────────────── */

export function DealsScreen() {
  const { ref, tick } = useTicker(900);
  const done = tick % 6;
  const docs = [
    { name: "Bill of sale", Icon: Receipt },
    { name: "Buyer's guide", Icon: FileText },
    { name: "VSA 17A · state form", Icon: FileCheck2 },
    { name: "Deal packet (PDF)", Icon: ClipboardList },
  ];
  return (
    <div ref={ref} className="h-full w-full">
      <DealerShell active="deals">
        <PageTitle title="Deal D-0002" sub="2022 Toyota RAV4 XLE AWD · Jordan Wells" right={<span className="rounded-full bg-[#e8f8ef] px-3 py-1 text-[11px] font-bold text-[#15803d]">Closed won</span>} />
        <div className="mt-4 grid grid-cols-[1.1fr_1fr] gap-3">
          <div className={`${card} p-5`}>
            <div className="flex items-center gap-3">
              <Thumb i={4} w={110} h={70} />
              <div>
                <p className="text-[15px] font-bold">2022 Toyota RAV4 XLE AWD</p>
                <p className="text-[11px] text-[#6b7590]">VIN 2T3P1RFV8NW264915 · 31,240 mi</p>
              </div>
            </div>
            <div className="mt-5 space-y-2.5 text-[12.5px]">
              {[
                ["Sale price", "$29,450"],
                ["Trade-in · 2014 Honda Civic", "− $6,200"],
                ["Dealer processing fee", "$899"],
                ["Financing · 60 mo", "Approved"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-dashed border-[#e6ebf3] pb-2">
                  <span className="text-[#5b6480]">{k}</span>
                  <b>{v}</b>
                </div>
              ))}
              <div className="flex justify-between pt-1 text-[15px]">
                <span className="font-bold">Amount due</span>
                <b className="text-[#2f5bff]">$24,149</b>
              </div>
            </div>
          </div>
          <div className={`${card} p-5`}>
            <p className="text-[13px] font-bold">Documents</p>
            <div className="mt-3 space-y-2">
              {docs.map(({ name, Icon }, i) => (
                <div key={name} className={`flex items-center gap-3 rounded-[11px] border p-3 transition-colors duration-500 ${done > i ? "border-[#bbf7d0] bg-[#f0fdf4]" : "border-[#e6ebf3]"}`}>
                  <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[#eef2ff] text-[#2f5bff]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[12.5px] font-semibold">{name}</span>
                  <span className="ml-auto text-[10.5px] font-bold">{done > i ? <span className="flex items-center gap-1 text-[#15803d]"><Check className="h-3.5 w-3.5" /> Filled</span> : <span className="text-[#9aa3b8]">Waiting</span>}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-9 items-center justify-center gap-1.5 rounded-[9px] bg-[#0c1330] text-[12.5px] font-bold text-white">
              <Download className="h-3.5 w-3.5" /> Print deal packet
            </div>
          </div>
        </div>
      </DealerShell>
    </div>
  );
}

/* ─────────────────────────── 9. Platform admin ─────────────────────────── */

export function AdminScreen() {
  const { ref, tick } = useTicker(2200);
  const hl = tick % 3;
  const rows = [
    { name: "Peerless Auto Sales", domain: "peerlessautosales.com", cars: 39, status: "Healthy", theme: "Apex Drift" },
    { name: "Happy Motors", domain: "happymotors1.com", cars: 52, status: "Healthy", theme: "Velocity" },
    { name: "Summit Ridge Auto", domain: "summitridgeauto.com", cars: 24, status: "Dry-run OK", theme: "Halcyon" },
  ];
  const nav = ["Overview", "Dealerships", "CarGurus audit", "Themes & releases", "SEO & URLs", "State forms (VSA 17A)", "Visitor intelligence"];
  return (
    <div ref={ref} className="flex h-full w-full bg-[#070b1f] font-sans text-white">
      <aside className="w-[220px] shrink-0 border-r border-white/8 px-3 py-5">
        <p className="px-2 text-[13px] font-bold text-[#7fb1ff]">AGS Platform Admin</p>
        <div className="mt-4 space-y-0.5 text-[12px]">
          {nav.map((n, i) => (
            <p key={n} className={`rounded-[9px] px-2.5 py-[7px] ${i === 0 ? "bg-[#2f5bff] font-semibold" : "text-white/55"}`}>
              {n}
            </p>
          ))}
        </div>
      </aside>
      <div className="flex-1 p-7">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-[22px] font-bold">Multi-dealership control</h3>
            <p className="text-[12px] text-white/50">Accounts, themes, CarGurus audits, SEO and VSA 17A compliance.</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-[#2f5bff]/50 bg-[#2f5bff]/15 px-3 py-1 text-[11px] font-semibold text-[#9cc0ff]">
            <FileCheck2 className="h-3.5 w-3.5" /> VSA 17A state forms ready
          </span>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-3">
          {[
            ["Dealerships", "25+"],
            ["Vehicles live", "1,140"],
            ["Feeds sent today", "25"],
            ["Releases this month", "3"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[14px] border border-white/8 bg-white/[.04] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-white/45">{k}</p>
              <p className="mt-1 text-[26px] font-bold">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 overflow-hidden rounded-[14px] border border-white/8 bg-white/[.03]">
          {rows.map((r, i) => (
            <div key={r.name} className={`grid grid-cols-[1.3fr_1.3fr_.6fr_.9fr_.8fr_auto] items-center gap-3 border-b border-white/6 px-5 py-4 text-[12.5px] transition-colors duration-500 last:border-0 ${hl === i ? "bg-[#2f5bff]/12" : ""}`}>
              <span className="font-bold">{r.name}</span>
              <span className="text-[#7fb1ff]">{r.domain}</span>
              <span className="text-white/60">{r.cars} cars</span>
              <span className="text-white/60">{r.theme}</span>
              <span className={`font-semibold ${r.status === "Healthy" ? "text-[#4ade80]" : "text-[#facc15]"}`}>● {r.status}</span>
              <span className={`flex items-center gap-1 rounded-[8px] border px-2.5 py-1 text-[11px] font-semibold transition-colors duration-500 ${hl === i ? "border-[#2f5bff] bg-[#2f5bff]" : "border-white/15"}`}>
                <ArrowUpRight className="h-3 w-3" /> Support impersonate
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[14px] border border-white/8 bg-white/[.03] p-4">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold">Leads across all dealerships · last 14 days</span>
            <span className="text-[#4ade80]">▲ 18%</span>
          </div>
          <div className="mt-3 flex h-[70px] items-end gap-2">
            {[30, 42, 38, 55, 48, 62, 58, 66, 61, 74, 70, 82, 78, 92].map((v, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-t-[4px] bg-[linear-gradient(180deg,#5b8cff,#2f5bff55)]"
                initial={{ height: 0 }}
                whileInView={{ height: `${v}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.04 }}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 text-[12px]">
          {[
            [Palette, "Velocity 1.4.2 rolled out to 9 sites"],
            [ShieldCheck, "CarGurus audit: 0 blocking issues"],
            [Globe, "SEO: 312 vehicle URLs regenerated"],
          ].map(([I, t], i) => {
            const Icon = I as typeof Palette;
            return (
              <p key={i} className="flex items-center gap-2 rounded-[12px] border border-white/8 bg-white/[.03] px-3 py-2.5 text-white/75">
                <Icon className="h-4 w-4 text-[#7fb1ff]" /> {t as string}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export { FbMark };

/** Compact, animated CarGurus feed pipeline for overlaying on the real inventory screenshot. */
export function PipelineCard() {
  const { ref, tick } = useTicker(900);
  const at = tick % 6;
  return (
    <div ref={ref} className="rounded-[16px] border border-white/10 bg-[#0c1330]/95 p-4 text-white shadow-[0_30px_60px_-24px_rgba(12,19,48,.7)] backdrop-blur">
      <div className="flex items-center justify-between text-[12px]">
        <p className="font-bold">CarGurus feed</p>
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors duration-500 ${at >= 4 ? "bg-[#22c55e]/20 text-[#86efac]" : "bg-white/10 text-white/60"}`}>{at >= 4 ? "Sent · 6:00 AM" : "Building…"}</span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {PIPE.map(({ label, Icon }, i) => (
          <div key={label} className={`rounded-[10px] border px-1.5 py-2 text-center text-[9.5px] font-semibold leading-tight transition-colors duration-500 ${at >= i + 1 ? "border-[#2f5bff] bg-[#2f5bff]/30" : "border-white/10 text-white/50"}`}>
            <Icon className="mx-auto mb-1 h-3.5 w-3.5" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
