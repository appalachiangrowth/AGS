"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { AutoScreen } from "@/components/home/StackDevices";
import { CASES, logoFor } from "@/lib/portfolio";
import { BrowserFrame, Photo, ScaledScreen } from "./Media";

const ease = [0.22, 1, 0.36, 1] as const;
type Case = (typeof CASES)[number];

function CaseMedia({ c }: { c: Case }) {
  if (c.media.type === "dealer")
    return (
      <BrowserFrame url="dealer.appalachiangrowthsolutions.com">
        <ScaledScreen w={616} h={385}>
          <AutoScreen />
        </ScaledScreen>
      </BrowserFrame>
    );
  if (c.media.type === "screenshot")
    return (
      <BrowserFrame url="tabibistan.com">
        <Photo src={c.media.src} pos="50% 0%" alt={c.title} />
      </BrowserFrame>
    );
  return (
    <div className="relative h-full overflow-hidden rounded-[22px] border border-white shadow-[0_24px_50px_-26px_rgba(26,31,113,.55)]">
      <Photo src={c.media.src} pos={c.media.pos} alt={c.title} w={1400} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,28,0)_45%,rgba(6,12,28,.6)_100%)]" />
      <span className="absolute bottom-5 left-5 rounded-full border border-white/40 bg-white/15 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md">
        {c.title} · {c.industry}
      </span>
    </div>
  );
}

function CaseRow({ c, i }: { c: Case; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const flip = i % 2 === 1;

  return (
    <div ref={ref} id={c.id} className="grid scroll-mt-[calc(var(--header-h)+24px)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
      {/* media with soft parallax */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: flip ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
        className={`relative ${flip ? "lg:order-2" : ""}`}
      >
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(111,155,255,.35),transparent)] blur-2xl" />
        <motion.div style={{ y }} className="aspect-[16/10] w-full">
          <CaseMedia c={c} />
        </motion.div>
      </motion.div>

      {/* story */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[13px] font-semibold text-[#2f5bff]">{String(i + 1).padStart(2, "0")}</span>
          <span className="h-px w-10 bg-[#c9d6fb]" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#6b7490]">
            {c.kind} · {c.industry}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-4">
          {logoFor(c.id) && (
            <span className="grid h-16 w-[112px] shrink-0 place-items-center rounded-[18px] border border-[#e6ebf5] bg-white p-1.5 shadow-[0_14px_30px_-18px_rgba(26,31,113,.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoFor(c.id)} alt="" aria-hidden className="h-full w-full object-contain" draggable={false} />
            </span>
          )}
          <h3 className="text-[clamp(26px,2.6vw,38px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0b1033]">{c.title}</h3>
        </div>

        <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a93ab]">The challenge</p>
        <p className="mt-1.5 text-[16px] leading-relaxed text-[#4a5470]">{c.challenge}</p>

        <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8a93ab]">What we built</p>
        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {c.built.map((b) => (
            <li key={b} className="flex items-start gap-2 text-[14.5px] text-[#1d2a55]">
              <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#e8efff]">
                <Check className="h-2.5 w-2.5 text-[#2f5bff]" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {c.results.map((r, k) => (
            <motion.span
              key={r}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease, delay: 0.3 + k * 0.08 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6e2ff] bg-[linear-gradient(180deg,#ffffff,#f1f5ff)] px-3.5 py-1.5 text-[13px] font-semibold text-[#1f3fbf] shadow-[0_6px_14px_-10px_rgba(47,91,255,.7)]"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              {r}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function CaseSpotlights() {
  return (
    <section aria-labelledby="cases-title" className="relative overflow-x-clip bg-[linear-gradient(180deg,#f6f8ff_0%,#eef3ff_50%,#f6f8ff_100%)] py-20 md:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#d6e0f5,transparent)]" />
      <div className="container-x">
        <div className="max-w-[720px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2f5bff]">Selected case studies</p>
          <h2 id="cases-title" className="mt-3 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0b1033]">
            The story behind <span className="text-gradient">the work.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#4a5470]">What each project needed, what we built, and what changed after launch.</p>
        </div>
        <div className="mt-16 space-y-24 md:space-y-32">
          {CASES.map((c, i) => (
            <CaseRow key={c.id} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
