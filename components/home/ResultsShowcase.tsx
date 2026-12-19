"use client";

import {
  motion,
  useInView,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useIsMobile } from "@/lib/useIsMobile";

/**
 * "Results & Case Studies — Real work. Measurable progress."
 *
 * An isometric stage built with real CSS 3D (orthographic, no perspective):
 *   - a floor plane tilted rotateX(60deg) rotateZ(-45deg),
 *   - four platforms (Tabibistan, Automotive, Salem Golf Zone, AGS Rugs) linked to a
 *     glowing hub by four roads, with result chips lying on the roads,
 *   - devices on each platform (flat tablets/phones, laptops whose lids really open).
 *
 * Motion:
 *   on enter  — floor + roads draw in, platforms grow, devices drop in, laptop lids open,
 *               chips pop up, case-study text slides in from the sides;
 *   always    — light pulses run along the roads into the hub, chips and devices float,
 *               the hub breathes;
 *   on scroll — the whole stage turns a few degrees (parallax);
 *   on hover  — hovering a case-study card lifts and lights up its platform.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const STAGE_W = 1360;
const STAGE_H = 680;
const FLOOR = 860; // floor plane size in px (before the tilt)
const C = FLOOR / 2; // floor center
const PLAT = 256; // platform size
const DIST = 296; // platform center distance from the hub
const P3: CSSProperties = { transformStyle: "preserve-3d" };

type CaseItem = {
  key: "tabib" | "auto" | "golf" | "rugs";
  badge: string;
  title: string;
  bullets: string[];
  card: { title: string; items: string[] };
  pos: string; // stage position (screen space)
  from: number; // x offset the text slides in from
};

const CASES: CaseItem[] = [
  {
    key: "tabib",
    badge: "Flagship Product",
    title: "Tabibistan — Healthcare Tele\u2011Hospital",
    bullets: ["Online lab test bookings", "Doctor consultation dashboard", "Pharmacy order management", "Map & direction-based lab recommendations"],
    card: { title: "In-House Healthcare Product", items: ["4 unified portals", "+340% booking efficiency"] },
    pos: "left-0 top-[14px]",
    from: -60,
  },
  {
    key: "auto",
    badge: "Flagship Product",
    title: "Automotive / DealerPlatform",
    bullets: ["Dealer inventory dashboard", "AI vehicle entry", "Trade-in workflows", "Syndication feeds"],
    card: { title: "In-House Automotive SaaS", items: ["Automated inventory sync", "AI visitor intelligence"] },
    pos: "right-0 top-[14px]",
    from: 60,
  },
  {
    key: "golf",
    badge: "Client Project",
    title: "Salem Golf Zone",
    bullets: ["Indoor golf simulator booking interface", "Bay availability scheduler", "Local membership flow"],
    card: { title: "Client Case Study", items: ["24/7 simulator bay bookings", "Custom booking engine"] },
    pos: "left-0 top-[405px]",
    from: -60,
  },
  {
    key: "rugs",
    badge: "Client Project",
    title: "AGS Rugs",
    bullets: ["E-commerce rug catalog", "Visual filter system", "Local SEO performance metrics"],
    card: { title: "Client Case Study", items: ["High-intent local SEO dominance", "Custom inquiry funnel"] },
    pos: "right-0 top-[405px]",
    from: 60,
  },
];

// platform centers on the floor (floor +x points up-right on screen, +y down-right)
const PLATFORMS: Record<CaseItem["key"], { x: number; y: number; order: number }> = {
  tabib: { x: C, y: C - DIST, order: 0 },
  auto: { x: C + DIST, y: C, order: 1 },
  golf: { x: C - DIST, y: C, order: 2 },
  rugs: { x: C, y: C + DIST, order: 3 },
};

// result chips lying on the roads
const CHIPS = [
  { label: "4 Connected Roles", x: C, y: C - 104, rot: 90 },
  { label: "+380% Leads", x: C + 104, y: C, rot: 0 },
  { label: "24/7 Automation", x: C - 104, y: C, rot: 0 },
  { label: "+129% Sales", x: C, y: C + 104, rot: 90 },
];

export function ResultsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.3 });
  const reduce = !!useReducedMotion();
  const show = inView || reduce;
  const [active, setActive] = useState<CaseItem["key"] | null>(null);

  // fit the entire stage (text + platforms + devices) cleanly inside the viewport
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const calc = () => {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      setFit(vw < 1024 ? Math.min(1, (vw - 8) / (STAGE_W - 480)) : Math.max(0.58, Math.min(1.16, (vw - 40) / STAGE_W, (vh - 48) / STAGE_H)));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // scroll parallax: the stage turns a few degrees while the section passes
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  // phones keep the floor still: turning a large 3D floor on every scroll frame is too heavy for mobile GPUs
  const still = useIsMobile();
  const rzRaw = useTransform(scrollYProgress, [0, 1], reduce || still ? [-45, -45] : [-49, -41]);
  const rz = useSpring(rzRaw, { stiffness: 60, damping: 20 });
  const floorTransform = useMotionTemplate`scale(1.08) rotateX(60deg) rotateZ(${rz}deg)`;

  const d = (t: number) => (reduce ? 0 : t);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="results-title"
      className="relative overflow-x-clip border-t border-[#e3e9f6] bg-white pb-20 pt-24 md:pb-24 md:pt-28"
    >
      <style>{`
        @keyframes rs-bob { 0%,100% { transform: translateZ(10px); } 50% { transform: translateZ(20px); } }
        @keyframes rs-float { 0%,100% { transform: translateZ(0px); } 50% { transform: translateZ(7px); } }
        @keyframes rs-dash { to { stroke-dashoffset: -32; } }
        @keyframes rs-breathe { 0%,100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.12); opacity: .55; } }
        .rs-bob { animation: rs-bob 4.2s ease-in-out infinite; transform-style: preserve-3d; }
        .rs-float { animation: rs-float 5.2s ease-in-out infinite; transform-style: preserve-3d; }
        .rs-dash { animation: rs-dash 1.6s linear infinite; }
        .rs-breathe { animation: rs-breathe 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .rs-bob, .rs-float, .rs-dash, .rs-breathe { animation: none; } }
      `}</style>

      {/* soft glow behind the stage, so this section has its own look */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[38%] h-[720px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,216,255,.55),rgba(232,240,255,.25)_60%,transparent)]" />
      <div className="container-x relative text-center">
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-[#e6eeff] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2f5bff]">
            Results & Case Studies
          </span>
          <h2 id="results-title" className="mt-4 text-[clamp(34px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0b1033]">
            Real work. Measurable progress.
          </h2>
          <p className="mx-auto mt-3 max-w-[820px] text-[clamp(16px,1.35vw,21px)] text-[#4a5470]">
            A fully connected portfolio of proprietary platforms and client growth engines.
          </p>
        </Reveal>
      </div>

      {/* ── Isometric stage (every screen; the case text moves into cards below on phones) ── */}
      <div ref={stageRef} className="relative mx-auto mt-6 lg:mt-10" style={{ height: STAGE_H * fit }}>
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translateX(-50%) scale(${fit})`, perspective: 3200, perspectiveOrigin: "50% 35%" }}
        >
          {/* floor */}
          <motion.div
            className="absolute"
            style={{ ...P3, left: STAGE_W / 2 - C, top: 365 - C, width: FLOOR, height: FLOOR, transform: floorTransform }}
          >
            <FloorArt show={show} reduce={reduce} />

            {/* platforms */}
            {CASES.map((c) => {
              const p = PLATFORMS[c.key];
              const on = active === c.key;
              return (
                <motion.div
                  key={c.key}
                  className="absolute"
                  style={{ ...P3, left: p.x - PLAT / 2, top: p.y - PLAT / 2 }}
                  initial={reduce ? false : { scale: 0 }}
                  animate={show ? { scale: 1 } : undefined}
                  transition={{ type: "spring", stiffness: 90, damping: 15, delay: d(0.3 + p.order * 0.12) }}
                >
                  <motion.div style={P3} animate={{ z: on ? 18 : 0 }} transition={{ type: "spring", stiffness: 160, damping: 18 }}>
                    <Slab
                      w={PLAT}
                      h={PLAT}
                      t={12}
                      r={26}
                      side="linear-gradient(135deg,#dce5fa,#bac9ee)"
                      top="linear-gradient(135deg,#ffffff 0%,#f6f8ff 60%,#eaf0fd 100%)"
                      glow={on ? "0 0 60px rgba(47,111,255,.38)" : "0 16px 40px -14px rgba(24,52,130,.2)"}
                    >
                      <div className="absolute inset-[9px] rounded-[20px] border border-[#dfe7fa]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]" />
                      <PlatformDevices k={c.key} show={show} reduce={reduce} base={0.7 + p.order * 0.12} />
                    </Slab>
                  </motion.div>
                </motion.div>
              );
            })}

            {/* result chips lying on the roads */}
            {CHIPS.map((ch, i) => (
              <div key={ch.label} className="absolute" style={{ ...P3, left: ch.x, top: ch.y, transform: `rotateZ(${ch.rot}deg)` }}>
                <motion.div
                  style={P3}
                  initial={reduce ? false : { scale: 0 }}
                  animate={show ? { scale: 1 } : undefined}
                  transition={{ type: "spring", stiffness: 160, damping: 13, delay: d(1.6 + i * 0.12) }}
                >
                  <div className={reduce ? "" : "rs-bob"} style={{ animationDelay: `${-i * 0.9}s`, transform: reduce ? "translateZ(10px)" : undefined }}>
                    <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#dbe4fb] bg-white px-4 py-1.5 text-[14px] font-semibold text-[#1d2a55] shadow-[0_6px_16px_-6px_rgba(47,91,255,.45)]">
                      {ch.label}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>

          {/* case-study text (screen space) */}
          {CASES.map((c, i) => (
            <motion.div
              key={c.key}
              className={`absolute hidden w-[240px] lg:block ${c.pos}`}
              initial={reduce ? false : { opacity: 0, x: c.from }}
              animate={show ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.8, ease, delay: d(0.4 + i * 0.15) }}
              onMouseEnter={() => setActive(c.key)}
              onMouseLeave={() => setActive(null)}
            >
              <CaseText c={c} on={active === c.key} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Mobile / tablet: cards ── */}
      <div className="container-x mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
        {CASES.map((c, i) => (
          <motion.div
            key={c.key}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: i * 0.06 }}
            className="rounded-2xl border border-[#e3e9f8] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(47,91,255,.4)]"
          >
            <CaseText c={c} on={false} />
          </motion.div>
        ))}
        <div className="flex flex-wrap justify-center gap-2 sm:col-span-2">
          {CHIPS.map((ch) => (
            <span key={ch.label} className="rounded-full border border-[#dbe4fb] bg-white px-3 py-1 text-[13px] font-semibold text-[#1d2a55]">
              {ch.label}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Reveal className="container-x relative mt-2 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact"
          className="inline-flex h-11 items-center rounded-lg bg-[#2f5bff] px-5 text-[15px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(47,91,255,.8)] transition hover:bg-[#2449e0]"
        >
          See how we build and scale your vision
        </Link>
        <Link href="/work" className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#2f5bff]">
          Explore case studies
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── text ───────────────────────── */

function CaseText({ c, on }: { c: CaseItem; on: boolean }) {
  const flagship = c.badge.startsWith("Flagship");
  return (
    <div className={`text-left transition-transform duration-300 ${on ? "-translate-y-1" : ""}`}>
      <span
        className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${
          flagship ? "bg-[#e6eeff] text-[#2f5bff]" : "bg-[#eef1f7] text-[#3b4666]"
        }`}
      >
        {c.badge}
      </span>
      <h3 className="mt-1.5 text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#0b1033]">{c.title}</h3>
      <ul className="mt-1.5 space-y-0.5 text-[12.5px] leading-snug text-[#3b4666]">
        {c.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#2f5bff]" />
            {b}
          </li>
        ))}
      </ul>
      <div
        className={`mt-2.5 inline-block rounded-xl border bg-white px-3 py-2 transition-shadow duration-300 ${
          on ? "border-[#bcd0ff] shadow-[0_12px_30px_-14px_rgba(47,91,255,.6)]" : "border-[#e3e9f8] shadow-[0_8px_22px_-16px_rgba(47,91,255,.5)]"
        }`}
      >
        <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0b1033]">
          <span className="grid h-3.5 w-3.5 place-items-center rounded bg-[#e6eeff] text-[9px] text-[#2f5bff]">◆</span>
          {c.card.title}
        </p>
        <ul className="mt-0.5 space-y-0.5 text-[11.5px] text-[#4a5470]">
          {c.card.items.map((it) => (
            <li key={it}>• {it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────────────────────── floor ───────────────────────── */

function FloorArt({ show, reduce }: { show: boolean; reduce: boolean }) {
  const ROAD = 52;
  const L = DIST - PLAT / 2; // road reaches the platform edges
  const pulses = [
    { from: [C + L, C], to: [C + 40, C] },
    { from: [C - L, C], to: [C - 40, C] },
    { from: [C, C + L], to: [C, C + 40] },
    { from: [C, C - L], to: [C, C - 40] },
  ];
  return (
    <motion.svg
      aria-hidden
      className="absolute inset-0"
      width={FLOOR}
      height={FLOOR}
      viewBox={`0 0 ${FLOOR} ${FLOOR}`}
      initial={reduce ? false : { opacity: 0 }}
      animate={show ? { opacity: 1 } : undefined}
      transition={{ duration: 0.8 }}
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id="rs-floor" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#dfe8ff" stopOpacity=".9" />
          <stop offset=".7" stopColor="#eef3ff" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <pattern id="rs-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#c9d6f3" strokeWidth="1" />
        </pattern>
        <radialGradient id="rs-grid-fade" cx=".5" cy=".5" r=".5">
          <stop offset=".25" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="rs-grid-mask">
          <rect width={FLOOR} height={FLOOR} fill="url(#rs-grid-fade)" />
        </mask>
        <linearGradient id="rs-road-x" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dbe7ff" />
          <stop offset=".5" stopColor="#c7d9ff" />
          <stop offset="1" stopColor="#dbe7ff" />
        </linearGradient>
        <linearGradient id="rs-road-y" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dbe7ff" />
          <stop offset=".5" stopColor="#c7d9ff" />
          <stop offset="1" stopColor="#dbe7ff" />
        </linearGradient>
        <radialGradient id="rs-hub">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#bcd3ff" />
          <stop offset="1" stopColor="#6f9bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rs-pulse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#7fb0ff" />
          <stop offset="1" stopColor="#2f6bff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={FLOOR} height={FLOOR} rx="120" fill="url(#rs-floor)" />
      <rect width={FLOOR} height={FLOOR} fill="url(#rs-grid)" mask="url(#rs-grid-mask)" opacity=".7" />

      {/* roads grow out of the hub */}
      <motion.g
        style={{ transformOrigin: `${C}px ${C}px` }}
        initial={reduce ? false : { scale: 0 }}
        animate={show ? { scale: 1 } : undefined}
        transition={{ duration: 0.9, ease, delay: reduce ? 0 : 0.2 }}
      >
        <rect x={C - L} y={C - ROAD / 2} width={L * 2} height={ROAD} rx={ROAD / 2} fill="url(#rs-road-x)" stroke="#ffffff" strokeWidth="2" />
        <rect x={C - ROAD / 2} y={C - L} width={ROAD} height={L * 2} rx={ROAD / 2} fill="url(#rs-road-y)" stroke="#ffffff" strokeWidth="2" />
        <g stroke="#6f9bff" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 22" className="rs-dash" opacity=".85">
          <path d={`M${C + L - 8} ${C}H${C + 34}`} />
          <path d={`M${C - L + 8} ${C}H${C - 34}`} />
          <path d={`M${C} ${C + L - 8}V${C + 34}`} />
          <path d={`M${C} ${C - L + 8}V${C - 34}`} />
        </g>
        {/* hub */}
        <circle cx={C} cy={C} r="70" fill="url(#rs-hub)" className="rs-breathe" />
        <circle cx={C} cy={C} r="34" fill="#ffffff" stroke="#bcd0ff" strokeWidth="2" />
        <circle cx={C} cy={C} r="22" fill="#2f6bff" opacity=".12" />
        <circle cx={C} cy={C} r="11" fill="#2f6bff" />
      </motion.g>

      {/* light pulses running into the hub */}
      {show &&
        !reduce &&
        pulses.map((p, i) => (
          <motion.circle
            key={i}
            r="9"
            fill="url(#rs-pulse)"
            initial={{ cx: p.from[0], cy: p.from[1], opacity: 0 }}
            animate={{ cx: [p.from[0], p.to[0]], cy: [p.from[1], p.to[1]], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, ease: "easeIn", repeat: Infinity, repeatDelay: 0.6, delay: 1.8 + i * 0.6 }}
          />
        ))}
    </motion.svg>
  );
}

/* ───────────────────────── 3D primitives ───────────────────────── */

/** A rounded slab with real thickness. Children sit on its top face. */
function Slab({
  w,
  h,
  t,
  r,
  side,
  top,
  glow,
  children,
}: {
  w: number;
  h: number;
  t: number;
  r: number;
  side: string;
  top: string;
  glow?: string;
  children?: ReactNode;
}) {
  const n = Math.max(2, Math.round(t / 2));
  return (
    <div className="relative" style={{ ...P3, width: w, height: h }}>
      {Array.from({ length: n }).map((_, k) => (
        <div
          key={k}
          className="absolute inset-0"
          style={{ borderRadius: r, background: side, transform: `translateZ(${(k * t) / n}px)`, boxShadow: k === 0 ? glow : undefined }}
        />
      ))}
      <div className="absolute inset-0" style={{ ...P3, borderRadius: r, background: top, transform: `translateZ(${t}px)` }}>
        {children}
      </div>
    </div>
  );
}

/** Drops a device in from above when the section appears, then lets it float. */
function Drop({
  show,
  reduce,
  delay,
  float = true,
  floatDelay = 0,
  style,
  children,
}: {
  show: boolean;
  reduce: boolean;
  delay: number;
  float?: boolean;
  floatDelay?: number;
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <motion.div
      className="absolute"
      style={{ ...P3, ...style }}
      initial={reduce ? false : { z: 160, scale: 0 }}
      animate={show ? { z: 0, scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 90, damping: 14, delay: reduce ? 0 : delay }}
    >
      <div className={float && !reduce ? "rs-float" : ""} style={{ ...P3, animationDelay: `${floatDelay}s`, width: "100%", height: "100%" }}>
        {children}
      </div>
    </motion.div>
  );
}

/** A device lying flat (tablet, phone, browser window). */
function FlatDevice({ w, h, z, frame = "#0f1834", pad = 4, r = 10, children }: { w: number; h: number; z: number; frame?: string; pad?: number; r?: number; children: ReactNode }) {
  return (
    <div className="absolute inset-0" style={P3}>
      <div className="absolute inset-0 rounded-xl bg-[#1d3c99]/25 blur-[6px]" style={{ transform: "translateZ(0.5px) translate(6px,6px)" }} />
      <div className="absolute inset-0" style={{ ...P3, transform: `translateZ(${z}px)` }}>
        <Slab w={w} h={h} t={4} r={r} side="#9fb0d0" top={frame}>
          <div className="absolute overflow-hidden" style={{ inset: pad, borderRadius: Math.max(2, r - pad) }}>
            {children}
          </div>
        </Slab>
      </div>
    </div>
  );
}

/** 4× HiDPI MacBook Pro ANSI keyboard with recessed matte-black well, backlit legends & inverted-T arrows. */
function Keyboard() {
  const cap =
    "relative flex items-center justify-center rounded-[5px] bg-[linear-gradient(180deg,#252830_0%,#16181d_100%)] text-[11px] font-medium tracking-tight text-white/55 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.13),0_2px_3px_rgba(0,0,0,0.85)] select-none";
  const r1 = ["esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"];
  const r2 = ["~", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="];
  const r3 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"];
  const r4 = ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"];
  const r5 = ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"];

  return (
    <div className="absolute left-[10.5%] right-[10.5%] top-[6.5%] h-[49%] overflow-hidden rounded-[3.5px] bg-[#08090c] shadow-[inset_0_1px_2px_rgba(0,0,0,0.92),0_0.5px_0_rgba(255,255,255,0.65)]">
      <div className="flex h-[400%] w-[400%] origin-top-left scale-[0.25] flex-col gap-[4.5px] p-[9px]">
        {/* Function row + Touch ID */}
        <div className="flex h-[34px] gap-[4.5px]">
          {r1.map((k, i) => (
            <span key={k} className={`${cap} text-[9px]`} style={{ flex: i === 0 ? 1.45 : 1 }}>
              {k}
            </span>
          ))}
          <span className={cap} style={{ flex: 1 }}>
            <span className="h-[18px] w-[18px] rounded-full border border-white/20 bg-[#111318] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]" />
          </span>
        </div>
        {/* Number row */}
        <div className="flex flex-1 gap-[4.5px]">
          {r2.map((k) => (
            <span key={k} className={cap} style={{ flex: 1 }}>{k}</span>
          ))}
          <span className={`${cap} text-[9.5px]`} style={{ flex: 1.55 }}>delete</span>
        </div>
        {/* QWERTY row */}
        <div className="flex flex-1 gap-[4.5px]">
          <span className={`${cap} text-[9.5px]`} style={{ flex: 1.55 }}>tab</span>
          {r3.map((k) => (
            <span key={k} className={cap} style={{ flex: 1 }}>{k}</span>
          ))}
        </div>
        {/* Home row */}
        <div className="flex flex-1 gap-[4.5px]">
          <span className={`${cap} text-[9.5px]`} style={{ flex: 1.85 }}>caps</span>
          {r4.map((k) => (
            <span key={k} className={cap} style={{ flex: 1 }}>{k}</span>
          ))}
          <span className={`${cap} text-[9.5px]`} style={{ flex: 1.85 }}>return</span>
        </div>
        {/* Shift row */}
        <div className="flex flex-1 gap-[4.5px]">
          <span className={`${cap} text-[9.5px]`} style={{ flex: 2.35 }}>shift</span>
          {r5.map((k) => (
            <span key={k} className={cap} style={{ flex: 1 }}>{k}</span>
          ))}
          <span className={`${cap} text-[9.5px]`} style={{ flex: 2.35 }}>shift</span>
        </div>
        {/* Bottom modifier + space + inverted-T arrows */}
        <div className="flex flex-1 gap-[4.5px]">
          <span className={`${cap} text-[9px]`} style={{ flex: 1 }}>fn</span>
          <span className={`${cap} text-[9px]`} style={{ flex: 1 }}>⌃</span>
          <span className={`${cap} text-[9px]`} style={{ flex: 1 }}>⌥</span>
          <span className={`${cap} text-[10px]`} style={{ flex: 1.3 }}>⌘</span>
          <span className={cap} style={{ flex: 5.2 }} />
          <span className={`${cap} text-[10px]`} style={{ flex: 1.3 }}>⌘</span>
          <span className={`${cap} text-[9px]`} style={{ flex: 1 }}>⌥</span>
          <span className={`${cap} text-[8px]`} style={{ flex: 0.95 }}>◀</span>
          <span className="flex flex-col gap-[3px]" style={{ flex: 0.95 }}>
            <span className={`${cap} flex-1 text-[6px]`}>▲</span>
            <span className={`${cap} flex-1 text-[6px]`}>▼</span>
          </span>
          <span className={`${cap} text-[8px]`} style={{ flex: 0.95 }}>▶</span>
        </div>
      </div>
    </div>
  );
}

const GRILLE = "radial-gradient(circle, rgba(28,32,42,0.45) 0.4px, transparent 0.6px) 0 0 / 1.8px 1.8px";

/** Precision anodized-aluminum laptop whose lid opens smoothly. Faces +y before rotation. */
function Laptop({ w, d, show, reduce, delay, children }: { w: number; d: number; show: boolean; reduce: boolean; delay: number; children: ReactNode }) {
  const lidH = d * 0.96;
  return (
    <div className="absolute inset-0" style={P3}>
      {/* two-layer grounded contact + directional cast shadow */}
      <div className="absolute inset-[2px] rounded-[11px] bg-[#0b1020]/45 blur-[2.5px]" style={{ transform: "translateZ(0.4px) translate(1.5px,2px)" }} />
      <div className="absolute -inset-3 rounded-3xl bg-[#18233f]/22 blur-[14px]" style={{ transform: "translateZ(0.2px) translate(10px,12px)" }} />
      {/* medium-light Space Gray aluminum unibody base */}
      {Array.from({ length: 6 }).map((_, k) => (
        <div
          key={k}
          className="absolute inset-0 rounded-[9px]"
          style={{ transform: `translateZ(${k * 0.85}px)`, background: ["#3b404a", "#4a505c", "#59606e", "#697180", "#7a8292", "#9098a8"][k] }}
        />
      ))}
      <div className="absolute inset-0 rounded-[9px]" style={{ ...P3, transform: "translateZ(5.2px)", background: "linear-gradient(160deg,#8b92a1 0%,#737a89 48%,#5e6573 100%)" }}>
        <div className="absolute inset-0 rounded-[9px] shadow-[inset_0_0_0_0.6px_rgba(255,255,255,0.38),inset_0_-1px_1.5px_rgba(0,0,0,0.28)]" />
        {/* soft lid shadow falling on the deck near the hinge */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[22%] rounded-t-[9px] bg-[linear-gradient(180deg,rgba(15,18,26,0.36),rgba(15,18,26,0))]"
          initial={reduce ? false : { opacity: 0 }}
          animate={show ? { opacity: 1 } : undefined}
          transition={{ duration: 2.6, ease: "easeInOut", delay: reduce ? 0 : delay + 0.6 }}
        />
        {/* broad specular highlight across the Space Gray aluminum */}
        <div className="absolute inset-0 rounded-[9px] bg-[linear-gradient(115deg,rgba(255,255,255,0)_30%,rgba(255,255,255,0.24)_48%,rgba(255,255,255,0)_62%)]" />
        {/* speaker grilles */}
        <div className="absolute left-[3.5%] top-[6.8%] h-[48.5%] w-[4.8%] rounded-[2px] opacity-75" style={{ background: GRILLE }} />
        <div className="absolute right-[3.5%] top-[6.8%] h-[48.5%] w-[4.8%] rounded-[2px] opacity-75" style={{ background: GRILLE }} />
        <Keyboard />
        {/* Space Gray glass trackpad */}
        <div className="absolute left-1/2 top-[61%] h-[32%] w-[40%] -translate-x-1/2 rounded-[4.5px] bg-[linear-gradient(165deg,#767e8d,#626977)] shadow-[inset_0_0_0_0.6px_rgba(25,29,38,0.5),inset_0_0.6px_0_rgba(255,255,255,0.25)]" />
        {/* front thumb cutout */}
        <div className="absolute bottom-0 left-1/2 h-[3%] w-[15%] -translate-x-1/2 rounded-t-[4px] bg-[#4c525e] shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.45)]" />
      </div>
      {/* front vertical Space Gray lip with centered thumb scoop */}
      <div
        className="absolute bottom-0 left-[9px] right-[9px] flex items-center justify-center bg-[linear-gradient(180deg,#828997,#4e5461)]"
        style={{ height: 5.2, transformOrigin: "50% 100%", transform: "translateZ(5.2px) rotateX(90deg)" }}
      >
        <span className="h-[2.2px] w-[16%] rounded-b-full bg-[#2b2f38] shadow-[inset_0_0.5px_1px_rgba(0,0,0,0.65)]" />
      </div>
      {/* right side vertical Space Gray wall with Thunderbolt/USB-C ports + 3.5mm jack */}
      <div
        className="absolute right-0 top-[9px] bottom-[9px] flex flex-col items-center gap-[5px] pt-[18px] bg-[linear-gradient(90deg,#7e8594,#4c525f)]"
        style={{ width: 5.2, transformOrigin: "100% 50%", transform: "translateZ(5.2px) rotateY(-90deg)" }}
      >
        <span className="h-[6.5px] w-[2.4px] rounded-full bg-[#12141a] ring-[0.4px] ring-[#9ba2b2]/55" />
        <span className="h-[6.5px] w-[2.4px] rounded-full bg-[#12141a] ring-[0.4px] ring-[#9ba2b2]/55" />
        <span className="mt-[2px] h-[2.4px] w-[2.4px] rounded-full bg-[#12141a] ring-[0.4px] ring-[#9ba2b2]/50" />
      </div>
      {/* left side vertical Space Gray wall with MagSafe + Thunderbolt ports */}
      <div
        className="absolute left-0 top-[9px] bottom-[9px] flex flex-col items-center gap-[5px] pt-[18px] bg-[linear-gradient(270deg,#7e8594,#4c525f)]"
        style={{ width: 5.2, transformOrigin: "0% 50%", transform: "translateZ(5.2px) rotateY(90deg)" }}
      >
        <span className="h-[7.5px] w-[2.6px] rounded-[1px] bg-[#12141a] ring-[0.4px] ring-[#9ba2b2]/55" />
        <span className="h-[6.5px] w-[2.4px] rounded-full bg-[#12141a] ring-[0.4px] ring-[#9ba2b2]/55" />
      </div>
      {/* dark anodized clutch hinge bar */}
      <div
        className="absolute left-[8%] right-[8%] top-0 h-[4.5px] rounded-full bg-[linear-gradient(180deg,#2d323d,#0f1116)] shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
        style={{ transform: "translateZ(5.4px) translateY(-1px)" }}
      />
      {/* lid hinged on the back edge */}
      <div className="absolute left-0 top-0" style={{ ...P3, width: w, height: 0, transform: "translateZ(5.2px)" }}>
        <motion.div
          className="absolute bottom-0 left-0"
          style={{ ...P3, width: w, height: lidH, transformOrigin: "50% 100%" }}
          initial={reduce ? false : { rotateX: -180 }}
          animate={show ? { rotateX: reduce ? -70 : [-180, -171, -70] } : undefined}
          // heavy aluminum lid on a stiff friction hinge: a small "crack" as it unlatches,
          // then a long, slow, even lift that eases to rest — no snap, no paper-page flip
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 3.2, delay, times: [0, 0.14, 1], ease: [[0.3, 0, 0.6, 1], [0.45, 0.05, 0.25, 1]] }
          }
        >
          {/* machined Space Gray lid edge thickness */}
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="absolute inset-0 rounded-[8px]" style={{ transform: `translateZ(${-k * 0.7}px)`, background: ["#848b99", "#6e7583", "#5b616e", "#494f5b"][k - 1] }} />
          ))}
          {/* screen side: Space Gray aluminum chamfer, deep obsidian glass bezel, subtle notch */}
          <div className="absolute inset-0 rounded-[8px] bg-[linear-gradient(160deg,#959cab,#565c69)] p-[1px] [backface-visibility:hidden] shadow-[0_0_22px_rgba(110,145,220,0.2)]">
            <div className="relative h-full w-full rounded-[7px] bg-[#050608] px-[3.5px] pb-[7px] pt-[4px]">
              <div className="absolute left-1/2 top-[3px] z-10 flex h-[5px] w-[14%] -translate-x-1/2 items-center justify-center rounded-b-[2.5px] bg-[#050608]">
                <span className="h-[2px] w-[2px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#4a72b8,#0b1120_75%)] ring-[0.4px] ring-[#1f2636]" />
              </div>
              <div className="relative h-full w-full overflow-hidden rounded-[2.5px] bg-white shadow-[0_0_10px_rgba(120,160,255,0.12)]">
                {children}
                {/* display is dark while closed and wakes up once the lid has opened */}
                {!reduce && (
                  <motion.div
                    className="pointer-events-none absolute inset-0 bg-[#050608]"
                    initial={{ opacity: 1 }}
                    animate={show ? { opacity: 0 } : undefined}
                    transition={{ duration: 0.9, ease: "easeOut", delay: delay + 2.9 }}
                  />
                )}
                {/* subtle glass reflection */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.02)_32%,rgba(255,255,255,0)_42%)]" />
              </div>
            </div>
          </div>
          {/* brushed Space Gray aluminum lid back */}
          <div
            className="absolute inset-0 rounded-[8px] [backface-visibility:hidden] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.24)]"
            style={{ transform: "rotateY(180deg) translateZ(2.8px)", background: "linear-gradient(140deg,#8c93a2,#656c7a 58%,#505663)" }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/** iPhone Pro front: brushed titanium frame, ultra-thin black glass bezel, Dynamic Island, side buttons. */
function PhoneFront({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 rounded-[13px] bg-[linear-gradient(160deg,#cfd4de,#767e8d)] p-[1.2px] [backface-visibility:hidden]">
      <div className="relative h-full w-full rounded-[12px] bg-[#040507] p-[2px]">
        <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-white">
          {children}
          {/* Dynamic Island with subtle camera glint */}
          <div className="absolute left-1/2 top-[3px] flex h-[4.2px] w-[28%] -translate-x-1/2 items-center justify-end rounded-full bg-[#050608] px-[1.8px]">
            <span className="h-[1.8px] w-[1.8px] rounded-full bg-[radial-gradient(circle,#3c64a8,#0a0f1d)]" />
          </div>
          {/* iOS home indicator */}
          <span className="pointer-events-none absolute bottom-[2.5px] left-1/2 h-[1.8px] w-[32%] -translate-x-1/2 rounded-full bg-[#0b1033]/30" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_40%)]" />
        </div>
      </div>
      {/* metallic side buttons */}
      <span className="absolute -left-[1.4px] top-[20%] h-[7%] w-[1.4px] rounded-l bg-[#7c8493]" />
      <span className="absolute -left-[1.4px] top-[30%] h-[12%] w-[1.4px] rounded-l bg-[#7c8493]" />
      <span className="absolute -left-[1.4px] top-[44%] h-[12%] w-[1.4px] rounded-l bg-[#7c8493]" />
      <span className="absolute -right-[1.4px] top-[28%] h-[17%] w-[1.4px] rounded-r bg-[#7c8493]" />
    </div>
  );
}

function PhoneBack() {
  return (
    <div className="absolute inset-0 rounded-[13px] [backface-visibility:hidden]" style={{ transform: "rotateY(180deg) translateZ(3px)", background: "linear-gradient(150deg,#cfd4de,#8c94a3)" }}>
      <div className="absolute left-[10%] top-[5%] grid h-[24%] w-[46%] grid-cols-2 gap-[2px] rounded-[6px] bg-[#aeb5c2] p-[2.5px] shadow-[inset_0_0_0_0.75px_rgba(255,255,255,0.5)]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="rounded-full bg-[radial-gradient(circle_at_40%_35%,#3a4560,#0b0e16_70%)] shadow-[0_0_0_1px_#7e8695]" />
        ))}
      </div>
    </div>
  );
}

/** Studio Display / iMac / iPad Pro front: Space Gray aluminum rim, black glass bezel, optional chin. */
function TabletFront({ children, chin = false }: { children: ReactNode; chin?: boolean }) {
  return (
    <div className="absolute inset-0 rounded-[9px] bg-[linear-gradient(160deg,#8d94a3,#545b68)] p-[1.2px] [backface-visibility:hidden]">
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[8px] bg-[#050608]">
        <div className="relative flex-1 p-[3.5px]">
          <span className="absolute left-1/2 top-[1.4px] h-[1.8px] w-[1.8px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#4a72b8,#0b1120)]" />
          <div className="relative h-full w-full overflow-hidden rounded-[4.5px] bg-white shadow-[0_0_10px_rgba(120,160,255,0.1)]">
            {children}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(116deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.02)_34%,rgba(255,255,255,0)_44%)]" />
          </div>
        </div>
        {chin && (
          <div className="h-[11px] w-full bg-[linear-gradient(180deg,#7c8392,#5f6674)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]" />
        )}
      </div>
    </div>
  );
}

/**
 * A phone, tablet or Studio Display standing up on its bottom edge (faces +y before rotation).
 * `lift` raises the hinge line (for a monitor on a stand); `stand` draws a machined L-stand.
 */
function Standing({
  w,
  h,
  lean,
  show,
  reduce,
  delay,
  kind = "phone",
  lift = 0,
  stand = false,
  folio = false,
  children,
}: {
  w: number;
  h: number;
  lean: number;
  show: boolean;
  reduce: boolean;
  delay: number;
  kind?: "phone" | "tablet" | "monitor";
  lift?: number;
  stand?: boolean;
  folio?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="absolute inset-0" style={P3}>
      {/* tight contact shadow + soft directional shadow */}
      <div className="absolute inset-x-2 bottom-0 h-3 rounded-full bg-[#0a122b]/35 blur-[3px]" style={{ transform: "translateZ(0.4px) translateY(3px)" }} />
      <div className="absolute -inset-x-1 bottom-0 h-5 rounded-full bg-[#142554]/20 blur-[10px]" style={{ transform: "translateZ(0.2px) translate(5px,6px)" }} />
      {folio && (
        // dark folio case the tablet leans in, lying flat in front of it
        <div className="absolute left-0" style={{ ...P3, top: "100%" }}>
          <Slab w={w} h={h * 0.5} t={4} r={9} side="#15171c" top="linear-gradient(170deg,#3a3e46,#202329)">
            <div className="absolute inset-x-[6%] top-[14%] h-[55%] rounded-[3px] bg-[repeating-linear-gradient(90deg,#16181d_0_7px,#2a2d34_7px_8px)] opacity-80" />
          </Slab>
        </div>
      )}
      {stand && (
        <>
          {/* sleek chamfered Space Gray aluminum foot */}
          <div className="absolute" style={{ ...P3, left: w / 2 - 38, bottom: -16, transform: "translateZ(0px)" }}>
            <Slab w={76} h={34} t={2.5} r={7} side="#525866" top="linear-gradient(160deg,#8b92a1,#606775)">
              <div className="absolute inset-0 rounded-[7px] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]" />
            </Slab>
          </div>
          {/* slim tapered Space Gray aluminum neck */}
          <div className="absolute" style={{ ...P3, left: w / 2 - 7, bottom: -4, width: 14, height: 0 }}>
            <div
              className="absolute bottom-0 left-0 rounded-[2px] bg-[linear-gradient(90deg,#545b68_0%,#959cab_40%,#6c7382_72%,#484e5a_100%)] shadow-[inset_0_4px_6px_rgba(0,0,0,0.22)]"
              style={{ width: 14, height: lift + 8, transformOrigin: "50% 100%", transform: "translateZ(2.5px) rotateX(-90deg)" }}
            />
          </div>
        </>
      )}
      <div className="absolute bottom-0 left-0" style={{ ...P3, width: w, height: 0, transform: `translateZ(${lift}px)` }}>
        <motion.div
          className="absolute bottom-0 left-0"
          style={{ ...P3, width: w, height: h, transformOrigin: "50% 100%" }}
          initial={reduce ? false : { rotateX: 0 }}
          animate={show ? { rotateX: -lean } : undefined}
          transition={{ duration: 1, ease, delay: reduce ? 0 : delay }}
        >
          {/* machined Space Gray edge thickness */}
          {[1, 2, 3].map((k) => (
            <div key={k} className={`absolute inset-0 ${kind === "phone" ? "rounded-[13px]" : "rounded-[9px]"} bg-[#59606e]`} style={{ transform: `translateZ(${-k * 0.8}px)` }} />
          ))}
          {kind === "phone" ? (
            <>
              <PhoneFront>{children}</PhoneFront>
              <PhoneBack />
            </>
          ) : (
            <>
              <TabletFront chin={kind === "monitor"}>{children}</TabletFront>
              <div
                className="absolute inset-0 rounded-[9px] [backface-visibility:hidden] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.24)]"
                style={{ transform: "rotateY(180deg) translateZ(2.6px)", background: "linear-gradient(135deg,#8b92a1,#565d6b)" }}
              />
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────── devices per platform ───────────────────────── */

function PlatformDevices({ k, show, reduce, base }: { k: CaseItem["key"]; show: boolean; reduce: boolean; base: number }) {
  const s = { show, reduce };
  if (k === "tabib")
    return (
      <>
        <Drop {...s} delay={base} float={false} style={{ left: 10, top: 28, width: 206, height: 134, transform: "rotateZ(45deg)" }}>
          <Standing w={206} h={134} lean={80} lift={25} stand kind="monitor" {...s} delay={base + 0.5}>
            <TabibDashboard />
          </Standing>
        </Drop>
        <Drop {...s} delay={base + 0.24} float={false} style={{ left: 170, top: 132, width: 56, height: 110, transform: "rotateZ(45deg)" }}>
          <Standing w={56} h={110} lean={84} kind="phone" {...s} delay={base + 0.8}>
            <TabibPhone />
          </Standing>
        </Drop>
      </>
    );
  if (k === "auto")
    return (
      <>
        <Drop {...s} delay={base} float={false} style={{ left: 22, top: 36, width: 200, height: 132, transform: "rotateZ(60deg)" }}>
          <Laptop w={200} d={132} {...s} delay={base + 0.6}>
            <AutoScreen />
          </Laptop>
        </Drop>
        <Drop {...s} delay={base + 0.18} float={false} style={{ left: 114, top: 158, width: 56, height: 108, transform: "rotateZ(60deg)" }}>
          <Standing w={56} h={108} lean={84} kind="phone" {...s} delay={base + 0.8}>
            <AutoPhone />
          </Standing>
        </Drop>
      </>
    );
  if (k === "golf")
    return (
      <>
        <Drop {...s} delay={base} float={false} style={{ left: 24, top: 44, width: 204, height: 138, transform: "rotateZ(45deg)" }}>
          <Standing w={204} h={138} lean={74} kind="tablet" {...s} delay={base + 0.5}>
            <GolfScreen />
          </Standing>
        </Drop>
      </>
    );
  return (
    <>
      <Drop {...s} delay={base} float={false} style={{ left: 36, top: 98, width: 202, height: 134, transform: "rotateZ(60deg)" }}>
        <Laptop w={202} d={134} {...s} delay={base + 0.6}>
          <RugsScreen />
        </Laptop>
      </Drop>
      <Drop {...s} delay={base + 0.2} floatDelay={-2.2} style={{ left: 168, top: 24, width: 58, height: 70 }}>
        <FlatDevice w={58} h={70} z={8} frame="#ffffff" pad={3} r={6}>
          <Photo id={RUG} pos="50% 40%" fallback={RUGS[0]} />
        </FlatDevice>
      </Drop>
    </>
  );
}

/* ───────────────────────── mini screens ───────────────────────── */

// real photos (Unsplash); each falls back to a drawn pattern if it can't load
const DOCTOR = "photo-1758691463620-188ca7c1a04f"; // doctor on a video consultation
const GOLF = "photo-1763042485152-90f540ca8704"; // golfer teeing up a ball
const RUG = "photo-1761639502675-442d396c516f"; // colorful persian rugs
const GOLF_BALL = "photo-1627955433445-d233480dd65d"; // golf ball on grass
const CAR_SUNSET = "photo-1600112218627-1a108bf83e1a"; // car on the road at sunset
const RUG_ROOM = "photo-1688584270451-a0e8fe6df4e6"; // living room with a rug
const CARS = ["photo-1506244856291-8910ea843e81", "photo-1621786805936-65e5e163c1e9", "photo-1560267806-265372a71e48", "photo-1646728502468-06d9c7b3c2c2"];

function Photo({ id, w = 600, pos = "50% 50%", fallback = "linear-gradient(135deg,#dbe5fb,#aabde6)", className = "" }: { id: string; w?: number; pos?: string; fallback?: string; className?: string }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: fallback }}>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: pos }}
        />
      )}
    </div>
  );
}

