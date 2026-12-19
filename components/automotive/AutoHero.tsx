"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Plays the tour from a given second: the TourVideo section listens for this event. */
export function playTour(t = 0) {
  window.dispatchEvent(new CustomEvent("ags-tour", { detail: t }));
  document.getElementById("tour")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function AutoHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay: d },
  });

  return (
    <section ref={ref} aria-labelledby="auto-hero-title" className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-[#eef4ff] pb-16 pt-[calc(var(--header-h)+40px)] md:min-h-[min(100svh,880px)] md:pb-20">
      {/* dealership photo */}
      <motion.div style={reduce ? undefined : { y: imgY }} className="absolute inset-0 -z-20">
        <motion.div
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0"
        >
          <Image
            src="/automotive/hero-dealership.webp"
            alt="Blue sedan in front of an AGS Automotive dealership"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_50%] md:object-[60%_50%] lg:object-right"
          />
        </motion.div>
      </motion.div>

      {/* light sweep across the photo */}
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -z-10 w-[28%] skew-x-[-18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)]"
          initial={{ left: "30%" }}
          animate={{ left: ["30%", "115%"] }}
          transition={{ duration: 2.6, delay: 1.4, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }}
        />
      )}

      {/* keep the copy readable on every width */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(246,249,255,.97)_0%,rgba(246,249,255,.88)_30%,rgba(246,249,255,.3)_50%,transparent_62%)] max-lg:bg-[linear-gradient(180deg,rgba(246,249,255,.97)_0%,rgba(246,249,255,.92)_48%,rgba(246,249,255,.2)_72%,transparent_85%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-[linear-gradient(180deg,transparent,#ffffff)]" />

      <motion.div style={reduce ? undefined : { y: textY, opacity: fade }} className="container-x w-full">
        <div className="max-w-[640px] max-lg:pb-[38vw] lg:max-w-[820px]">
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2f5bff] shadow-[0_6px_18px_-10px_rgba(47,91,255,.6)] backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f5bff]/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2f5bff]" />
            </span>
            AGS Automotive
          </motion.span>

          <h1 id="auto-hero-title" className="mt-6 text-[clamp(42px,4.4vw,80px)] font-bold leading-[0.98] tracking-[-0.045em] text-[#0b1033]">
            <motion.span {...rise(0.08)} className="block lg:whitespace-nowrap">
              Run your whole dealership
            </motion.span>
            <motion.span {...rise(0.18)} className="block bg-[linear-gradient(100deg,#1f5bff_0%,#2f6bff_45%,#3a8bff_100%)] bg-clip-text pb-[0.08em] text-transparent">
              from one screen.
            </motion.span>
          </h1>

          <motion.p {...rise(0.28)} className="mt-6 max-w-[520px] text-[clamp(16px,1.4vw,20px)] font-medium leading-[1.5] text-[#2a3150]">
            Website, inventory, CRM, visitor intelligence, CarGurus and Facebook, all running from your live inventory.
          </motion.p>

          <motion.div {...rise(0.38)} className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href={site.demoSignup}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-[linear-gradient(100deg,#1f5bff,#2f8bff)] px-8 text-[16px] font-semibold text-white shadow-[0_18px_36px_-14px_rgba(31,91,255,.9)] transition-transform hover:-translate-y-0.5"
            >
              Create your demo account <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => playTour(0)}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-white pl-2 pr-7 text-[16px] font-semibold text-[#0b1033] shadow-[0_16px_34px_-18px_rgba(26,31,113,.55)] transition-transform hover:-translate-y-0.5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0b1033] text-white transition-transform group-hover:scale-110">
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              </span>
              Watch the 3-min tour
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
