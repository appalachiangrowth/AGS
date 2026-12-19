"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";

/**
 * "By the numbers" — a slim light bar: a gradient heading on the left and four ring gauges
 * (blue, violet, green, orange) with the number and label inside each ring.
 * Motion: the bar rises in, each ring's arc draws around while its number counts up,
 * then a small glowing dot keeps orbiting each ring, the ring tint breathes softly and a
 * light sweep crosses the bar. Hovering a ring lifts it.
 * TODO: stats are placeholders — replace in lib/content.ts.
 */

const RINGS = [
  { from: "#2f5bff", to: "#16a2ec", tint: "rgba(47,91,255,.10)", fill: 0.78 },
  { from: "#1f4fd8", to: "#6f9bff", tint: "rgba(31,79,216,.10)", fill: 0.62 },
  { from: "#0ea5e9", to: "#86d4fc", tint: "rgba(14,165,233,.10)", fill: 0.86 },
  { from: "#2449e0", to: "#38bdf8", tint: "rgba(36,73,224,.10)", fill: 0.7 },
];
const ease = [0.22, 1, 0.36, 1] as const;
const SIZE = 80;
const STROKE = 5;
const R = (SIZE - STROKE) / 2 - 2;
const CIRC = 2 * Math.PI * R;

function Ring({ i, value, suffix, label, reduce }: { i: number; value: number; suffix: string; label: string; reduce: boolean }) {
  const ring = RINGS[i % RINGS.length];
  const gid = `ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = SIZE / 2;
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.12 }}
      className="group relative grid shrink-0 place-items-center transition-transform duration-300 hover:-translate-y-1 max-sm:-m-[10px] max-sm:scale-[.76]"
      style={{ width: SIZE, height: SIZE }}
    >
      {/* soft colored tint inside the ring, breathing */}
      <span
        className="sb-breathe absolute rounded-full"
        style={{ inset: STROKE + 4, background: `radial-gradient(circle at 50% 40%, #fff 0%, ${ring.tint} 70%)`, animationDelay: `${-i * 0.8}s` }}
      />
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 -rotate-90 overflow-visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={ring.from} />
            <stop offset="1" stopColor={ring.to} />
          </linearGradient>
        </defs>
        {/* track */}
        <circle cx={c} cy={c} r={R} fill="none" stroke="#eef1f8" strokeWidth={STROKE} />
        {/* arc that draws in */}
        <motion.circle
          cx={c}
          cy={c}
          r={R}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRC}
          initial={reduce ? false : { strokeDashoffset: CIRC }}
          whileInView={{ strokeDashoffset: CIRC * (1 - ring.fill) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.8, ease, delay: 0.3 + i * 0.12 }}
          style={{ filter: `drop-shadow(0 2px 4px ${ring.tint.replace(".10", ".45")})` }}
        />
      </svg>
      {/* glowing dot orbiting the ring */}
      {!reduce && (
        <span className="sb-orbit absolute inset-0" style={{ animationDelay: `${-i * 1.7}s` }}>
          <span
            className="absolute left-1/2 h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-white"
            style={{ top: STROKE / 2 + 2 - 4, boxShadow: `0 0 0 2px ${ring.from}, 0 0 10px 2px ${ring.to}` }}
          />
        </span>
      )}
      {/* number + label */}
      <div className="relative px-3 text-center">
        <p className="text-[14.5px] font-bold leading-none tracking-[-0.03em] text-[#0b1033]">
          <Counter value={value} suffix={suffix} />
        </p>
        <p className="mx-auto mt-0.5 max-w-[58px] text-[8.5px] font-medium leading-tight text-[#5b6480]">{label}</p>
      </div>
    </motion.div>
  );
}

export function Stats() {
  const reduce = !!useReducedMotion();
  return (
    <section aria-labelledby="stats-title" className="relative bg-white py-6 md:py-8">
      <style>{`
        @keyframes sb-sweep { 0% { transform: translateX(-130%) skewX(-12deg); } 55%, 100% { transform: translateX(620%) skewX(-12deg); } }
        .sb-sweep { animation: sb-sweep 7s ease-in-out infinite; }
        @keyframes sb-orbit { to { transform: rotate(360deg); } }
        .sb-orbit { animation: sb-orbit 9s linear infinite; }
        @keyframes sb-breathe { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.06); opacity: .75; } }
        .sb-breathe { animation: sb-breathe 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sb-sweep, .sb-orbit, .sb-breathe { animation: none; } .sb-sweep { display: none; } }
      `}</style>

      <div className="px-3 md:px-5">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
          className="relative isolate flex flex-col items-center gap-3 overflow-hidden sm:gap-5 rounded-[20px] border border-white bg-[linear-gradient(180deg,#ffffff_0%,#f4f7ff_100%)] px-3 py-4 sm:px-6 lg:py-3 shadow-[0_22px_48px_-26px_rgba(47,91,255,.5),inset_0_1px_0_rgba(255,255,255,.9)] lg:flex-row lg:justify-between lg:gap-12 lg:px-12"
        >
          {/* light sweep */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[24px]">
            <div className="sb-sweep absolute inset-y-0 left-0 w-1/6 bg-[linear-gradient(100deg,transparent,rgba(214,226,255,.7),transparent)]" />
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="text-center lg:text-left"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2f5bff]">By the numbers</p>
            <h2 id="stats-title" className="mt-1.5 text-[clamp(19px,1.7vw,23px)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0b1033]">
              Steady climbs,
              <br />
              <span className="text-gradient">real results.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-4 gap-x-4 sm:gap-x-6 lg:flex lg:gap-12 xl:gap-16">
            {stats.map((s, i) => (
              <Ring key={s.label} i={i} value={s.value} suffix={s.suffix} label={s.label} reduce={reduce} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
