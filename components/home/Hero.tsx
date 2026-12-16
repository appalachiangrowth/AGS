"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { HeroWave } from "./HeroWave";
import { LogoMarquee } from "./LogoMarquee";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const up = (d: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  });

  return (
    <section className="relative isolate flex min-h-[600px] flex-col overflow-hidden pt-[var(--header-h)] [height:100svh] max-h-[1100px]">
      {/* Samsung-style soft studio backdrop: pale lavender, gentle colour pools and a fine grain */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[#f2f3fb]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 60% at 62% 55%, rgba(99,102,255,.14), transparent 70%), radial-gradient(45% 45% at 45% 0%, rgba(56,189,248,.12), transparent 70%), radial-gradient(50% 60% at 5% 100%, rgba(255,255,255,.95), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[.35] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .55  0 0 0 0 .52  0 0 0 0 .65  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Blue fan sweeping from the top-right corner, covering the whole right side */}
      <HeroWave className="absolute inset-y-0 right-0 -z-10 w-[130%] max-md:opacity-40 sm:w-full lg:w-[78%]" />

      <div className="container-x relative flex flex-1 flex-col justify-center py-10">
        <motion.h1 {...up(0)} className="text-[clamp(36px,3.7vw,62px)] font-bold leading-[1.08] tracking-[-0.035em] text-ink">
          Built to grow
          <br />
          your business
        </motion.h1>

        <motion.p {...up(0.1)} className="mt-6 text-[clamp(17px,1.35vw,22px)] font-light leading-[1.5] text-ink/85">
          Websites, SEO and software.
          <br />
          One team. Real results.
        </motion.p>

        <motion.div {...up(0.2)} className="mt-9 flex items-center gap-6">
          <Link
            href="#contact"
            className="inline-flex h-12 items-center rounded-full border border-ink px-7 text-[15px] font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            Get started
          </Link>
          <Link href="#contact" className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink/70 transition-colors hover:text-ink">
            Book a call
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </Link>
        </motion.div>
      </div>

      <LogoMarquee />
    </section>
  );
}
