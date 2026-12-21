"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TOUR } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The guided product tour (4K walkthrough), with chapters that jump straight to each part of the video. */
export function TourVideo() {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(176);

  const seek = useCallback((t: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    v.currentTime = t;
    v.play().catch(() => {});
  }, []);

  // the hero's "Watch the tour" button plays from here
  useEffect(() => {
    const on = (e: Event) => seek(Number((e as CustomEvent).detail) || 0);
    window.addEventListener("ags-tour", on);
    return () => window.removeEventListener("ags-tour", on);
  }, [seek]);

  const chapters = TOUR.chapters.map((c, i) => ({ ...c, end: TOUR.chapters[i + 1]?.t ?? dur }));
  const active = chapters.findIndex((c) => time >= c.t && time < c.end);

  return (
    <section id="tour" aria-labelledby="tour-title" className="relative isolate scroll-mt-[var(--header-h)] overflow-hidden bg-[linear-gradient(180deg,#f3f6ff_0%,#ffffff_55%,#f3f6ff_100%)] py-24 md:py-32">
      <div aria-hidden className="absolute left-1/2 top-24 -z-10 h-[560px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,#dbe6ff_0%,transparent_65%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[.35] [background:radial-gradient(circle,#c9d6f5_1px,transparent_1.5px)_0_0/26px_26px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="container-x">
        <motion.h2
          id="tour-title"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mx-auto max-w-[760px] text-center text-[clamp(32px,4vw,58px)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0b1033]"
        >
          See the whole platform <span className="text-gradient">in under 3 minutes.</span>
        </motion.h2>

        {/* chapters left · video centre · chapters right; the cards slide out from behind the video */}
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-14 grid max-w-[1320px] items-center gap-5 lg:grid-cols-[minmax(0,230px)_minmax(0,1fr)_minmax(0,230px)] xl:grid-cols-[250px_minmax(0,1fr)_250px] xl:gap-7"
        >
          <ol className="grid gap-3 max-lg:hidden">
            {chapters.slice(0, 3).map((c, i) => (
              <Chapter key={c.label} c={c} i={i} side="left" active={active} started={started} time={time} seek={seek} reduce={!!reduce} />
            ))}
          </ol>

          {/* video in a browser frame */}
          <motion.div
            variants={{ hidden: reduce ? {} : { opacity: 0, y: 30, scale: 0.96 }, shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } } }}
            className="relative z-10 min-w-0"
          >
            <div aria-hidden className="absolute -inset-x-6 -bottom-8 top-10 -z-10 rounded-[44px] bg-[linear-gradient(120deg,#2f5bff40,#16a2ec33,#5b45f540)] blur-[50px]" />
            <div className="overflow-hidden rounded-[24px] border border-white bg-white p-1.5 shadow-[0_50px_100px_-45px_rgba(26,31,113,.6)] md:p-2">
              <div className="flex items-center gap-2 px-3 pb-2 pt-1 md:px-4 md:pb-2.5 md:pt-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="mx-auto hidden truncate rounded-full bg-[#f3f5fa] px-4 py-1 text-[12px] text-[#6b7590] sm:block">dealer.appalachiangrowthsolutions.com</span>
                <span className="ml-auto rounded-full bg-[#eef3ff] px-2.5 py-0.5 text-[11px] font-bold text-[#2f5bff] sm:ml-0">4K</span>
              </div>
              <div className="relative overflow-hidden rounded-[16px] bg-[#0b1033]">
                <video
                  ref={video}
                  src={TOUR.src}
                  poster={TOUR.poster}
                  preload="metadata"
                  playsInline
                  controls={started}
                  onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 176)}
                  onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                  onPlay={() => setStarted(true)}
                  className="aspect-video w-full"
                />
                {!started && (
                  <button
                    type="button"
                    onClick={() => seek(0)}
                    aria-label="Play the AGS Automotive tour"
                    className="group absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_50%,rgba(11,16,51,.05),rgba(11,16,51,.35))]"
                  >
                    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white shadow-[0_20px_50px_-10px_rgba(47,91,255,.9)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#2f5bff]/35 [animation-duration:2.2s]" />
                      <Play className="relative h-6 w-6 translate-x-[2px] fill-current sm:h-8 sm:w-8" />
                    </span>
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0b1033] shadow-[0_10px_24px_-12px_rgba(7,11,31,.6)] sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-1.5 sm:text-[12.5px]">
                      {TOUR.length} · sound on
                    </span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          <ol className="grid gap-3 max-lg:hidden">
            {chapters.slice(3).map((c, i) => (
              <Chapter key={c.label} c={c} i={i + 3} side="right" active={active} started={started} time={time} seek={seek} reduce={!!reduce} />
            ))}
          </ol>

          {/* phones and small tablets: all chapters under the video */}
          <ol className="grid gap-2 sm:grid-cols-2 lg:hidden">
            {chapters.map((c, i) => (
              <Chapter key={c.label} c={c} i={i} side="below" active={active} started={started} time={time} seek={seek} reduce={!!reduce} />
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

type ChapterItem = { t: number; label: string; end: number };

/** One chapter card. On wide screens it slides out sideways from behind the video when the section comes into view. */
function Chapter({ c, i, side, active, started, time, seek, reduce }: { c: ChapterItem; i: number; side: "left" | "right" | "below"; active: number; started: boolean; time: number; seek: (t: number) => void; reduce: boolean }) {
  const on = i === active && started;
  const pct = on ? ((time - c.t) / (c.end - c.t)) * 100 : time >= c.end && started ? 100 : 0;
  const fromX = side === "left" ? 160 : side === "right" ? -160 : 0;
  const order = side === "below" ? i : i % 3;
  return (
    <motion.li
      variants={{
        hidden: reduce ? {} : { opacity: 0, x: fromX, y: side === "below" ? 16 : 0, scale: side === "below" ? 1 : 0.85 },
        shown: { opacity: 1, x: 0, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 18, delay: 0.45 + order * 0.12 } },
      }}
    >
      <button
        type="button"
        onClick={() => seek(c.t)}
        className={`group relative w-full overflow-hidden rounded-[16px] border px-4 py-3.5 text-left transition-[background,border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 ${
          on
            ? "border-[#cfdcff] bg-white shadow-[0_18px_40px_-22px_rgba(47,91,255,.7)]"
            : "border-[#e6ebf3] bg-white/80 shadow-[0_14px_32px_-26px_rgba(26,31,113,.5)] hover:border-[#cfdcff] hover:bg-white"
        }`}
      >
        <span className="flex items-center gap-3">
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-[10px] font-mono text-[11.5px] font-semibold transition-colors ${
              on ? "bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white" : "bg-[#eef3ff] text-[#2f5bff]"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-semibold leading-snug text-[#0b1033]">{c.label}</span>
            <span className={`mt-0.5 block font-mono text-[11.5px] ${on ? "text-[#2f5bff]" : "text-[#8a93ab]"}`}>{fmt(c.t)}</span>
          </span>
        </span>
        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#eef2fb]">
          <span className="block h-full bg-[linear-gradient(90deg,#2f5bff,#16a2ec)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </span>
      </button>
    </motion.li>
  );
}
