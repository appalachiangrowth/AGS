"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TOUR } from "./data";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The guided product tour, with chapters that jump straight to each part of the video. */
export function TourVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(83);

  const seek = useCallback((t: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    v.currentTime = t;
    v.play().catch(() => {});
  }, []);

  useEffect(() => {
    const on = (e: Event) => seek(Number((e as CustomEvent).detail) || 0);
    window.addEventListener("ags-tour", on);
    return () => window.removeEventListener("ags-tour", on);
  }, [seek]);

  const chapters = TOUR.chapters.map((c, i) => ({ ...c, end: TOUR.chapters[i + 1]?.t ?? dur }));
  const active = chapters.findIndex((c) => time >= c.t && time < c.end);

  return (
    <section id="tour" aria-labelledby="tour-title" className="relative isolate scroll-mt-[var(--header-h)] overflow-hidden bg-[#070b1f] py-24 text-white md:py-32">
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#2f5bff]/25 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-40 right-0 -z-10 h-[420px] w-[520px] rounded-full bg-[#16a2ec]/15 blur-[120px]" />

      <div className="container-x">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="eyebrow text-[#7fb1ff]">Guided tour · 4K walkthrough</p>
          <h2 id="tour-title" className="mt-4 text-[clamp(32px,4vw,58px)] font-bold leading-[1.04] tracking-[-0.04em]">
            See the whole platform <span className="bg-[linear-gradient(100deg,#7fb1ff,#86d4fc)] bg-clip-text text-transparent">in under 90 seconds.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-white/65">Real screens from the dealer portal. Pick a chapter to jump straight to the part you care about.</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_320px] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[22px] border border-white/10 bg-black shadow-[0_50px_100px_-40px_rgba(47,91,255,.7)]"
          >
            <video
              ref={video}
              src={TOUR.src}
              poster={TOUR.poster}
              preload="metadata"
              playsInline
              controls={started}
              onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 83)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onPlay={() => setStarted(true)}
              className="aspect-video w-full"
            />
            {!started && (
              <button type="button" onClick={() => seek(0)} aria-label="Play the AGS Automotive tour" className="group absolute inset-0 grid place-items-end justify-items-center bg-[linear-gradient(180deg,rgba(7,11,31,0)_40%,rgba(7,11,31,.6))] pb-[9%]">
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-[#2f5bff] shadow-[0_20px_50px_-10px_rgba(47,91,255,.9)] transition-transform duration-300 group-hover:scale-110">
                  <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
                  <Play className="relative h-9 w-9 translate-x-[3px] fill-current" />
                </span>
                <span className="absolute bottom-6 left-6 rounded-full bg-black/45 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur">{TOUR.length} · sound on</span>
              </button>
            )}
          </motion.div>

          <ol className="grid content-start gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
            {chapters.map((c, i) => {
              const on = i === active && started;
              const pct = on ? ((time - c.t) / (c.end - c.t)) * 100 : time >= c.end && started ? 100 : 0;
              return (
                <li key={c.label}>
                  <button
                    type="button"
                    onClick={() => seek(c.t)}
                    className={`group relative w-full overflow-hidden rounded-[14px] border px-4 py-3 text-left transition-colors ${on ? "border-[#2f5bff] bg-[#2f5bff]/18" : "border-white/8 bg-white/[.03] hover:border-white/20 hover:bg-white/[.06]"}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[11px] ${on ? "bg-[#2f5bff] text-white" : "bg-white/10 text-white/70"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 text-[14.5px] font-semibold">{c.label}</span>
                      <span className="font-mono text-[12px] text-white/45">{fmt(c.t)}</span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/5">
                      <span className="block h-full bg-[linear-gradient(90deg,#2f5bff,#86d4fc)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