/**
 * Screens are laid out at 2× size and scaled down by half, so real UI text (9–14px)
 * stays crisp on the small device screens instead of turning into blurry bars.
 */
function Hi({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${className}`} style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}>
        {children}
      </div>
    </div>
  );
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-[14px] pt-[8px] text-[9px] font-semibold ${dark ? "text-white" : "text-[#0b1033]"}`}>
      <span>9:41</span>
      <span className="flex items-center gap-[3px]">
        <span className="flex items-end gap-[1px]">
          {[3, 5, 7, 9].map((h) => (
            <span key={h} className={`w-[2px] rounded-[1px] ${dark ? "bg-white" : "bg-[#0b1033]"}`} style={{ height: h }} />
          ))}
        </span>
        <span className={`ml-[2px] h-[7px] w-[14px] rounded-[2px] border ${dark ? "border-white" : "border-[#0b1033]"} p-[1px]`}>
          <span className={`block h-full w-[70%] rounded-[1px] ${dark ? "bg-white" : "bg-[#0b1033]"}`} />
        </span>
      </span>
    </div>
  );
}

/* Tabibistan — live site screenshot (Studio Display) */
function TabibDashboard() {
  return (
    <Hi className="flex flex-col bg-white text-[#0b1033]">
      <div className="flex items-center gap-[5px] border-b border-[#e5e9f2] bg-[#f4f6fa] px-[10px] py-[5px]">
        <span className="h-[5px] w-[5px] rounded-full bg-[#ff5f57]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#febc2e]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#28c840]" />
        <span className="mx-auto rounded-[4px] border border-[#dfe4ef] bg-white px-[14px] py-[1.5px] text-[7px] font-medium text-[#5c657e]">
          tabibistan.com
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tabibistan-desktop.png"
          alt="Tabibistan live web platform"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </Hi>
  );
}

