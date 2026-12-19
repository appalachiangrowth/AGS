"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductIcon } from "@/components/layout/ProductIcon";
import { clients } from "@/lib/content";
import { PROCESS } from "@/lib/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

const WALL = [
  ...clients.map((c) => ({ key: c.key, name: c.name, note: c.industry, href: c.href })),
  { key: "tabibistan", name: "Tabibistan", note: "Our product · Healthcare", href: "#tabibistan" },
  { key: "automotive", name: "AGS Automotive", note: "Our product · 25+ dealers", href: "/automotive" },
];

/** Clients wall, how-we-work process and the closing call to action. */
export function PortfolioOutro() {
  const reduce = useReducedMotion();
  return (
    <>
      {/* clients */}
      <section aria-labelledby="clients-title" className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2f5bff]">Our clients</p>
              <h2 id="clients-title" className="mt-3 text-[clamp(30px,3.2vw,46px)] font-bold leading-[1.08] tracking-[-0.035em] text-[#0b1033]">
                Businesses that grow with AGS.
              </h2>
            </div>
            <p className="max-w-[420px] text-[16px] leading-relaxed text-[#4a5470]">
              From single-location dealers to venues and online stores — plus the two platforms we run ourselves.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {WALL.map((w, i) => (
              <motion.div
                key={w.key}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease, delay: i * 0.06 }}
                className="min-w-0"
              >
                <Link
                  href={w.href}
                  className="group flex h-full items-center gap-4 rounded-[22px] max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:p-4 border border-[#e6ebf5] bg-[linear-gradient(180deg,#ffffff,#f8faff)] p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#c9d8ff] hover:shadow-[0_20px_40px_-24px_rgba(47,91,255,.55)]"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <ProductIcon k={w.key} size="lg" />
                  </span>
                  <span className="min-w-0 max-w-full">
                    <span className="block truncate text-[17px] max-sm:text-[15px] font-bold tracking-[-0.015em] text-[#0b1033]">{w.name}</span>
                    <span className="block text-[13px] text-[#6b7490]">{w.note}</span>
                  </span>
                  <ArrowRight className="ml-auto hidden h-4 w-4 shrink-0 text-[#2f5bff] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 sm:block" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section aria-labelledby="process-title" className="relative overflow-hidden bg-[#0b1033] py-20 text-white md:py-24">
        <div aria-hidden className="absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-[#2f5bff]/35 blur-[110px]" />
        <div aria-hidden className="absolute -bottom-32 right-0 h-[360px] w-[360px] rounded-full bg-[#16a2ec]/25 blur-[110px]" />
        <div className="container-x relative">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#86b3ff]">How we work</p>
          <h2 id="process-title" className="mt-3 max-w-[640px] text-[clamp(30px,3.2vw,46px)] font-bold leading-[1.08] tracking-[-0.035em]">
            One team, from first idea to steady growth.
          </h2>

          <div className="relative mt-14">
            {/* connecting line that draws in */}
            <motion.div
              aria-hidden
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease }}
              className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-[linear-gradient(90deg,#2f5bff,#16a2ec,#86d4fc)] lg:block"
            />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p, i) => (
                <motion.li
                  key={p.step}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.15 }}
                  className="relative"
                >
                  <span className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[linear-gradient(135deg,#2f5bff,#16a2ec)] font-mono text-[13px] font-semibold shadow-[0_0_0_6px_#0b1033,0_10px_24px_-8px_rgba(47,91,255,.9)]">
                    {p.step}
                  </span>
                  <h3 className="mt-5 text-[20px] font-bold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{p.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* call to action */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease }}
            className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#2f5bff_0%,#4f46e5_55%,#16a2ec_120%)] px-8 py-14 text-center text-white shadow-[0_40px_80px_-40px_rgba(47,91,255,.9)] md:px-16 md:py-20"
          >
            <div aria-hidden className="pf-orb absolute -left-16 -top-20 -z-10 h-72 w-72 rounded-full bg-white/20 blur-[60px]" />
            <div aria-hidden className="pf-orb absolute -bottom-24 -right-10 -z-10 h-80 w-80 rounded-full bg-[#86d4fc]/40 blur-[70px] [animation-delay:-3s]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/70">Your project could be next</p>
            <h2 className="mx-auto mt-4 max-w-[760px] text-[clamp(32px,4vw,58px)] font-bold leading-[1.04] tracking-[-0.04em]">
              Let&apos;s build something that grows.
            </h2>
            <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-white/80">
              Tell us where you want to be in a year. We&apos;ll show you the website, campaigns and automation that get you there.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="#contact" className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-[#1f3fbf] shadow-lg transition-transform hover:-translate-y-0.5">
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/automotive" className="inline-flex h-12 items-center rounded-full border border-white/35 bg-white/10 px-6 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                Explore AGS Automotive
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
