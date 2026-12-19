"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { onStableResize, stableViewport } from "@/lib/stableViewport";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, Essentials } from "./Essentials";
import { useIsMobile } from "@/lib/useIsMobile";

/* where each card lands around the AGS core, in px from the center of the stage */
const SPOTS = [
  { x: -380, y: -150 },
  { x: 0, y: -248 },
  { x: 380, y: -150 },
  { x: -380, y: 150 },
  { x: 0, y: 250 },
  { x: 380, y: 150 },
];
const STAGE = { w: 1060, h: 690 };
/* phones: two columns of cards, two rows above the core and one below */
const SPOTS_M = [
  { x: -150, y: -430 },
  { x: 150, y: -430 },
  { x: -150, y: -222 },
  { x: 150, y: -222 },
  { x: -150, y: 262 },
  { x: 150, y: 262 },
];
const STAGE_M = { w: 600, h: 1080 };
const ORBIT = ["Websites", "Inventory", "CRM", "Intelligence", "CarGurus", "Facebook", "Deals"];

function Card({ c, p, i, spot }: { c: (typeof CATEGORIES)[number]; p: MotionValue<number>; i: number; spot: { x: number; y: number } }) {
  const a = 0.14 + i * 0.07;
  const b = a + 0.22;
  const x = useTransform(p, [a, b], [0, spot.x]);
  const y = useTransform(p, [a, b], [0, spot.y]);
  const scale = useTransform(p, [a, b - 0.06, b], [0.15, 1.06, 1]);
  const opacity = useTransform(p, [a, a + 0.06], [0, 1]);
  const { Icon } = c;
  return (
    <motion.div style={{ x, y, scale, opacity }} className="absolute left-1/2 top-1/2 h-0 w-0">
      <a
        href={c.href}
        className="group absolute left-0 top-0 block w-[250px] will-change-transform -translate-x-1/2 -translate-y-1/2 rounded-[18px] border border-white bg-white/95 p-4 shadow-[0_22px_48px_-26px_rgba(26,31,113,.55)] backdrop-blur transition-[box-shadow,border-color] duration-300 hover:border-[#cfdcff] hover:shadow-[0_28px_56px_-24px_rgba(47,91,255,.6)]"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-[linear-gradient(135deg,#eef3ff,#dfe8ff)] text-[#2f5bff] transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] group-hover:text-white">
            <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
          </span>
          <p className="text-[14.5px] font-bold leading-tight tracking-[-0.01em] text-[#0b1033]">{c.title}</p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1">
          {c.features.map((f) => (
            <li key={f} className="flex items-center gap-1 rounded-full bg-[#f3f6ff] px-2 py-[3px] text-[11px] font-semibold text-[#3b4466]">
              <Check className="h-2.5 w-2.5 text-[#2f5bff]" strokeWidth={3.5} />
              {f}
            </li>
          ))}
        </ul>
      </a>
    </motion.div>
  );
}

/** The AGS core sits in the middle; every part of the platform pops out of it as you scroll. */
export function Sprawl() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // phones: a light spring evens out jumpy touch-scroll steps so the cards glide
  const smooth = useSpring(raw, { stiffness: 190, damping: 30, mass: 0.3 });
  const mobileP = useIsMobile(768);
  const p = mobileP ? smooth : raw;
  const coreScale = useTransform(p, [0, 0.12, 0.6], [0.7, 1, 0.92]);
  const ring = useTransform(p, [0.1, 0.6], [0, 1]);
  const orbit = useTransform(p, [0, 0.05, 0.14, 0.24], [0.4, 1, 1, 0]); // visible around the core, gone once the cards open

  // fit the whole stage inside the visible screen, whatever its width and height
  const box = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  const mobile = useIsMobile(768);
  const ST = mobile ? STAGE_M : STAGE;
  const spots = mobile ? SPOTS_M : SPOTS;
  useEffect(() => {
    const calc = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
      const avail = stableViewport().h - header - 48; // breathing room above and below
      const w = box.current?.clientWidth ?? window.innerWidth;
      setFit(Math.max(0.3, Math.min(1.25, avail / ST.h, w / ST.w)));
    };
    calc();
    return onStableResize(calc);
  }, [ST.h, ST.w]);

  // reduced motion gets the plain card grid instead
  if (reduce) return <Essentials />;

  return (
    <>
      <section ref={ref} aria-label="Everything your dealership needs" className="relative h-[240vh] bg-white">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-[var(--header-h)]">
          <div aria-hidden className="absolute inset-0 [background:radial-gradient(ellipse_at_50%_58%,#eef3ff_0%,#ffffff_62%)]" />
          <div className="container-x relative w-full">
            <h2 className="sr-only">Everything your dealership needs</h2>
            <div ref={box} className="relative mx-auto w-full" style={{ height: ST.h * fit }}>
            <div className="absolute left-1/2 top-0 origin-top" style={{ width: ST.w, height: ST.h, transform: `translateX(-50%) scale(${fit})` }}>
              {/* faint lines from the core to each card */}
              <motion.svg aria-hidden style={{ opacity: ring }} viewBox={`${-ST.w / 2} ${-ST.h / 2} ${ST.w} ${ST.h}`} className="absolute inset-0 h-full w-full">
                {spots.map((s, i) => (
                  <line key={i} x1="0" y1="0" x2={s.x} y2={s.y} stroke="#2f5bff" strokeOpacity=".18" strokeWidth="1.5" strokeDasharray="4 6" />
                ))}
                
              </motion.svg>

              {/* modules orbiting the core */}
              <motion.div style={{ opacity: orbit }} className="absolute left-1/2 top-1/2 z-10 h-0 w-0">
                <div className="absolute -left-[150px] -top-[150px] h-[300px] w-[300px] rounded-full border border-dashed border-[#2f5bff]/25" />
                <div className="absolute left-0 top-0 animate-[spin_40s_linear_infinite]">
                  {ORBIT.map((a, i) => {
                    const ang = (i / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
                    return (
                      <span key={a} className="absolute left-0 top-0" style={{ transform: `translate(${Math.cos(ang) * 150}px, ${Math.sin(ang) * 150}px)` }}>
                        <span className="block -translate-x-1/2 -translate-y-1/2">
                          <span className="block w-max animate-[spin_40s_linear_infinite_reverse] rounded-full border border-white bg-white px-2.5 py-1 text-[12px] font-semibold text-[#2f5bff] shadow-[0_10px_24px_-14px_rgba(47,91,255,.7)]">
                            {a}
                          </span>
                        </span>
                      </span>
                    );
                  })}
                </div>
              </motion.div>

              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
                <motion.div style={{ scale: coreScale }}>
                  <div className="relative grid h-[170px] w-[170px] place-items-center rounded-[40px] border border-white bg-[linear-gradient(160deg,#ffffff,#eef3ff)] shadow-[0_40px_80px_-30px_rgba(47,91,255,.9),0_0_0_6px_rgba(47,91,255,.12)]">
                    <span aria-hidden className="absolute inset-0 animate-ping rounded-[40px] bg-[#2f5bff]/15 [animation-duration:3s]" />
                    <div className="relative text-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/brand/ags-automotive-logo.webp" alt="AGS Automotive" width={900} height={409} className="mx-auto w-[138px]" />
                      <p className="mt-2 text-[11.5px] font-semibold text-[#2f5bff]">One login · live data</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {CATEGORIES.map((c, i) => (
                <Card key={c.title} c={c} p={p} i={i} spot={spots[i]} />
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
