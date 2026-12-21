"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Car } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/* honeycomb geometry (pointy-top hexagons) */
const W = 172; // hex width
const H = Math.round(W * 1.1547); // hex height
const BORDER = 5; // white frame around each photo
const STAGE = { w: 620, h: 600 };
const SPLIT = 1.16; // how far the tiles move apart when they split

const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

/** tile centres, relative to the middle of the hive */
const TILES = [
  { x: 0, y: 0 },
  { x: -W / 2, y: -0.75 * H },
  { x: W / 2, y: -0.75 * H },
  { x: W, y: 0 },
  { x: W / 2, y: 0.75 * H },
  { x: -W / 2, y: 0.75 * H },
  { x: -W, y: 0 },
];
/* bounding box of the joined hive, used to slice one photo across all tiles */
const BOX = { w: 3 * W, h: 2.5 * H, left: -1.5 * W, top: -1.25 * H };

const u = (id: string, w = 520) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

/** Same real car photos the rest of the site uses. */
const CARS = [
  { src: "/automotive/why-showroom.webp", pos: "45% 50%", alt: "Blue BMW sedan in front of the showroom" },
  { src: u("photo-1506244856291-8910ea843e81"), pos: "50% 60%", alt: "White SUV beside a mountain road" },
  { src: u("photo-1621786805936-65e5e163c1e9"), pos: "50% 55%", alt: "White crew cab pickup truck" },
  { src: u("photo-1560267806-265372a71e48"), pos: "50% 55%", alt: "White sedan under green trees" },
  { src: u("photo-1646728502468-06d9c7b3c2c2"), pos: "50% 55%", alt: "White SUV on a forest road" },
  { src: u("photo-1600112218627-1a108bf83e1a"), pos: "50% 55%", alt: "Car on the road at sunset" },
  { src: "/automotive/hero-dealership.webp", pos: "78% 62%", alt: "Blue sedan at the AGS Automotive dealership" },
];
/** the photo that the joined hive shows as one picture before it splits */
const WHOLE = "/automotive/why-showroom.webp";

/** small tags floating on a few tiles */
const TAGS = [
  { tile: 1, text: "Just listed", tone: "blue" },
  { tile: 3, text: "3 shoppers viewing", tone: "orange" },
  { tile: 5, text: "Synced to CarGurus", tone: "green" },
] as const;

/**
 * Car photos on hexagon cards. Each time the reason changes, the cards come together into one
 * picture, then split apart into separate cars. The reason's live card floats over the hive.
 */
