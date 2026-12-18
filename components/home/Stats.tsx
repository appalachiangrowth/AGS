"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";

/**
 * "By the numbers" as a slim dark bar that sits between two light sections.
 * Numbers count up when the bar scrolls in, a soft light sweeps across it, and
 * the brand/pink glows from the old full-height section are kept in miniature.
 * TODO: stats are placeholders — replace in lib/content.ts.
 */
export function Stats() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="stats-title" className="relative bg-white py-8 md:py-10">
      <style>{`
        @keyframes sb-sweep { 0% { transform: translateX(-130%); } 55%, 100% { transform: translateX(430%); } }
        .sb-sweep { animation: sb-sweep 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sb-sweep { display: none; } }
      `}</style>
      <div className="container-x">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-[22px] bg-ink text-white shadow-[0_20px_44px_-24px_rgba(20,24,60,.7)]"
        >
          {/* miniature glows */}
          <div aria-hidden className="absolute -left-16 -top-20 -z-10 h-56 w-56 rounded-full bg-brand/35 blur-[70px]" />
          <div aria-hidden className="absolute -bottom-24 -right-10 -z-10 h-56 w-56 rounded-full bg-pink/25 blur-[70px]" />
          {/* light sweep */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="sb-sweep absolute inset-y-0 left-0 w-1/5 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,.07),transparent)]" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-[1.1fr_repeat(4,1fr)]">
            <div className="col-span-2 flex flex-col justify-center border-b border-white/10 px-6 py-4 lg:col-span-1 lg:border-b-0 lg:border-r lg:py-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-white/45">By the numbers</p>
              <h2 id="stats-title" className="mt-1 text-[17px] font-semibold leading-snug tracking-[-0.01em]">
                Steady climbs, <span className="text-gradient">real results.</span>
              </h2>
            </div>
            <dl className="contents">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col justify-center px-6 py-4 lg:py-5 ${i < stats.length - 1 ? "lg:border-r lg:border-white/10" : ""} ${i % 2 === 0 ? "border-r border-white/10 lg:border-r" : ""} ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""}`}
                >
                  <dt className="order-2 mt-1 text-[12.5px] text-white/55">{s.label}</dt>
                  <dd className="order-1 text-[clamp(26px,2.4vw,34px)] font-semibold leading-none tracking-[-0.035em]">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
