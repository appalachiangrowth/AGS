"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Counter } from "@/components/ui/Counter";
import { stats } from "@/lib/content";
import { WORK } from "@/lib/portfolio";
import { WorkMedia } from "./Media";

const ease = [0.22, 1, 0.36, 1] as const;

/** Three columns of project tiles for the tilted, endlessly scrolling wall. */
const COLS = [
  ["dealer-platform", "salem-golf-zone", "seo", "ags-rugs"],
  ["tabibistan", "peerless", "agentic-ai", "happy-motors"],
  ["ags-rugs", "digital-marketing", "dealer-platform", "website-development"],
].map((ids) => ids.map((id) => WORK.find((w) => w.id === id)!));

export function PortfolioHero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f3f5ff_0%,#f7f8ff_55%,#ffffff_100%)] pb-16 pt-[calc(var(--header-h)+48px)] lg:pb-24">
      {/* soft colour + faint grid */}
      <div aria-hidden className="absolute -left-40 -top-24 -z-10 h-[520px] w-[520px] rounded-full bg-[#6f9bff]/25 blur-[110px]" />
      <div aria-hidden className="absolute -right-24 top-40 -z-10 h-[460px] w-[460px] rounded-full bg-[#86d4fc]/25 blur-[110px]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 [background:linear-gradient(#dfe6f7_1px,transparent_1px)_0_0/56px_56px,linear-gradient(90deg,#dfe6f7_1px,transparent_1px)_0_0/56px_56px] [mask-image:radial-gradient(ellipse_at_30%_30%,#000_10%,transparent_65%)]"
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        {/* copy */}
        <div>
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2f5bff] shadow-[0_6px_18px_-10px_rgba(47,91,255,.6)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f5bff]/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2f5bff]" />
            </span>
            Portfolio
          </motion.span>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
            className="mt-5 text-[clamp(40px,5.2vw,76px)] font-bold leading-[1.02] tracking-[-0.045em] text-[#0b1033]"
          >
            Work that
            <br />
            <span className="text-gradient">moves the numbers.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.16 }}
            className="mt-5 max-w-[540px] text-[clamp(16px,1.25vw,19px)] leading-relaxed text-[#4a5470]"
          >
            Two platforms we build and run ourselves, client builds across automotive, sports and retail, and the services behind
            every one of them — designed, engineered and grown by one team.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(135deg,#2f5bff,#4f46e5)] px-6 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(47,91,255,.8)] transition-transform hover:-translate-y-0.5"
            >
              Explore the work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <Link
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#d9e2f7] bg-white/80 px-6 text-[15px] font-semibold text-[#1d2a55] transition-colors hover:border-[#b9cafb]"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* stats */}
          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.32 }}
            className="mt-12 grid max-w-[560px] grid-cols-2 gap-x-8 gap-y-6 border-t border-[#e3e9f6] pt-8 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-[28px] font-bold leading-none tracking-[-0.03em] text-[#0b1033]">
                  <Counter value={s.value} suffix={s.suffix} className="text-gradient" />
                </dd>
                <dt className="mt-1.5 text-[13px] text-[#5b6480]">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* tilted, endlessly scrolling project wall */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.15 }}
          aria-hidden
          className="pf-wall relative h-[440px] overflow-hidden rounded-[32px] [mask-image:linear-gradient(180deg,transparent,#000_14%,#000_86%,transparent)] sm:h-[560px]"
        >
          <div className="absolute inset-[-12%] grid grid-cols-3 gap-4 [transform:perspective(1800px)_rotateX(14deg)_rotateZ(-9deg)]">
            {COLS.map((col, c) => (
              <div key={c} className="relative overflow-hidden">
                <div className={reduce ? "" : c % 2 ? "pf-col-down" : "pf-col-up"} style={{ animationDuration: `${38 + c * 7}s` }}>
                  {[...col, ...col].map((w, i) => (
                    <div key={`${w.id}-${i}`} className="mb-4 h-[190px] overflow-hidden rounded-[20px] border border-white bg-white shadow-[0_18px_36px_-20px_rgba(26,31,113,.5)] sm:h-[220px]">
                      <WorkMedia media={w.media} title={w.title} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
