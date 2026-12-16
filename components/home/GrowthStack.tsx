"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  ArrowLeftRight, ChartNoAxesCombined, Handshake, Landmark, Link2, Mic, MousePointerClick, Palette, Radar, Sparkles, TrendingUp, Users, Video, ChartLine,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AutoPhone, AutoScreen, Laptop, Phone } from "./StackDevices";

/**
 * AGS Automotive showcase — "One platform for your entire dealership."
 *
 * A realistic laptop + phone with the dealer platform UI, a soft blue halo behind them and
 * 11 feature cards around them (3 above, 4 on each side), plus a strip of outcomes underneath.
 * Desktop: the section is 280vh tall with a sticky stage. As it scrolls in, the headline fades
 * away and the cards pop out from behind the devices in every direction — the top row flies up
 * into the space the headline leaves. Scrolling back up reverses it all.
 * The stage auto-scales so everything fits any screen.
 * Mobile: headline, devices, then the cards in a grid.
 */

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;
type Feature = { key: string; title: string; text: string; Icon: IconType; x: number; y: number };

/** Facebook "f" mark (lucide no longer ships brand icons). */
function FacebookIcon({ className = "" }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
    </svg>
  );
}

/** Stage design size (px). The stage is scaled to fit the screen. */
const STAGE = { w: 1500, h: 660 };
/** Device group size and placement (relative to stage centre). */
const DEVICES = { w: 780, h: 470, x: 0, y: -235 };
const DEVICE_SCALE = 0.85;
const CARD_W = 340;
/** Content spans y −395…+235, so shift it down to sit centred in the stage. */
const Y_SHIFT = 80;

const FEATURES: Feature[] = [
  // top row (flies up into the headline's space)
  { key: "ai-entry", title: "AI Inventory Entry", text: "Add vehicles in seconds", Icon: Sparkles, x: -375, y: -395 },
  { key: "visitors", title: "Visitor Intelligence", text: "Track every visitor, capture leads & spot repeat buyers", Icon: Radar, x: 0, y: -395 },
  { key: "voice", title: "Voice Control (AI)", text: "Run your dealership by voice", Icon: Mic, x: 375, y: -395 },
  // left column — inventory & marketing
  { key: "video", title: "Video Import", text: "Create listings from walkarounds", Icon: Video, x: -565, y: -255 },
  { key: "marketplace", title: "Marketplace Automation", text: "Auto-post to Facebook & Marketplace", Icon: FacebookIcon, x: -565, y: -125 },
  { key: "integrations", title: "Market Integrations", text: "CarGurus, Cars.com & more", Icon: Link2, x: -565, y: 5 },
  { key: "themes", title: "Animated Themes", text: "Modern, customizable designs", Icon: Palette, x: -565, y: 135 },
  // right column — sales & growth
  { key: "leads", title: "Lead Generation", text: "Grow with SEO & real buyer inquiries", Icon: Users, x: 565, y: -255 },
  { key: "finance", title: "Financing Integrations", text: "Connect buyers with top lenders", Icon: Landmark, x: 565, y: -125 },
  { key: "trade-in", title: "Trade-In Inquiry", text: "Capture & manage trade-in requests", Icon: ArrowLeftRight, x: 565, y: 5 },
  { key: "growth", title: "Leads & Growth", text: "Track performance, leads & ROI", Icon: ChartNoAxesCombined, x: 565, y: 135 },
];

const OUTCOMES: { title: string; Icon: typeof Video }[] = [
  { title: "Smooth Visitor Experience", Icon: MousePointerClick },
  { title: "Growth Through Leads", Icon: TrendingUp },
  { title: "Finance Integration", Icon: Handshake },
  { title: "Trade-In Requests", Icon: ArrowLeftRight },
  { title: "Real Business Growth", Icon: ChartLine },
];