export function CarHive({ active, total, onPick, title, scene, reduce, live }: { active: number; total: number; onPick: (i: number) => void; title: string; scene: ReactNode; reduce: boolean; live: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  const [joined, setJoined] = useState(!reduce);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setFit(Math.min(1.08, e.contentRect.width / STAGE.w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // join → split on every reason change
  useEffect(() => {
    if (reduce || !live) return;
    setJoined(true);
    const t = setTimeout(() => setJoined(false), 1300);
    return () => clearTimeout(t);
  }, [active, reduce, live]);

  return (
    <div ref={box} className="relative w-full" style={{ height: STAGE.h * fit }}>
      <div className="absolute left-1/2 top-0 origin-top" style={{ width: STAGE.w, height: STAGE.h, transform: `translateX(-50%) scale(${fit})` }}>
        {/* soft glow + floor shadow */}
        <div aria-hidden className="absolute left-1/2 top-[46%] h-[460px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,91,255,.28),rgba(22,162,236,.12)_55%,transparent)]" />
        <div aria-hidden className="absolute bottom-[34px] left-1/2 h-10 w-[420px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(26,31,113,.28),transparent)]" />

        {/* hive */}
        <div className="absolute left-[45%] top-[45%]">
          {TILES.map((t, i) => {
            const car = CARS[(i + active * 3) % CARS.length];
            const sx = joined ? t.x : t.x * SPLIT;
            const sy = joined ? t.y : t.y * SPLIT;
            const lift = i % 2 ? -6 : 6;
            return (
              <motion.div
                key={i}
                className="absolute will-change-transform"
                style={{ width: W, height: H, left: -W / 2, top: -H / 2 }}
                initial={false}
                animate={{ x: sx, y: sy + (joined ? 0 : lift), rotate: joined ? 0 : (i % 3) - 1, scale: joined ? 1 : 0.97 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 16, mass: 0.9, delay: joined ? 0 : 0.04 * i }}
              >
                {/* white frame */}
                <div className="absolute inset-0 bg-white shadow-[0_20px_40px_-20px_rgba(26,31,113,.5)]" style={{ clipPath: HEX }} />
                {/* photo */}
                <div className="absolute overflow-hidden bg-[#dfe7fb]" style={{ inset: joined ? 0 : BORDER, clipPath: HEX, transition: "inset .5s cubic-bezier(.22,1,.36,1)" }}>
                  {/* the separate car (shown after the split) */}
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={car.src}
                      src={car.src}
                      alt=""
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: car.pos }}
                      initial={{ opacity: 0, scale: 1.12 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease }}
                    />
                  </AnimatePresence>
                  {/* one picture sliced across every tile (shown while joined) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={WHOLE}
                    alt=""
                    aria-hidden
                    draggable={false}
                    className="absolute max-w-none object-cover"
                    style={{
                      width: BOX.w,
                      height: BOX.h,
                      left: -(t.x - W / 2 - BOX.left),
                      top: -(t.y - H / 2 - BOX.top),
                      opacity: joined ? 1 : 0,
                      transition: "opacity .6s ease",
                    }}
                  />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(7,11,31,.35))]" />
                </div>
              </motion.div>
            );
          })}

          {/* tags on a few tiles */}
          {TAGS.map(({ tile, text, tone }, k) => {
            const t = TILES[tile];
            const cls = tone === "orange" ? "bg-[linear-gradient(90deg,#ff9f1a,#ff6a3d)] text-white" : tone === "green" ? "bg-white text-[#16a34a]" : "bg-white text-[#2f5bff]";
            return (
              <motion.span
                key={text}
                className={`absolute z-10 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-bold shadow-[0_12px_26px_-12px_rgba(7,11,31,.6)] ${cls}`}
                style={{ left: t.x * SPLIT, top: t.y * SPLIT + H / 2 - 30 }}
                initial={false}
                animate={{ opacity: joined ? 0 : 1, y: joined ? 10 : 0 }}
                transition={{ duration: 0.45, delay: joined ? 0 : 0.5 + k * 0.12, ease }}
              >
                {tone === "green" ? <span className="h-2 w-2 rounded-full bg-[#22c55e]" /> : <Car className="h-3.5 w-3.5" />}
                {text}
              </motion.span>
            );
          })}
        </div>

        {/* step counter + dots */}
        <div className="absolute left-2 top-2 flex items-center gap-2 rounded-full border border-[#dfe6f5] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0b1033] shadow-[0_10px_24px_-14px_rgba(26,31,113,.5)]">
          <span className="tabular-nums">0{active + 1}</span>
          <span className="text-[#8a93ab]">/ 0{total}</span>
        </div>
        <div className="absolute right-2 top-4 flex gap-1.5">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show reason ${i + 1}`}
              onClick={() => onPick(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-7 bg-[#2f5bff]" : "w-2 bg-[#c9d4ef] hover:bg-[#9fb3e6]"}`}
            />
          ))}
        </div>

        {/* the reason's live card */}
        <div className="pointer-events-none absolute -bottom-4 -right-6 h-[440px] w-[480px] origin-bottom-right" style={{ transform: `scale(${fit < 0.8 ? 1.02 : 0.78})` }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0 flex items-end justify-end [&>*]:!h-auto [&>*]:!w-auto"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: reduce ? 0 : 0.9, ease } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
            >
              {scene}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="absolute bottom-0 left-2 rounded-full bg-[#0b1033] px-3.5 py-1.5 text-[12.5px] font-semibold text-white shadow-[0_12px_26px_-14px_rgba(7,11,31,.8)]">{title}</p>
      </div>
    </div>
  );
}
