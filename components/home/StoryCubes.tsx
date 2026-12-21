"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

/**
 * Real CSS 3D glass cubes (6 faces each, preserve-3d). The whole cluster is viewed
 * isometrically and sways slowly; every cube floats on its own rhythm.
 * Each story step has its own formation and the cubes glide between them:
 *   0 Get found   → four cubes gathered around a small core
 *   1 Get chosen  → a staggered row, the chosen one lifted
 *   2 Get scaled  → four cubes around the glowing core (diamond)
 *   3 Get results → a rising three-step stair
 * Only transforms are animated, so the browser composites them on the GPU.
 */

type P = { x: number; y: number; z: number; s: number };

const S = 124; // cube edge in px (scaled by the `size` prop)

/*
 * Collision-free choreography.
 * Every pair of objects (cubes A,B,C,D and the core K) has ONE fixed axis along which
 * it stays apart in EVERY formation, by at least half their combined edge + 6px:
 *   A–B and C–D: along z (B in front of A, D in front of C)
 *   every other pair: along x (A,B on the left · K in the middle · C,D on the right)
 * Position and scale share the same ease, so the gap along that axis changes linearly
 * between any two formations and never closes — cubes never touch or pass through each
 * other, even when jumping straight from one step to any other.
 */
const FORMATIONS: P[][] = [
  // 0 — Get found: a 2×2 block around a small core
  [
    { x: -90, y: 0, z: -90, s: 1 },
    { x: -90, y: 0, z: 90, s: 1 },
    { x: 90, y: 0, z: -90, s: 1 },
    { x: 90, y: 0, z: 90, s: 1 },
  ],
  // 1 — Get chosen: a staggered row, the chosen cube lifted
  [
    { x: -270, y: 45, z: -62, s: 0.95 },
    { x: -135, y: 45, z: 62, s: 0.95 },
    { x: 112, y: -80, z: -70, s: 1.05 },
    { x: 245, y: 45, z: 70, s: 0.95 },
  ],
  // 2 — Get scaled: diamond around the glowing core
  [
    { x: -118, y: 0, z: -118, s: 1 },
    { x: -118, y: 0, z: 118, s: 1 },
    { x: 118, y: 0, z: -118, s: 1 },
    { x: 118, y: 0, z: 118, s: 1 },
  ],
  // 3 — Get results: a rising three-step stair (pair · core · pair)
  [
    { x: -170, y: 90, z: -74, s: 0.85 },
    { x: -170, y: 90, z: 74, s: 0.85 },
    { x: 130, y: -30, z: -76, s: 0.95 },
    { x: 130, y: -30, z: 76, s: 0.95 },
  ],
];

/** The core always sits between the left pair and the right pair (along x). */
const CORE: P[] = [
  { x: 0, y: 0, z: 0, s: 0.3 },
  { x: -5, y: 10, z: -60, s: 0.6 },
  { x: 0, y: 0, z: 0, s: 0.7 },
  { x: -20, y: 30, z: 0, s: 0.8 },
];

/** One shared, gentle ease for everything → every cube and the core move together. */
// quick, snappy glide (fast start, soft landing) so the cubes keep up with the scroll
const MOVE = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

export function StoryCubes({ step, size = 1, className = "" }: { step: number; size?: number; className?: string }) {
  const reduce = useReducedMotion();
  const f = FORMATIONS[Math.max(0, Math.min(FORMATIONS.length - 1, step))];
  const idx = Math.max(0, Math.min(FORMATIONS.length - 1, step));
  const c = CORE[idx];

  return (
    <div aria-hidden className={`relative grid place-items-center [perspective:1600px] ${className}`}>
      {/* soft blue glow on the floor */}
      <div className="absolute left-1/2 top-[62%] h-[45%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,91,255,.35),transparent)] blur-2xl" />

      <div style={{ transform: `scale(${size})` }} className="[transform-style:preserve-3d]">
        <div className={`[transform-style:preserve-3d] ${reduce ? "" : "sc-sway"}`} style={{ transform: "rotateX(-30deg) rotateY(45deg)" }}>
          {/* glowing core */}
          <motion.div
            className="absolute [transform-style:preserve-3d]"
            style={{ left: -S / 2, top: -S / 2 }}
            initial={false}
            animate={{ x: c.x, y: c.y, z: c.z, scale: c.s }}
            transition={reduce ? { duration: 0 } : MOVE}
          >
            <Cube edge={S} tone="core" />
          </motion.div>

          {f.map((p, i) => (
            <motion.div
              key={i}
              className="absolute [transform-style:preserve-3d]"
              style={{ left: -S / 2, top: -S / 2 }}
              initial={false}
              animate={{ x: p.x, y: p.y, z: p.z, scale: p.s }}
              transition={reduce ? { duration: 0 } : MOVE}
            >
              <div className={`[transform-style:preserve-3d] ${reduce ? "" : "sc-float"}`} style={{ animationDelay: `${-i * 1.3}s` } as CSSProperties}>
                <Cube edge={S} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .sc-sway  { animation: sc-sway 14s ease-in-out infinite alternate; }
        @keyframes sc-sway {
          from { transform: rotateX(-30deg) rotateY(32deg); }
          to   { transform: rotateX(-26deg) rotateY(58deg); }
        }
        .sc-float { animation: sc-float 5.5s ease-in-out infinite; }
        @keyframes sc-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50%      { transform: translate3d(0, -10px, 0); }
        }
      `}</style>
    </div>
  );
}

/** One glass cube built from six faces. */
function Cube({ edge, tone = "glass" }: { edge: number; tone?: "glass" | "core" }) {
  const h = edge / 2;
  const faces =
    tone === "core"
      ? {
          top: "linear-gradient(135deg,#6ea8ff,#2f5bff)",
          front: "linear-gradient(160deg,#2f5bff,#1a2fd6)",
          side: "linear-gradient(160deg,#3d6bff,#1f3ae0)",
          back: "#1a2fd6",
          bottom: "#14239e",
        }
      : {
          top: "linear-gradient(135deg,rgb(238,247,255),rgb(178,216,255))",
          front: "linear-gradient(160deg,rgb(170,212,255),rgb(74,140,255))",
          side: "linear-gradient(160deg,rgb(120,180,255),rgb(40,104,255))",
          back: "rgb(90,150,255)",
          bottom: "rgb(60,110,240)",
        };
  const base: CSSProperties = {
    position: "absolute",
    width: edge,
    height: edge,
    borderRadius: 6,
    border: tone === "core" ? "1px solid rgba(160,200,255,.5)" : "1px solid rgba(255,255,255,.75)",
    boxShadow: tone === "core" ? "0 0 40px rgba(47,91,255,.6) inset" : "inset 0 0 22px rgba(255,255,255,.45)",
    backfaceVisibility: "hidden",
  };
  return (
    <div className="relative [transform-style:preserve-3d]" style={{ width: edge, height: edge }}>
      <div style={{ ...base, background: faces.front, transform: `translateZ(${h}px)` }} />
      <div style={{ ...base, background: faces.back, transform: `rotateY(180deg) translateZ(${h}px)` }} />
      <div style={{ ...base, background: faces.side, transform: `rotateY(90deg) translateZ(${h}px)` }} />
      <div style={{ ...base, background: faces.front, transform: `rotateY(-90deg) translateZ(${h}px)` }} />
      <div style={{ ...base, background: faces.top, transform: `rotateX(90deg) translateZ(${h}px)` }} />
      <div style={{ ...base, background: faces.bottom, transform: `rotateX(-90deg) translateZ(${h}px)` }} />
    </div>
  );
}