export function GrowthStack() {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [fit, setFit] = useState(1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // subtle spring physics on top of the raw scroll position
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.35 });

  const deviceScale = useTransform(progress, [0, 0.55], [DEVICE_SCALE * (reduce ? 1 : 1.05), DEVICE_SCALE]);
  const deviceTilt = useTransform(progress, [0, 0.55], [reduce ? 4 : 12, 4]);
  const headingOpacity = useTransform(progress, [0.02, 0.16], [1, reduce ? 1 : 0]);
  const headingY = useTransform(progress, [0.02, 0.16], [0, reduce ? 0 : -40]);
  const stripOpacity = useTransform(progress, [0.45, 0.7], [reduce ? 1 : 0, 1]);
  const stripY = useTransform(progress, [0.45, 0.7], [reduce ? 0 : 24, 0]);

  // scale the whole stage so every card fits inside it (never reaching the headline)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setFit(Math.min(1, (width - 64) / STAGE.w, height / STAGE.h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section aria-labelledby="stack-title" className="relative overflow-x-clip bg-[linear-gradient(180deg,#ffffff_0%,#f3f6ff_55%,#eef3ff_100%)]">
      {/* ── Desktop scroll scene ── */}
      <div ref={ref} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-[var(--header-h)] flex h-[calc(100vh-var(--header-h))] flex-col overflow-hidden">
          {/* headline overlays the top of the stage and fades out as the cards arrive */}
          <motion.div style={{ opacity: headingOpacity, y: headingY }} className="pointer-events-none absolute inset-x-0 top-0 z-30 pt-8">
            <Heading id="stack-title" />
          </motion.div>

          {/* stage: everything above the outcome strip */}
          <div ref={stageRef} className="relative flex-1">
            <div className="absolute left-1/2 h-0 w-0" style={{ top: `calc(50% + ${Y_SHIFT * fit}px)`, transform: `scale(${fit})` }}>
              <Halo />

              {/* cards sit BEHIND the devices so they emerge from them */}
              {FEATURES.map((f, i) => (
                <FlyCard key={f.key} f={f} i={i} progress={progress} reduce={!!reduce} />
              ))}


              <div className="absolute [perspective:1600px]" style={{ left: DEVICES.x - DEVICES.w / 2, top: DEVICES.y, width: DEVICES.w, height: DEVICES.h }}>
                <motion.div style={{ scale: deviceScale, rotateX: deviceTilt }} className="relative h-full w-full origin-center [transform-style:preserve-3d]">
                  <Devices />
                </motion.div>
              </div>
            </div>
          </div>

          <motion.div style={{ opacity: stripOpacity, y: stripY }} className="shrink-0 pb-6 pt-2">
            <Outcomes />
          </motion.div>
        </div>
      </div>
      {/* a little room under the outcome strip */}
      <div aria-hidden className="hidden h-10 lg:block" />

      {/* ── Mobile / tablet ── */}
      <div className="py-24 lg:hidden">
        <Reveal>
          <Heading id="stack-title-mobile" />
        </Reveal>
        <div className="container-x">
          <div className="relative mt-10">
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[120%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(92,141,255,.28),transparent)]" />
            <FitBox w={DEVICES.w} h={DEVICES.h} className="mx-auto max-w-[640px]">
              <Devices />
            </FitBox>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.key} delay={i * 0.04}>
                <FeatureCard f={f} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Outcomes />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── pieces ─────────── */

function Heading({ className = "", id }: { className?: string; id?: string }) {
  return (
    <div className={`container-x relative z-20 shrink-0 text-center ${className}`}>
      <h2 id={id} className="mx-auto max-w-3xl text-[clamp(30px,3.2vw,54px)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0b1033]">
        One platform for your <br className="hidden sm:block" />
        <span className="text-gradient">entire dealership.</span>
      </h2>
    </div>
  );
}

/** Soft blue halo + floor glow behind the devices (static, no filters on animated elements). */
function Halo() {
  return (
    <div aria-hidden>
      <div className="absolute left-1/2 top-[0px] h-[620px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(92,141,255,.30),rgba(92,141,255,.08)_60%,transparent)]" />
      <div className="absolute left-1/2 top-[0px] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8fb0ff]/50 shadow-[0_0_60px_rgba(92,141,255,.25)_inset]" />
      <div className="absolute left-1/2 top-[205px] h-[70px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(47,91,255,.3),transparent)]" />
    </div>
  );
}

