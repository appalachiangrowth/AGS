"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeftRight, Check, Share2, FileCheck2, Globe, Lock, Megaphone, Newspaper, Palette, Server, Smartphone, Sparkles, UserCog } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CarArt } from "@/components/home/StackDevices";

const ease = [0.22, 1, 0.36, 1] as const;

const INCLUDED = [
  { Icon: Lock, label: "Custom dealership domain & SSL" },
  { Icon: Smartphone, label: "Mobile-first websites" },
  { Icon: Palette, label: "Website themes & customization" },
  { Icon: Sparkles, label: "AI-powered vehicle tools" },
  { Icon: UserCog, label: "Team roles & permissions" },
  { Icon: Newspaper, label: "Blog management" },
  { Icon: ArrowLeftRight, label: "CSV / XML import & export" },
  { Icon: FileCheck2, label: "Deal paperwork & forms" },
];

/* ───────────── the live sync diagram, drawn on a fixed 600 × 540 stage and scaled to fit ───────────── */

const STAGE = { w: 624, h: 580 };
const FROM = { x: 248, y: 290 };
const TO_X = 386;
const DEST = [
  { key: "cargurus", y: 72 },
  { key: "platforms", y: 217 },
  { key: "website", y: 363 },
  { key: "facebook", y: 508 },
] as const;
const path = (y: number) => `M ${FROM.x} ${FROM.y} C ${FROM.x + 75} ${FROM.y}, ${TO_X - 75} ${y}, ${TO_X} ${y}`;
const PACKETS = ["2017 Tacoma", "2020 Mustang", "2022 RAV4", "2009 Silverado", "2015 BMW 528i", "2004 4Runner"];

function Fit({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(Math.min(1.15, e.contentRect.width / STAGE.w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full" style={{ height: STAGE.h * k }}>
      <div className="absolute left-1/2 top-0 origin-top" style={{ width: STAGE.w, height: STAGE.h, transform: `translateX(-50%) scale(${k})` }}>
        {children}
      </div>
    </div>
  );
}

function DestCard({ y, icon, title, sub, status, live, delay }: { y: number; icon: ReactNode; title: string; sub: string; status: ReactNode; live: boolean; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: 30, scale: 0.92 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 160, damping: 18, delay }}
      className="absolute left-[386px] w-[236px] -translate-y-1/2 rounded-[18px] border border-white bg-white/95 p-3.5 shadow-[0_24px_50px_-26px_rgba(26,31,113,.55)] backdrop-blur"
      style={{ top: y }}
    >
      <div className="flex items-center gap-2.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white">{icon}</span>
        <div className="min-w-0">
          <p className="text-[14px] font-bold leading-tight text-[#0b1033]">{title}</p>
          <p className="truncate text-[11.5px] text-[#6b7590]">{sub}</p>
        </div>
      </div>
      <div className={`mt-3 flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors duration-500 ${live ? "bg-[#ecfdf3] text-[#15803d]" : "bg-[#f3f6ff] text-[#2f5bff]"}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-[#22c55e]" : "animate-pulse bg-[#2f5bff]"}`} />
        {status}
      </div>
    </motion.div>
  );
}

function SyncDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setTick((t) => t + 1), 1400);
    return () => clearInterval(id);
  }, [inView, reduce]);
  const phase = tick % 8; // a full feed cycle every ~11 s
  const sent = Math.min(38, 30 + phase);
  const fbPosts = Math.min(3, Math.floor(phase / 2));

  return (
    <div ref={ref}>
      <Fit>
        {/* soft backdrop */}
        <div aria-hidden className="absolute inset-[6%_2%] rounded-[40px] bg-[radial-gradient(ellipse_at_40%_50%,#e3ebff_0%,rgba(227,235,255,0)_70%)]" />

        {/* connection lines */}
        <svg aria-hidden viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="ags-line" x1="0" x2="1">
              <stop offset="0" stopColor="#2f5bff" stopOpacity=".55" />
              <stop offset="1" stopColor="#16a2ec" stopOpacity=".55" />
            </linearGradient>
          </defs>
          {DEST.map((d) => (
            <g key={d.key}>
              <path d={path(d.y)} fill="none" stroke="#dbe4fb" strokeWidth="6" strokeLinecap="round" />
              <path d={path(d.y)} fill="none" stroke="url(#ags-line)" strokeWidth="2" strokeDasharray="6 8" className={reduce ? "" : "ags-dash"} />
            </g>
          ))}
        </svg>

        {/* vehicles travelling along the lines */}
        {!reduce &&
          DEST.map((d, di) =>
            [0, 1].map((n) => (
              <span
                key={`${d.key}-${n}`}
                className="ags-packet absolute left-0 top-0 whitespace-nowrap rounded-full border border-white bg-white px-2 py-[3px] text-[10.5px] font-semibold text-[#2f5bff] shadow-[0_8px_18px_-8px_rgba(47,91,255,.7)]"
                style={{ offsetPath: `path("${path(d.y)}")`, animationDelay: `${di * 0.9 + n * 1.9}s` }}
              >
                {PACKETS[(di * 2 + n) % PACKETS.length]}
              </span>
            )),
          )}

        {/* live inventory source */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -30, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="absolute left-[8px] w-[240px] -translate-y-1/2 rounded-[20px] border border-white bg-white p-4 shadow-[0_30px_60px_-28px_rgba(26,31,113,.6)]"
          style={{ top: FROM.y }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[13.5px] font-bold text-[#0b1033]">Live inventory</p>
            <span className="flex items-center gap-1 rounded-full bg-[#ecfdf3] px-2 py-0.5 text-[10px] font-bold text-[#15803d]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e]/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
              </span>
              Synced
            </span>
          </div>
          <p className="text-[11px] text-[#6b7590]">38 vehicles · one source of truth</p>
          <div className="mt-3 space-y-2">
            {[
              ["2017 Toyota Tacoma SR5", "$17,500", ["#f4f6fa", "#b7c0d0"]],
              ["2020 Ford Mustang I4", "$13,600", ["#e7473c", "#a3201a"]],
              ["2022 Toyota RAV4 XLE", "$29,450", ["#2f5bff", "#1a2f99"]],
            ].map(([name, price, paint], i) => (
              <div key={name as string} className={`flex items-center gap-2 rounded-[10px] border p-1.5 transition-colors duration-500 ${phase % 3 === i ? "border-[#cfdcff] bg-[#f5f8ff]" : "border-[#eef1f6]"}`}>
                <span className="flex h-8 w-12 shrink-0 items-end justify-center overflow-hidden rounded-[6px] bg-[linear-gradient(180deg,#eef2fa,#d9e1ef)]">
                  <CarArt type={i === 1 ? "sedan" : "suv"} paint={paint as string[]} className="w-[92%] translate-y-[8%]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-[#0b1033]">{name as string}</p>
                  <p className="text-[10.5px] font-bold text-[#2f5bff]">{price as string}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <DestCard
          y={DEST[0].y}
          delay={0.15}
          icon={<Server className="h-5 w-5" />}
          title="CarGurus & Cars.com"
          sub="Inventory feeds via SFTP"
          live={phase >= 6}
          status={phase >= 6 ? `Feeds delivered · ${sent} vehicles` : `Building feeds · ${sent} / 38`}
        />
        <DestCard
          y={DEST[1].y}
          delay={0.25}
          icon={<Share2 className="h-5 w-5" />}
          title="300+ platforms"
          sub="Marketplaces & listing sites"
          live={phase >= 3}
          status={phase >= 3 ? "Syndicated to 300+ sites" : "Preparing listings…"}
        />
        <DestCard
          y={DEST[2].y}
          delay={0.35}
          icon={<Globe className="h-5 w-5" />}
          title="Your website"
          sub="yourdealership.com"
          live
          status="Live as soon as you publish"
        />
        <DestCard
          y={DEST[3].y}
          delay={0.45}
          icon={<Megaphone className="h-5 w-5" />}
          title="Facebook"
          sub="Page & Marketplace publishing"
          live={fbPosts > 0}
          status={fbPosts > 0 ? `${fbPosts} of 5 posted today` : "Ready to post"}
        />
      </Fit>
    </div>
  );
}

/** Integrations with CarGurus and Facebook, then the compact list of everything else included. */
export function Integrations() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="integrations-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f6ff_55%,#ffffff_100%)] py-24 md:py-32">
      <style>{`
        @keyframes ags-flow { 0% { offset-distance: 0%; opacity: 0; transform: scale(.7); } 12% { opacity: 1; transform: scale(1); } 88% { opacity: 1; transform: scale(1); } 100% { offset-distance: 100%; opacity: 0; transform: scale(.7); } }
        .ags-packet { offset-rotate: 0deg; animation: ags-flow 3.8s cubic-bezier(.45,.05,.35,1) infinite; opacity: 0; }
        @keyframes ags-dash { to { stroke-dashoffset: -28; } }
        .ags-dash { animation: ags-dash 1.2s linear infinite; }
      `}</style>
      <div aria-hidden className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#86d4fc]/20 blur-[120px]" />
      <div aria-hidden className="absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#6f9bff]/15 blur-[120px]" />

      <div className="container-x relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
          {/* on mobile the column dissolves so the order is: heading, diagram, then the included tiles */}
          <div className="min-w-0 max-lg:contents">
            <div className="min-w-0 max-lg:order-1">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="eyebrow text-[#2f5bff]"
            >
              Integrations &amp; everything included
            </motion.p>
            <motion.h2
              id="integrations-title"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="mt-4 text-[clamp(30px,3.4vw,52px)] font-bold leading-[1.03] tracking-[-0.04em] text-[#0b1033]"
            >
              Your inventory, <span className="text-gradient">everywhere buyers shop.</span>
            </motion.h2>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.12 }}
              className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-[#4a5470]"
            >
              Publish a car once and it reaches CarGurus and Cars.com through automated SFTP inventory feeds, 300+ more listing platforms, your website instantly, and your Facebook Page and Marketplace through guided publishing. Every listing stays in step with your lot.
            </motion.p>
            </div>

            <div className="min-w-0 max-lg:order-3 lg:mt-10">
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#8a93ab]">Also included</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {INCLUDED.map(({ Icon, label }, i) => (
                  <motion.li
                    key={label}
                    initial={reduce ? false : { opacity: 0, y: 14, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.1 + i * 0.05 }}
                    className="group flex items-center gap-3 rounded-[14px] border border-[#e6ebf3] bg-white/85 px-3.5 py-3 text-[14.5px] font-semibold text-[#1f2747] backdrop-blur transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[#cfdcff] hover:shadow-[0_16px_34px_-22px_rgba(47,91,255,.6)]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#eef3ff,#dfe8ff)] text-[#2f5bff] transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    {label}
                    <Check className="ml-auto h-4 w-4 shrink-0 text-[#2f5bff] opacity-0 transition-opacity duration-300 group-hover:opacity-100" strokeWidth={3} />
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 max-lg:order-2">
            <SyncDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