/* Tabibistan — live mobile site screenshot (iPhone Pro) */
function TabibPhone() {
  return (
    <Hi className="flex flex-col bg-white text-[#0b1033]">
      <StatusBar />
      <div className="relative mt-[3px] flex-1 overflow-hidden bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tabibistan-mobile.png"
          alt="Tabibistan live mobile site"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </Hi>
  );
}

/** Shared website hero: full-bleed photo, dark wash, nav, big headline and a CTA. */
function HeroSite({
  photo,
  pos = "50% 50%",
  fallback,
  logo,
  links,
  title,
  sub,
  cta,
  ctaClass = "bg-[#2f5bff] text-white",
  wash = "linear-gradient(90deg,rgba(6,12,28,.78) 0%,rgba(6,12,28,.45) 45%,rgba(6,12,28,0) 75%)",
  titleSize = 26,
}: {
  photo: string;
  pos?: string;
  fallback: string;
  logo: ReactNode;
  links: string[];
  title: ReactNode;
  sub?: string;
  cta: string;
  ctaClass?: string;
  wash?: string;
  titleSize?: number;
}) {
  return (
    <Hi className="bg-[#0b1020] text-white">
      <div className="absolute inset-0">
        <Photo id={photo} w={900} pos={pos} fallback={fallback} />
      </div>
      <div className="absolute inset-0" style={{ background: wash }} />
      <div className="relative flex items-center justify-between px-[16px] py-[10px]">
        {logo}
        <div className="flex items-center gap-[12px] text-[8px] font-medium text-white/90">
          {links.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
      <div className="relative px-[16px] pt-[16px]">
        <p className="font-bold leading-[1.04] tracking-[-0.02em] drop-shadow-[0_2px_6px_rgba(0,0,0,.35)]" style={{ fontSize: titleSize }}>
          {title}
        </p>
        {sub && <p className="mt-[6px] text-[9px] text-white/85">{sub}</p>}
        <span className={`mt-[10px] inline-flex items-center gap-[4px] rounded-[5px] px-[10px] py-[5px] text-[8.5px] font-semibold shadow-lg ${ctaClass}`}>
          {cta} <span aria-hidden>→</span>
        </span>
      </div>
    </Hi>
  );
}

/* Automotive — dealer dashboard on the laptop */
function AutoScreen() {
  const bars = [38, 52, 44, 63, 57, 72, 68, 84];
  return (
    <Hi className="flex bg-[#f6f8fc] text-[#0b1033]">
      <aside className="w-[70px] border-r border-[#e8ecf4] bg-white px-[7px] py-[9px]">
        <p className="flex items-center gap-[4px] text-[7.5px] font-bold leading-tight text-[#0b1033]">
          <span className="grid h-[13px] w-[13px] place-items-center rounded-full bg-[#1f4fd8] text-[7px] text-white">A</span>
          Appalachian
        </p>
        <div className="mt-[10px] space-y-[4px] text-[6.5px]">
          {["Dashboard", "Inventory", "Website", "Marketing", "Leads", "Reports", "Settings"].map((n, i) => (
            <p key={n} className={`rounded-[3px] px-[4px] py-[2px] ${i === 0 ? "bg-[#e8efff] font-semibold text-[#1f4fd8]" : "text-[#5b6480]"}`}>{n}</p>
          ))}
        </div>
      </aside>
      <main className="flex-1 px-[9px] py-[8px]">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold">Dashboard</p>
          <span className="rounded-[4px] border border-[#e3e8f2] bg-white px-[6px] py-[2px] text-[6.5px] text-[#8a93ab]">Search anything…</span>
        </div>
        <div className="mt-[6px] grid grid-cols-3 gap-[5px]">
          {[
            ["Active Inventory", "52", "+12.5%"],
            ["Total Leads", "28", "+18.2%"],
            ["Storefront Views", "1,240", "+24.7%"],
          ].map(([t, v, d]) => (
            <div key={t} className="rounded-[5px] border border-[#e8ecf4] bg-white px-[6px] py-[4px]">
              <p className="text-[6px] text-[#6b7490]">{t}</p>
              <p className="flex items-baseline justify-between text-[12px] font-bold">
                {v} <span className="text-[6px] font-semibold text-[#16a34a]">{d}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-[5px] rounded-[5px] border border-[#e8ecf4] bg-white px-[6px] py-[4px]">
          <p className="text-[7px] font-semibold">Sales & Lead Analytics</p>
          <div className="relative mt-[3px] flex h-[38px] items-end gap-[6px]">
            {bars.map((h, i) => (
              <span key={i} className="flex-1 rounded-t-[2px] bg-[#c9d8fb]" style={{ height: `${h}%` }} />
            ))}
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M5 26 18 20 31 23 44 15 57 17 70 10 83 12 96 4" fill="none" stroke="#1f4fd8" strokeWidth="1.4" />
            </svg>
          </div>
        </div>
        <div className="mt-[5px] grid grid-cols-3 gap-[5px]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[30px] overflow-hidden rounded-[4px]">
              <Photo id={CARS[i]} w={240} fallback="linear-gradient(180deg,#dfe9fb,#b8c9ea)" />
            </div>
          ))}
        </div>
      </main>
    </Hi>
  );
}

/* Automotive — dealer website on the phone */
function AutoPhone() {
  return (
    <Hi className="bg-[#0b1020] text-white">
      <div className="absolute inset-0">
        <Photo id={CAR_SUNSET} w={500} pos="55% 50%" fallback="linear-gradient(180deg,#3a4a6b,#0f1626)" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,28,.7)_0%,rgba(6,12,28,.15)_45%,rgba(6,12,28,.75)_100%)]" />
      <div className="relative">
        <StatusBar dark />
        <div className="flex items-center justify-between px-[10px] pt-[8px]">
          <p className="text-[9px] font-extrabold italic leading-none">Peerless<br /><span className="text-[5.5px] font-semibold not-italic tracking-[0.2em]">AUTO SALES</span></p>
          <span className="text-[10px]">☰</span>
        </div>
        <div className="px-[10px] pt-[86px]">
          <p className="text-[14px] font-bold leading-[1.05]">Quality Used Cars in Salem, VA</p>
          <p className="mt-[3px] text-[7px] text-white/85">Drive home with confidence</p>
          <span className="mt-[7px] block rounded-[5px] bg-[#2f5bff] py-[5px] text-center text-[8px] font-semibold">Browse Inventory →</span>
        </div>
      </div>
    </Hi>
  );
}