function Devices() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-0 top-0 [transform:perspective(1800px)_rotateY(-14deg)_rotateX(3deg)] [transform-origin:60%_60%]">
        <Laptop>
          <AutoScreen />
        </Laptop>
      </div>
      <div className="absolute [transform:perspective(1400px)_rotateY(-8deg)]" style={{ left: 600, top: 120 }}>
        <Phone>
          <div className="absolute inset-x-0 bottom-0 top-[24px]">
            <AutoPhone />
          </div>
        </Phone>
      </div>
    </div>
  );
}

function FeatureCard({ f }: { f: Feature }) {
  return (
    <div className="group rounded-[30px] bg-gradient-to-br from-white via-[#d6e2ff] to-[#9db6ff] p-[1.5px] shadow-[0_2px_4px_rgba(16,24,72,.04),0_24px_50px_-20px_rgba(47,91,255,.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(16,24,72,.04),0_32px_60px_-18px_rgba(47,91,255,.6)]">
      <div className="relative flex items-center gap-4 overflow-hidden rounded-[28.5px] bg-white/92 px-5 py-5 backdrop-blur">
        {/* soft light in the corner */}
        <span aria-hidden className="pointer-events-none absolute -left-10 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgba(110,168,255,.28),transparent)]" />
        <span className="relative grid h-[60px] w-[60px] shrink-0 place-items-center rounded-[18px] bg-gradient-to-br from-[#2f5bff] via-[#4a72ff] to-[#6ea8ff] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_14px_26px_-12px_rgba(47,91,255,.85)] transition-transform duration-500 group-hover:scale-105">
          <f.Icon className="h-7 w-7" strokeWidth={1.9} />
        </span>
        <span className="relative min-w-0">
          <span className="block whitespace-nowrap text-[18px] font-bold leading-tight tracking-[-0.025em] text-[#0b1033]">{f.title}</span>
          <span className="mt-1 block text-[14px] leading-snug text-ink-soft">{f.text}</span>
        </span>
      </div>
    </div>
  );
}

function Outcomes() {
  return (
    <div className="container-x">
      <ul className="mx-auto flex flex-wrap items-center justify-center gap-y-3 lg:flex-nowrap">
        {OUTCOMES.map(({ title, Icon }, i) => (
          <li key={title} className="flex items-center">
            {i > 0 && <span aria-hidden className="mx-3 hidden h-7 w-px bg-[#2f5bff]/20 md:block xl:mx-5" />}
            <span className="flex items-center gap-2 whitespace-nowrap px-2 text-[14px] font-semibold leading-tight text-[#0b1033]">
              <Icon className="h-6 w-6 shrink-0 text-[#2f5bff]" strokeWidth={2} />
              {title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Scales a fixed-size child down to the available width (mobile). */
function FitBox({ w, h, children, className = "" }: { w: number; h: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.45);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(Math.min(1, e.contentRect.width / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ height: h * s }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

function FlyCard({ f, i, progress, reduce }: { f: Feature; i: number; progress: MotionValue<number>; reduce: boolean }) {
  const s = 0.05 + (i % 4) * 0.04; // gentle stagger
  const e = 0.47 + (i % 4) * 0.04;
  const x = useTransform(progress, [s, e], [reduce ? f.x : f.x * 0.12, f.x]);
  const y = useTransform(progress, [s, e], [reduce ? f.y : -50 + f.y * 0.12, f.y]);
  const scale = useTransform(progress, [s, e], [reduce ? 1 : 0.55, 1]);
  const opacity = useTransform(progress, [s, s + 0.12], [reduce ? 1 : 0, 1]);
  const blurPx = useTransform(progress, [s, e], [reduce ? 0 : 8, 0]);
  const filter = useTransform(blurPx, (b) => `blur(${b.toFixed(1)}px)`);

  return (
    <motion.div style={{ x, y, scale, opacity, filter, width: CARD_W, marginLeft: -CARD_W / 2 }} className="absolute top-0 will-change-transform">
      <FeatureCard f={f} />
    </motion.div>
  );
}
