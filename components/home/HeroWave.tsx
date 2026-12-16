"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Hero fan / spiral (Stripe-inspired, AGS blue palette).
 *
 * One curved "sheet" is drawn N+1 times, each copy rotated a little more around PIVOT,
 * so the blades fan out like a spiral and always cover the right side.
 *
 * Animation without flicker: the blades are split into 4 stacked layers. Each layer is
 * painted ONCE; only the layer itself is rotated with a CSS transform, which the GPU
 * handles without re-drawing the SVG. The base layer stays still (so the background is
 * never exposed) and the inner layers turn slowly by different amounts, which makes the
 * spiral open and close as if it is moving forward and up.
 */

const N = 14;
// outer (soft, near the copy) → inner (bright, top-right corner)
const COLORS = ["#e4e8ff", "#cdd5ff", "#b1bfff", "#93a6ff", "#7a8cff", "#6476ff", "#5562ff", "#4a5cff", "#3d63ff", "#2f6dff", "#2479ff", "#1d88ff", "#1f9bfb", "#3fb6fb", "#86d4fc"];

const SHEET_EDGE = "M300 -140 C360 360 600 880 1160 1100";
const SHEET = `${SHEET_EDGE} L1900 1500 L1900 -1200 L300 -1200 Z`;
const PIVOT = { x: 300, y: -140 }; // blades fan out from this point on the top edge
const STEP = 4.6; // degrees between blades

/** Blade ranges per layer + how far (deg) and how slowly (s) each layer turns. */
const LAYERS: { from: number; to: number; turn: number; dur: number }[] = [
  { from: 0, to: 3, turn: 0, dur: 0 }, // base — static
  { from: 4, to: 7, turn: -1.6, dur: 1 },
  { from: 8, to: 11, turn: -2.8, dur: 1 },
  { from: 12, to: 14, turn: -4, dur: 1 },
];

const rot = (i: number) => `rotate(${(-i * STEP).toFixed(2)} ${PIVOT.x} ${PIVOT.y})`;
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

export function HeroWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [origin, setOrigin] = useState("30% 0%");

  // Pause when off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Map the SVG pivot to pixels (viewBox uses "xMaxYMin slice") so layers turn around it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const { width: w, height: h } = e.contentRect;
      const s = Math.max(w / 1000, h / 1000);
      setOrigin(`${(w - (1000 - PIVOT.x) * s).toFixed(1)}px ${(PIVOT.y * s).toFixed(1)}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const svgProps = { viewBox: "0 0 1000 1000", preserveAspectRatio: "xMaxYMin slice", className: "absolute inset-0 h-full w-full" } as const;

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none overflow-hidden ${visible ? "" : "is-paused"} ${className}`}>
      {LAYERS.map((L, li) => (
        <div
          key={li}
          className={`absolute inset-0 ${L.turn && L.dur ? "hw-turn" : ""}`}
          style={{ transformOrigin: origin, "--hw-turn": `${L.turn}deg`, "--hw-dur": `${L.dur}s` } as CSSProperties}
        >
          {/* overflow visible: blades keep painting past the edge, so a turning layer never shows a gap */}
          <svg {...svgProps} overflow="visible">
            {li === 0 && (
              <>
                <defs>
                  <filter id="hw-feather" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="28" />
                  </filter>
                </defs>
                {/* feathered glow along the outer edge so the fan melts into the background */}
                <path d={SHEET_EDGE} fill="none" stroke="#8a93ff" strokeOpacity=".5" strokeWidth="80" filter="url(#hw-feather)" />
              </>
            )}
            {range(L.from, L.to).map((i) => (
              <g key={i}>
                <path d={SHEET} transform={rot(i)} fill={COLORS[i]} />
                {i > 0 && <path d={SHEET_EDGE} transform={rot(i)} fill="none" stroke="#ffffff" strokeOpacity={0.4 - (i - 1) * 0.018} strokeWidth="1.2" />}
              </g>
            ))}
          </svg>
        </div>
      ))}

      {/* static finish on top: fine diagonal lines + light/shadow */}
      <svg {...svgProps}>
        <defs>
          <pattern id="hw-lines" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-58)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#ffffff" strokeOpacity=".22" strokeWidth="1" />
          </pattern>
          <linearGradient id="hw-shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".3" />
            <stop offset=".45" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#1a1f71" stopOpacity=".22" />
          </linearGradient>
          <clipPath id="hw-clip">
            <path d={SHEET} />
          </clipPath>
        </defs>
        <g clipPath="url(#hw-clip)">
          <rect x="-100" y="-160" width="1300" height="1400" fill="url(#hw-lines)" />
          <rect x="0" y="-60" width="1080" height="1140" fill="url(#hw-shade)" />
        </g>
      </svg>

      <style>{`
        .hw-turn { will-change: transform; animation: hw-turn var(--hw-dur) cubic-bezier(.45,0,.55,1) infinite alternate; }
        @keyframes hw-turn {
          from { transform: rotate(0deg); }
          to   { transform: rotate(var(--hw-turn)); }
        }
      `}</style>
    </div>
  );
}
