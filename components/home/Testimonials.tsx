"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/content";

/** Auto-advancing quote slider. TODO: real client quotes in lib/content.ts */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  const q = testimonials[i];
  return (
    <section aria-label="Client testimonials" className="bg-white py-28 md:py-36" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <svg viewBox="0 0 48 36" className="mx-auto h-10 w-12" aria-hidden>
            <defs>
              <linearGradient id="q-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FF6A3D" />
                <stop offset="1" stopColor="#A960EE" />
              </linearGradient>
            </defs>
            <path d="M0 36V20C0 8 6 1 18 0l2 5c-7 2-10 6-10 12h9v19Zm28 0V20C28 8 34 1 46 0l2 5c-7 2-10 6-10 12h9v19Z" fill="url(#q-g)" />
          </svg>
          <div className="relative mt-8 min-h-[220px] md:min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }}>
                <blockquote className="text-[clamp(24px,3vw,38px)] font-medium leading-[1.25] tracking-[-0.025em] text-ink">“{q.quote}”</blockquote>
                <figcaption className="mt-8 text-ink-soft">
                  <span className="font-semibold text-ink">{q.name}</span> · {q.role}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Testimonial ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
