"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { GrowthIcon, HandshakeIcon, LaptopCodeIcon, MegaphoneIcon, PeopleIcon, RobotIcon, SearchChartIcon } from "./EcoIcons";

/**
 * "Our growth ecosystem — A smarter, connected workflow."
 *
 * Left: a stack of 7 glass shelves (real CSS 3D plates with thickness), each carrying an icon.
 * Right: a pill per shelf with title + description.
 *
 * When the section scrolls into view:
 *   1. the shelves slide in from the left one by one,
 *   2. the pills slide in from the right side one by one (title first, then the description).
 * The shelves keep floating gently afterwards. Reduced-motion users get the final state.
 */

type Step = { title: string; text: string; Icon: ComponentType<{ className?: string }>; green?: boolean };

const STEPS: Step[] = [
  { title: "Website & App Development", text: "Build a fast, modern and high-performing digital foundation for your business.", Icon: LaptopCodeIcon },
  { title: "SEO & Marketing", text: "Increase your visibility, attract the right audience and drive consistent traffic.", Icon: SearchChartIcon },
  { title: "Lead Generation", text: "Turn traffic into qualified leads and real opportunities for your business.", Icon: PeopleIcon },
  { title: "AI Agents & Automations", text: "Automate conversations, follow-ups and key operations to save time and capture more opportunities.", Icon: RobotIcon },
  { title: "Sales Conversion", text: "Turn qualified leads into paying customers with a streamlined, data-driven sales process.", Icon: HandshakeIcon },
  { title: "Retargeting", text: "Re-engage interested visitors across multiple channels and bring them back to complete their journey.", Icon: MegaphoneIcon },
  { title: "Sustainable Business Growth", text: "Create a predictable, scalable and long-term growth engine for your business.", Icon: GrowthIcon, green: true },
];

const ROW = 104; // px between shelves
const PLATE = 208; // plate square size (px) before the isometric tilt
const ease = [0.22, 1, 0.36, 1] as const;

