"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { products, type ProductKey } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowStar } from "@/components/ui/Icons";
import { AutomotiveMock, RugsMock, SportsMock, TabibistanMock } from "./ProductMockups";

/**
 * AGS colour system for the product cards: a dark "ink" base shared by every card,
 * with each product owning one pair of colours from the hero ribbon palette.
 * a = primary accent, b = secondary accent (used for the tab gradient, glow and star).
 */
const theme: Record<ProductKey, { a: string; b: string; base: string; mock: React.ReactNode }> = {
  // each card owns one hue from the homepage palette; the tab and the card body share it
  automotive: { a: "#2F5BFF", b: "#5C8DFF", base: "linear-gradient(125deg,#0C1D7A 0%,#1A3BD6 55%,#3D6BFF 100%)", mock: <AutomotiveMock /> }, // royal blue
  tabibistan: { a: "#0E9BE8", b: "#4CCBFB", base: "linear-gradient(125deg,#053E6E 0%,#0A73B8 55%,#16A2EC 100%)", mock: <TabibistanMock /> }, // cyan / sky
  sports: { a: "#5B45F5", b: "#9C8BFF", base: "linear-gradient(125deg,#1E1470 0%,#3A28C4 55%,#6450FF 100%)", mock: <SportsMock /> }, // indigo
  rugs: { a: "#8A4DEB", b: "#C59BFF", base: "linear-gradient(125deg,#32136E 0%,#5B26B8 55%,#9056F0 100%)", mock: <RugsMock /> }, // violet
};

/**
 * Salesforce-style stacking cards.
 * Every card sits in a sticky wrapper; as the next one slides over it, the card
 * underneath scales down a little and dims (driven by the section's scroll progress).
 */
export function ProductStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = products.length;

  return (
    <section id="products" aria-labelledby="products-title" className="relative bg-white pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our products"
            title={
              <span id="products-title">
                One company.
                <br />
                <span className="text-ink-soft">Four growth engines.</span>
              </span>
            }
          />
          <p className="max-w-sm text-lg leading-relaxed text-ink-soft">
            We don&apos;t just build for clients — we build and run our own brands. Every service we sell is battle-tested on these.
          </p>
        </div>
      </div>

      <div ref={ref} className="container-x relative mt-14 pb-[6vh]">
        {products.map((p, i) => (
          <StackCard key={p.key} i={i} n={n} progress={scrollYProgress} product={p} />
        ))}
      </div>
    </section>
  );
}

function StackCard({ i, n, progress, product }: { i: number; n: number; progress: MotionValue<number>; product: (typeof products)[number] }) {
  const reduce = useReducedMotion();
  const t = theme[product.key];
  const start = i / n;
  const targetScale = 1 - (n - 1 - i) * 0.045;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / n)], [0, i === n - 1 ? 0 : 0.35]);

  return (
    <div id={product.key === "sports" ? "indoor-sports" : product.key} className="sticky flex h-[calc(100svh-var(--header-h))] items-start justify-center" style={{ top: "var(--header-h)" }}>
      <motion.article
        style={{ scale, top: `calc(3vh + ${i * 22}px)` }}
        className="relative w-full origin-top will-change-transform"
        aria-label={product.name}
      >
        {/* Eyebrow tab (sits above the card like a folder tab) */}
        <div
          className="relative mx-3 flex items-center justify-between overflow-hidden rounded-t-[22px] px-6 py-3 text-white md:mx-6 md:px-8"
          style={{ background: `linear-gradient(100deg, ${t.a}, ${t.b})` }}
        >
          <span aria-hidden className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(-35deg,rgba(255,255,255,.35)_0_1px,transparent_1px_6px)]" />
          <span className="relative truncate text-sm font-semibold tracking-[-0.01em] md:text-[17px]">{product.eyebrow}</span>
          <span className="relative hidden items-center gap-2 rounded-full bg-black/20 px-3 py-1 text-sm font-semibold backdrop-blur sm:flex">
            <span className="h-2 w-2 rounded-full bg-white" />
            {product.name}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-[28px] text-white shadow-[0_-20px_60px_-20px_rgba(10,10,40,.45)] md:rounded-[34px]" style={{ background: t.base }}>
          {/* AGS signature: soft two-colour aurora + the hero ribbon's fine diagonal lines */}
          <div aria-hidden className="absolute -right-24 -top-32 h-[520px] w-[620px] rounded-full opacity-55 blur-[90px]" style={{ background: `radial-gradient(closest-side, ${t.a}, transparent)` }} />
          <div aria-hidden className="absolute -bottom-40 right-1/4 h-[420px] w-[520px] rounded-full opacity-40 blur-[100px]" style={{ background: `radial-gradient(closest-side, ${t.b}, transparent)` }} />
          <div aria-hidden className="absolute inset-0 opacity-[.07] [background-image:repeating-linear-gradient(-35deg,#fff_0_1px,transparent_1px_7px)] [mask-image:linear-gradient(100deg,transparent_35%,#000_75%)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${t.b}, transparent)` }} />

          <div className="relative grid min-h-[min(600px,calc(100svh-var(--header-h)-120px))] gap-8 p-7 md:grid-cols-[1.05fr_1fr] md:p-12 lg:p-14">
            <div className="flex flex-col">
              <span className="eyebrow" style={{ color: t.b }}>
                0{i + 1} / 0{n}
              </span>
              <h3 className="display mt-4 text-[clamp(30px,3.8vw,56px)]">{product.headline}</h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">{product.body}</p>
              <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                {product.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-sm text-white/90 backdrop-blur">
                    <Check className="h-3.5 w-3.5" style={{ color: t.b }} />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link href={product.href} className="group mt-auto inline-flex items-center gap-2 pt-8 font-medium text-white">
                <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">Explore {product.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative hidden items-center justify-center sm:flex">
              <GlowStar hue={t.b} hue2={t.a} className="absolute -right-6 -top-10 h-40 w-40 md:h-56 md:w-56" />
              <div className="relative w-full max-w-[460px] [transform:perspective(1400px)_rotateY(-8deg)_rotateX(3deg)]">{t.mock}</div>
            </div>
          </div>

          <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#05061a]" />
        </div>
      </motion.article>
    </div>
  );
}
