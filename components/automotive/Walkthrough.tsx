"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const SRC = "/videos/ags-walkthrough.mp4";
const POSTER = "/videos/ags-walkthrough-poster.jpg";

/* chapter starts, taken from the captions in the walkthrough video */
const CHAPTERS = [
  { t: 0, label: "One operating system" },
  { t: 16, label: "Themes & live sync" },
  { t: 24, label: "AI walkaround uploader" },
  { t: 40, label: "300+ platforms & Facebook" },
  { t: 56, label: "Financing & trade-in" },
  { t: 64, label: "Visitor intelligence & deals" },
];

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The 4K product walkthrough: real screens, start to finish, with jump-to chapters. */
export function Walkthrough() {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(83);

  const seek = (t: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    v.currentTime = t;
    v.play().catch(() => {});
  };

  const chapters = CHAPTERS.map((c, i) => ({ ...c, end: CHAPTERS[i + 1]?.t ?? dur }));
  const active = chapters.findIndex((c) => time >= c.t && time < c.end);

  return (
    <section id="walkthrough" aria-labelledby="walkthrough-title" className="relative scroll-mt-[var(--header-h)] overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f2f6ff_100%)] py-24 md:py-32">
      <div aria-hidden className="absolute left-1/2 top-40 h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,#dfe8ff_0%,transparent_65%)]" />

      <div className="container-x relative">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow text-[#2f5bff]"
          >
            Product walkthrough · 4K
          </motion.p>
          <motion.h2
            id="walkthrough-title"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
            className="mt-4 text-[clamp(32px,4vw,58px)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0b1033]"
          >
            Watch AGS Automotive <span className="text-gradient">in action.</span>
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.12 }}
            className="mt-5 text-[17px] leading-relaxed text-[#4a5470]"
          >
            Real screens from the dealer portal, start to finish: setting up a site, listing a car, syndicating it and closing the deal.
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
          className="relative mx-auto mt-14 max-w-[1180px]"
        >
          <div aria-hidden className="absolute -inset-x-8 -bottom-10 top-12 -z-10 rounded-[48px] bg-[linear-gradient(120deg,#2f5bff40,#16a2ec33,#5b45f540)] blur-[60px]" />
          <div className="overflow-hidden rounded-[24px] border border-white bg-white p-1.5 shadow-[0_50px_110px_-45px_rgba(26,31,113,.65)] md:p-2">
            {/* browser bar */}
            <div className="flex items-center gap-2 px-3 pb-2 pt-1 md:px-4 md:pb-2.5 md:pt-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="mx-auto hidden truncate rounded-full bg-[#f3f5fa] px-4 py-1 text-[12px] text-[#6b7590] sm:block">dealer.appalachiangrowthsolutions.com</span>
              <span className="ml-auto rounded-full bg-[#eef3ff] px-2.5 py-0.5 text-[11px] font-bold text-[#2f5bff] sm:ml-0">4K</span>
            </div>
            <div className="relative overflow-hidden rounded-[16px] bg-[#070b1f]">
              <video
                ref={video}
                src={SRC}
                poster={POSTER}
                preload="metadata"
                playsInline
                controls={started}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 83)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onPlay={() => setStarted(true)}
                className="aspect-video w-full"
              />
              {!started && (
                <button
                  type="button"
                  onClick={() => seek(0)}
                  aria-label="Play the AGS Automotive walkthrough"
                  className="group absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_50%,rgba(7,11,31,.1),rgba(7,11,31,.5))]"
                >
                  <span className="relative grid h-20 w-20 place-items-center rounded-full bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white shadow-[0_20px_50px_-10px_rgba(47,91,255,.9)] transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#2f5bff]/40 [animation-duration:2.2s]" />
                    <Play className="relative h-8 w-8 translate-x-[3px] fill-current md:h-9 md:w-9" />
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur md:bottom-6 md:left-6">
                    1:23 · Full walkthrough
                  </span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* chapters */}
        <div className="no-scrollbar mx-auto mt-8 flex max-w-[1180px] gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {chapters.map((c, i) => {
            const on = started && i === active;
            const pct = on ? ((time - c.t) / (c.end - c.t)) * 100 : started && time >= c.end ? 100 : 0;
            return (
              <motion.button
                key={c.label}
                type="button"
                onClick={() => seek(c.t)}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease }}
                className={`relative min-w-[170px] shrink-0 overflow-hidden rounded-[16px] border px-4 py-3 text-left transition-[background,border-color,box-shadow] duration-300 lg:min-w-0 ${
                  on ? "border-[#cfdcff] bg-white shadow-[0_18px_40px_-24px_rgba(47,91,255,.7)]" : "border-[#e6ebf3] bg-white/70 hover:border-[#cfdcff] hover:bg-white"
                }`}
              >
                <span className={`font-mono text-[11.5px] ${on ? "text-[#2f5bff]" : "text-[#8a93ab]"}`}>{fmt(c.t)}</span>
                <span className="mt-0.5 block text-[13.5px] font-semibold leading-snug text-[#0b1033]">{c.label}</span>
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#eef2fb]">
                  <span className="block h-full bg-[linear-gradient(90deg,#2f5bff,#16a2ec)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