export function Ecosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const show = inView || !!reduce;

  // Fit the whole section into one screen: scale the shelves + pills block to the space
  // left under the header, the heading and the padding.
  const BLOCK_H = ROW * STEPS.length + 20;
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const calc = () =>
      setFit(Math.max(0.66, Math.min(1.18, (window.innerHeight - 72 - 70) / BLOCK_H, (window.innerWidth - 80) / 1300)));
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [BLOCK_H]);

  // timeline (seconds)
  const plateDelay = (i: number) => (reduce ? 0 : i * 0.12);
  const pillDelay = (i: number) => (reduce ? 0 : 1.05 + i * 0.16);

  return (
    <>
    {/* ── Intro: its own white text section ── */}
    <section aria-labelledby="eco-title" className="relative border-t border-[#e6ebf5] bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_45%,#f5f8ff_100%)] pb-44 pt-20 md:pb-48 md:pt-24">
      {/* soft, shaded curvy blend from the white intro into the blue section below */}
      <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[160px] w-full md:h-[200px]">
        <defs>
          <linearGradient id="eco-blend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3ecff" stopOpacity="0" />
            <stop offset=".45" stopColor="#e3ecff" stopOpacity=".55" />
            <stop offset="1" stopColor="#e3ecff" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M0 80C260 30 480 120 760 92C1040 64 1240 30 1440 64V200H0Z" fill="url(#eco-blend)" />
      </svg>
      <div className="container-x relative text-center">
        <Reveal>
          <p className="flex items-center justify-center gap-4 text-[13px] font-bold uppercase tracking-[0.24em] text-[#0b1033]">
            <span className="h-px w-16 bg-[#2f5bff]/70 sm:w-28" />
            Our growth ecosystem
            <span className="h-px w-16 bg-[#2f5bff]/70 sm:w-28" />
          </p>
          <h2 id="eco-title" className="mt-4 text-[clamp(34px,4vw,60px)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0b1033]">
            A Smarter, <span className="text-[#1f6bff]">Connected Workflow.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[1040px] text-[clamp(16px,1.25vw,19px)] text-[#2b3550]">
            A unified system that turns your digital presence into more leads, more sales and long-term business growth.
          </p>
        </Reveal>
      </div>
    </section>

    {/* ── Shelves + pills ── */}
    <section aria-label="Growth ecosystem steps" className="relative flex flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,#e3ecff_0%,#eef3ff_35%,#f3f7ff_70%,#eaf1ff_100%)] py-16 lg:min-h-[calc(100vh-var(--header-h))] lg:py-8">
      <Backdrop />
      <div className="container-x relative">
        {/* ── Desktop: shelves + pills ── */}
        <div ref={ref} className="relative mx-auto hidden lg:block" style={{ height: BLOCK_H * fit }}>
          <div className="absolute left-1/2 top-0 w-[1300px] origin-top" style={{ height: BLOCK_H, transform: `translateX(-50%) scale(${fit})` }}>
          {STEPS.map((s, i) => {
            const top = i * ROW;
            return (
              <div key={s.title} className="absolute inset-x-0" style={{ top, height: ROW, zIndex: 10 + i }}>
                {/* shelf (slides in from the left, then floats) */}
                <motion.div
                  className="absolute left-0 top-1/2 h-0 w-[370px]"
                  initial={reduce ? false : { x: -300, opacity: 0 }}
                  animate={show ? { x: 0, opacity: 1 } : undefined}
                  transition={{ type: "spring", stiffness: 70, damping: 16, delay: plateDelay(i) }}
                >
                  <div className={reduce ? "" : "eco-float"} style={{ animationDelay: `${-i * 0.55}s` }}>
                    <Shelf green={s.green} />
                    <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-[72%]">
                      <span aria-hidden className={`absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full ${s.green ? "bg-[radial-gradient(closest-side,rgba(34,197,94,.35),transparent)]" : "bg-[radial-gradient(closest-side,rgba(79,141,255,.45),transparent)]"}`} />
                      <s.Icon className={`relative ${i === 0 ? "h-[104px] w-[104px]" : "h-[80px] w-[80px]"} ${s.green ? "drop-shadow-[0_8px_10px_rgba(22,163,74,.35)]" : "drop-shadow-[0_8px_10px_rgba(31,79,224,.35)]"}`} />
                    </div>
                  </div>
                </motion.div>

                {/* pill */}
                <motion.div
                  className="absolute left-[400px] right-0 top-1/2 -translate-y-1/2"
                  initial={reduce ? false : { opacity: 0, x: 320 }}
                  animate={show ? { opacity: 1, x: 0 } : undefined}
                  transition={{ type: "spring", stiffness: 80, damping: 18, delay: pillDelay(i) }}
                >
                  <Pill step={s} delay={pillDelay(i)} show={show} reduce={!!reduce} />
                </motion.div>
              </div>
            );
          })}
          {/* floor glow under the stack */}
          <div aria-hidden className="absolute bottom-[-34px] left-[15px] h-24 w-[340px] rounded-[50%] bg-[radial-gradient(closest-side,rgba(47,91,255,.35),transparent)]" />
          </div>
        </div>

        {/* ── Mobile / tablet: simple list ── */}
        <ul className="mx-auto max-w-2xl space-y-3 lg:hidden">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`flex items-center gap-4 rounded-3xl border p-4 shadow-[0_14px_30px_-20px_rgba(47,91,255,.5)] ${s.green ? "border-[#9be7b4] bg-[linear-gradient(120deg,#ecfdf3,#d4f7e1)]" : "border-white bg-white/85"}`}
            >
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${s.green ? "bg-white/70" : "bg-[#eef3ff]"}`}>
                <s.Icon className="h-10 w-10" />
              </span>
              <span>
                <span className="block text-[17px] font-bold leading-tight text-[#0b1033]">{s.title}</span>
                <span className="mt-1 block text-[14px] leading-snug text-[#2b3550]">{s.text}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <style>{`
        .eco-float { animation: eco-float 5.5s ease-in-out infinite; }
        @keyframes eco-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50%      { transform: translate3d(0, -7px, 0); }
        }
      `}</style>
    </section>
    </>
  );
}

/** Isometric glass plate with real thickness (stacked layers along the plate's normal). */
function Shelf({ green = false }: { green?: boolean }) {
  const edge = green ? "#9fe3b9" : "#a9c2ff";
  const top = green
    ? "linear-gradient(135deg, rgba(240,255,246,.95), rgba(196,240,214,.9) 55%, rgba(150,225,182,.9))"
    : "linear-gradient(135deg, rgba(246,250,255,.96), rgba(206,222,255,.9) 55%, rgba(160,190,255,.9))";
  return (
    <div className="absolute left-1/2 top-0" style={{ width: PLATE, height: PLATE, marginLeft: -PLATE / 2, marginTop: -PLATE / 2 }}>
      <div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform: "rotateX(73deg) rotateZ(45deg)" }}>
        {Array.from({ length: 7 }).map((_, k) => (
          <div
            key={k}
            className="absolute inset-0 rounded-[40px]"
            style={{ transform: `translateZ(${-(k + 1) * 2}px)`, background: k === 6 ? (green ? "#6fd39a" : "#7fa4ff") : edge, opacity: 0.95 }}
          />
        ))}
        <div
          className="absolute inset-0 rounded-[40px] border-2 border-white/90"
          style={{ background: top, boxShadow: `inset 0 0 40px rgba(255,255,255,.7), 0 0 30px ${green ? "rgba(34,197,94,.35)" : "rgba(47,91,255,.35)"}` }}
        />
      </div>
    </div>
  );
}

function Pill({ step, delay, show, reduce }: { step: Step; delay: number; show: boolean; reduce: boolean }) {
  const t = (d: number) => ({ duration: 0.45, ease, delay: reduce ? 0 : delay + d });
  return (
    <div
      className={`flex items-center gap-6 rounded-full border px-8 py-3 shadow-[0_18px_40px_-22px_rgba(47,91,255,.55)] backdrop-blur ${
        step.green ? "border-[#8fe0ad] bg-[linear-gradient(120deg,#effdf5,#d2f6df)] shadow-[0_18px_40px_-20px_rgba(34,197,94,.55)]" : "border-white bg-white/85"
      }`}
    >
      <motion.span
        className="w-[235px] shrink-0 text-[19px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b1033]"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={t(0.15)}
      >
        {step.title}
      </motion.span>
      <motion.span
        aria-hidden
        className="h-10 w-px shrink-0 bg-[#0b1033]/25"
        initial={reduce ? false : { scaleY: 0 }}
        animate={show ? { scaleY: 1 } : undefined}
        transition={t(0.25)}
      />
      <motion.span
        className="text-[15.5px] leading-[1.4] text-[#1d2640]"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={t(0.35)}
      >
        {step.text}
      </motion.span>
    </div>
  );
}

/** Soft light beams and glows like the reference (static). */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_180px)]">
      <div className="absolute -left-40 top-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(110,168,255,.25),transparent)]" />
      <div className="absolute -right-40 bottom-0 h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(92,141,255,.22),transparent)]" />
      <div className="absolute -left-20 top-0 h-[140%] w-40 -rotate-[32deg] bg-gradient-to-b from-white/0 via-white/60 to-white/0" />
      <div className="absolute right-10 top-0 h-[140%] w-56 rotate-[28deg] bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
    </div>
  );
}
