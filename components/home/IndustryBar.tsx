"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Car, CirclePlay, Dumbbell, HeartPulse, Landmark, MonitorSmartphone, ShoppingCart, Sofa, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Compact "industries we build for" bar.
 * The tiles flow continuously from right to left inside a frosted-glass track (seamless loop),
 * the edges fade out, and whichever tile passes the centre lights up in blue glass with a
 * small icon lift — like a spotlight moving along a conveyor. Hovering pauses the flow and
 * lights the tile under the pointer instead. Reduced-motion users get a static row.
 */

const ITEMS: { label: string; Icon: LucideIcon }[] = [
  { label: "Automotive", Icon: Car },
  { label: "Retail & eCommerce", Icon: ShoppingCart },
  { label: "Entertainment", Icon: CirclePlay },
  { label: "Fintech", Icon: Landmark },
  { label: "Consumer Electronics", Icon: MonitorSmartphone },
  { label: "Healthcare", Icon: HeartPulse },
  { label: "Sports & Recreation", Icon: Dumbbell },
  { label: "Home & Décor", Icon: Sofa },
];

const LOOP_SECONDS = 30; // time for one full set of tiles to pass

export function IndustryBar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inView = useInView(trackRef, { amount: 0.3 });
  const reduce = !!useReducedMotion();
  const [lit, setLit] = useState(0); // index (in the rendered list) of the tile at the centre
  const [hovered, setHovered] = useState<number | null>(null);

  // two copies of the list make the loop seamless
  const tiles = reduce ? ITEMS : [...ITEMS, ...ITEMS];

  // spotlight: every frame, find the tile closest to the centre of the track
  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0;
    const tick = () => {
      const track = trackRef.current;
      const list = listRef.current;
      if (track && list) {
        const r = track.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        let best = 0;
        let bestD = Infinity;
        for (let i = 0; i < list.children.length; i++) {
          const b = (list.children[i] as HTMLElement).getBoundingClientRect();
          const d = Math.abs(b.left + b.width / 2 - cx);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        }
        setLit((prev) => (prev === best ? prev : best));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, inView]);

  const activeIndex = hovered ?? (reduce ? -1 : lit);

  return (
    <section aria-label="Industries we build for" className="relative bg-white pb-20 pt-4 md:pb-24">
      <style>{`
        @keyframes ib-flow { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ib-flow { animation: ib-flow ${LOOP_SECONDS}s linear infinite; }
        .ib-track:hover .ib-flow { animation-play-state: paused; }
        @keyframes ib-sweep { 0% { transform: translateX(-120%); } 60%, 100% { transform: translateX(420%); } }
        .ib-sweep { animation: ib-sweep 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ib-flow, .ib-sweep { animation: none; } }
      `}</style>

      <div className="container-x">
        <p className="mb-4 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-[#6b7490]">Industries we build for</p>

        <motion.div
          ref={trackRef}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="ib-track relative mx-auto max-w-[1120px] overflow-hidden rounded-[24px] border border-white bg-[linear-gradient(180deg,rgba(241,245,255,.9),rgba(226,234,255,.75))] py-2 shadow-[0_18px_40px_-22px_rgba(47,91,255,.45),inset_0_1px_0_rgba(255,255,255,.9)] backdrop-blur"
        >
          {/* light sweep across the glass */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[24px]">
            <div className="ib-sweep absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent)]" />
          </div>

          {/* edge fades so tiles flow in and out softly */}
          <div className={reduce ? "" : "[mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]"}>
            <ul ref={listRef} className={`flex gap-2 px-1 ${reduce ? "flex-wrap justify-center" : "ib-flow w-max"}`}>
              {tiles.map(({ label, Icon }, i) => {
                const on = i === activeIndex;
                return (
                  <li key={`${label}-${i}`} aria-hidden={i >= ITEMS.length ? true : undefined} className="w-[132px] shrink-0">
                    <div
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                      className={`relative flex h-[84px] w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[16px] border px-2 text-center transition-[transform,box-shadow,border-color] duration-500 ${
                        on
                          ? "-translate-y-[2px] border-[#5b8cff] shadow-[0_12px_26px_-10px_rgba(31,85,240,.75)]"
                          : "border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_4px_14px_-10px_rgba(31,79,216,.35)]"
                      }`}
                    >
                      {/* frosted base */}
                      <span className="absolute inset-0 bg-white/60" />
                      {/* blue glass that fades in when the tile is lit */}
                      <span
                        className={`absolute inset-0 bg-[linear-gradient(150deg,#3b78ff_0%,#1f55f0_55%,#1640d6_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,.35)] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}
                      />
                      <Icon
                        className={`relative h-6 w-6 transition-[color,transform] duration-500 ${on ? "-translate-y-[2px] scale-110 text-white" : "text-[#1f4fd8]"}`}
                        strokeWidth={1.8}
                      />
                      <span className={`relative text-[12.5px] font-medium leading-tight transition-colors duration-500 ${on ? "text-white" : "text-[#1d2a55]"}`}>
                        {label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
