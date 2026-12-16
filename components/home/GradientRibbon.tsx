"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Stripe-inspired flowing gradient ribbon, drawn as layered SVG bands with a fine
 * diagonal striation texture. Pure SVG + CSS transforms = GPU friendly.
 * The animation pauses automatically when the ribbon is off-screen.
 */
export function GradientRibbon({ className = "", idPrefix = "rib" }: { className?: string; idPrefix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const id = (s: string) => `${idPrefix}-${s}`;

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none ${visible ? "" : "is-paused"} ${className}`}>
      <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <linearGradient id={id("a")} gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="1260" y2="720">
            <stop offset="0" stopColor="#6EA8FF" />
            <stop offset=".3" stopColor="#A960EE" />
            <stop offset=".6" stopColor="#FF3D9A" />
            <stop offset="1" stopColor="#FF6A3D" />
          </linearGradient>
          <linearGradient id={id("b")} gradientUnits="userSpaceOnUse" x1="620" y1="300" x2="1240" y2="-40">
            <stop offset="0" stopColor="#FF3D9A" />
            <stop offset=".45" stopColor="#FF6A3D" />
            <stop offset="1" stopColor="#FFB800" />
          </linearGradient>
          <linearGradient id={id("c")} gradientUnits="userSpaceOnUse" x1="900" y1="900" x2="1260" y2="600">
            <stop offset="0" stopColor="#FF6A3D" />
            <stop offset="1" stopColor="#FF3D9A" />
          </linearGradient>
          <linearGradient id={id("hl")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <pattern id={id("lines")} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="#fff" strokeOpacity=".22" strokeWidth="1.1" />
          </pattern>
          <filter id={id("soft")} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <g style={{ transformOrigin: "70% 30%" }} className="animate-drift">
          <path d="M300 -60C450 250 750 520 1260 720L1260 260C1000 180 780 60 720 -60Z" fill={`url(#${id("a")})`} filter={`url(#${id("soft")})`} />
          <path d="M300 -60C450 250 750 520 1260 720L1260 260C1000 180 780 60 720 -60Z" fill={`url(#${id("lines")})`} />
        </g>

        <g style={{ transformOrigin: "85% 10%", mixBlendMode: "multiply" }} className="animate-drift-slow">
          <path d="M620 -60C760 160 980 300 1260 360L1260 -60Z" fill={`url(#${id("b")})`} filter={`url(#${id("soft")})`} opacity=".95" />
          <path d="M620 -60C760 160 980 300 1260 360L1260 -60Z" fill={`url(#${id("lines")})`} />
        </g>

        <g style={{ transformOrigin: "60% 40%" }} className="animate-drift">
          <path d="M470 -60C600 220 860 430 1260 560L1260 480C920 370 700 190 600 -60Z" fill={`url(#${id("hl")})`} />
        </g>

        <g style={{ transformOrigin: "100% 100%" }} className="animate-drift-slow">
          <path d="M880 960C980 740 1100 660 1260 630L1260 960Z" fill={`url(#${id("c")})`} filter={`url(#${id("soft")})`} opacity=".9" />
          <path d="M880 960C980 740 1100 660 1260 630L1260 960Z" fill={`url(#${id("lines")})`} />
        </g>
      </svg>
    </div>
  );
}