/* Salem Golf Zone — website on the tablet */
function GolfScreen() {
  return (
    <HeroSite
      photo={GOLF_BALL}
      pos="50% 60%"
      fallback="linear-gradient(160deg,#2c7a4b 0%,#1d5a37 55%,#0f3a24 100%)"
      logo={
        <p className="text-[11px] font-extrabold leading-none tracking-[0.06em]">
          SALEM<br /><span className="text-[6.5px] font-semibold tracking-[0.3em]">GOLF ZONE</span>
        </p>
      }
      links={["Lessons", "Tours", "Membership"]}
      title={<>Indoor Golf<br />Any Weather.</>}
      sub="Simulator bays open 24/7"
      cta="Book Now"
      ctaClass="bg-[#65c23a] text-white"
      wash="linear-gradient(90deg,rgba(5,25,12,.75) 0%,rgba(5,25,12,.35) 50%,rgba(5,25,12,0) 80%)"
      titleSize={28}
    />
  );
}

/* AGS Rugs — website on the laptop */
const RUGS = [
  "repeating-linear-gradient(45deg,#b0473a 0 6px,#e7c9a4 6px 9px,#7a2e26 9px 13px)",
];

function RugsScreen() {
  return (
    <HeroSite
      photo={RUG_ROOM}
      pos="50% 60%"
      fallback="linear-gradient(135deg,#8a5a3c,#d9c2a0 55%,#7a2e26)"
      logo={<p className="font-serif text-[12px] font-bold tracking-[0.04em]">AGS Rugs</p>}
      links={["Rugs", "About", "Contact"]}
      title={<>Timeless Rugs<br />for Every Space</>}
      sub="Hand-knotted Persian & modern rugs"
      cta="Explore Collection"
      ctaClass="bg-white text-[#1c1917]"
      titleSize={24}
    />
  );
}
