/**
 * Glossy, colourful 3D-style icons for the growth ecosystem (original SVG art,
 * styled after the reference: blue gradients, white highlights, green for growth).
 * Each icon uses useId() so gradient ids stay unique when an icon is rendered twice.
 */
import { useId } from "react";

type P = { className?: string };

function useIds() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (n: string) => `${n}${id}`;
}

function BlueDefs({ g }: { g: (n: string) => string }) {
  return (
    <>
      <linearGradient id={g("b")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6fb0ff" />
        <stop offset="1" stopColor="#1f4fe0" />
      </linearGradient>
      <linearGradient id={g("bl")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a8d0ff" />
        <stop offset="1" stopColor="#4f8dff" />
      </linearGradient>
      <linearGradient id={g("w")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#d6e0f0" />
      </linearGradient>
      <linearGradient id={g("n")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a3a8f" />
        <stop offset="1" stopColor="#0f1a55" />
      </linearGradient>
    </>
  );
}

export function LaptopCodeIcon({ className }: P) {
  // Laptop seen in three-quarter view: screen turned to the right, keyboard deck
  // receding to the left, like the reference.
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
        <linearGradient id={g("s")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38a6ff" />
          <stop offset="1" stopColor="#1263ec" />
        </linearGradient>
        <linearGradient id={g("deck")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dde4ef" />
        </linearGradient>
        <linearGradient id={g("lip")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c2cbda" />
          <stop offset="1" stopColor="#9aa5b9" />
        </linearGradient>
      </defs>
      {/* screen lid: turned to face front-left, like the reference */}
      <path d="M22.4 11.6 60.6 15a1.9 1.9 0 0 1 1.7 2.2L57 42.6 17 34.2l3.4-21a2 2 0 0 1 2-1.6Z" fill="#f4f7fc" stroke="#c9d3e4" strokeWidth=".6" />
      <path d="M23 13 60 16.3 55.6 41.2 18.4 33.4Z" fill="#c9d6ec" />
      <path d="M24.4 15.4 58.2 18.4 54.2 39.3 20.4 32.3Z" fill={`url(#${g("s")})`} />
      <path d="M24.4 15.4 58.2 18.4 56.8 25.6C45 27.5 34 24 22.9 24.6Z" fill="#fff" opacity=".2" />
      <g transform="matrix(1 .09 -.17 1 7.4 2.3)" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28.5 15 22.5 20.5 28.5 26" />
        <path d="M42 15 48 20.5 42 26" />
        <path d="M37.8 13 32.8 28" />
      </g>
      {/* keyboard deck, extending forward to the left */}
      <path d="M17 34.2 57 42.6 40 51.4 2.4 43.6Z" fill={`url(#${g("deck")})`} stroke="#b9c3d4" strokeWidth=".6" strokeLinejoin="round" />
      <path d="M2.4 43.6 40 51.4v2.4L3 46a1.4 1.4 0 0 1-.6-1.1Z" fill={`url(#${g("lip")})`} />
      <path d="M40 51.4 57 42.6V45L40 53.8Z" fill="#b3bdcd" />
      {/* keys */}
      <path d="M19.6 36.4 51.4 43.1 45.4 46.3 13 39.6Z" fill="#c3ccdb" />
      <path d="M17.7 37.5l31.6 6.6M15.6 38.6l31.9 6.6" stroke="#eef2f8" strokeWidth=".6" />
      {/* touchpad */}
      <path d="M18.6 43 28.6 45.1 25.6 47.2 15.4 45Z" fill="#d2d9e5" stroke="#bcc5d5" strokeWidth=".4" />
    </svg>
  );
}

export function SearchChartIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
        <radialGradient id={g("glass")} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfe2ff" />
        </radialGradient>
      </defs>
      <path d="M39 39l13 13" stroke={`url(#${g("n")})`} strokeWidth="9" strokeLinecap="round" />
      <path d="M41 41l11 11" stroke={`url(#${g("b")})`} strokeWidth="5" strokeLinecap="round" />
      <circle cx="27" cy="27" r="19" fill={`url(#${g("b")})`} />
      <circle cx="27" cy="27" r="14" fill={`url(#${g("glass")})`} />
      <rect x="18" y="29" width="4.5" height="7" rx="1" fill="#4f8dff" />
      <rect x="24.8" y="24" width="4.5" height="12" rx="1" fill="#2f6dff" />
      <rect x="31.6" y="19" width="4.5" height="17" rx="1" fill="#1d4ed8" />
      <path d="M17 19a12 12 0 0 1 8-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

export function PeopleIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
      </defs>
      {/* back people */}
      <circle cx="15" cy="22" r="7" fill={`url(#${g("bl")})`} />
      <path d="M3 48c0-9 5-15 12-15s12 6 12 15Z" fill={`url(#${g("bl")})`} />
      <circle cx="49" cy="22" r="7" fill={`url(#${g("bl")})`} />
      <path d="M37 48c0-9 5-15 12-15s12 6 12 15Z" fill={`url(#${g("bl")})`} />
      {/* front person */}
      <circle cx="32" cy="18" r="9.5" fill={`url(#${g("b")})`} />
      <path d="M16 54c0-12 7-20 16-20s16 8 16 20Z" fill={`url(#${g("b")})`} />
      <ellipse cx="28.5" cy="14" rx="3.5" ry="2.2" fill="#fff" opacity=".55" />
      <path d="M22 44c1-4 3-6 6-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

export function RobotIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
        <radialGradient id={g("eye")} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#e6fbff" />
          <stop offset=".5" stopColor="#5fe1ff" />
          <stop offset="1" stopColor="#1aa3ff" />
        </radialGradient>
      </defs>
      {/* antenna */}
      <path d="M32 14V8" stroke={`url(#${g("b")})`} strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="6.5" r="3.5" fill={`url(#${g("b")})`} />
      {/* ears */}
      <rect x="4" y="25" width="8" height="16" rx="4" fill={`url(#${g("b")})`} />
      <rect x="52" y="25" width="8" height="16" rx="4" fill={`url(#${g("b")})`} />
      {/* head */}
      <rect x="9" y="14" width="46" height="36" rx="14" fill={`url(#${g("w")})`} stroke="#c7d3ea" />
      {/* visor */}
      <rect x="15" y="21" width="34" height="20" rx="9" fill={`url(#${g("n")})`} />
      <ellipse cx="25" cy="31" rx="4.5" ry="3.5" fill={`url(#${g("eye")})`} />
      <ellipse cx="39" cy="31" rx="4.5" ry="3.5" fill={`url(#${g("eye")})`} />
      <path d="M18 18c6-3 16-3 24-1" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".9" />
      {/* chin */}
      <rect x="24" y="50" width="16" height="6" rx="3" fill={`url(#${g("b")})`} />
    </svg>
  );
}

export function HandshakeIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
      </defs>
      {/* sleeves */}
      <path d="M2 24l12-6 8 16-12 6Z" fill={`url(#${g("b")})`} />
      <path d="M62 24l-12-6-8 16 12 6Z" fill={`url(#${g("b")})`} />
      <path d="M4 25l9-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
      {/* hands */}
      <path
        d="M19 22l9-4c3-1 5-1 8 0l9 4 4 9-6 6-4 2-3 3c-1.5 1.5-4 1.5-5.5 0l-1-1c-1.5 1.5-3.8 1.4-5.2-.2l-.6-.7c-1.6 1-3.6.7-4.7-.8l-.4-.6c-1.8.6-3.6-.4-4.2-2.2L13 33Z"
        fill={`url(#${g("w")})`}
        stroke="#b9c6de"
        strokeWidth="1"
      />
      <path d="M27 23c3 1 6 1 9-1l9 9" fill="none" stroke="#9fb0cf" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 36l4-4M26 39l4-4M30 41l3-3" stroke="#9fb0cf" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MegaphoneIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <BlueDefs g={g} />
      </defs>
      {/* handle */}
      <path d="M20 38l4 13a3 3 0 0 0 3.6 2l2-.6a3 3 0 0 0 2-3.6L28 38Z" fill={`url(#${g("n")})`} />
      {/* back cap */}
      <rect x="6" y="24" width="12" height="16" rx="5" fill={`url(#${g("n")})`} />
      {/* cone */}
      <path d="M15 24l25-13v42L15 40Z" fill={`url(#${g("b")})`} />
      <path d="M17 26l21-11v8C30 26 23 28 17 30Z" fill="#fff" opacity=".28" />
      {/* bell rim */}
      <ellipse cx="40" cy="32" rx="5" ry="21" fill={`url(#${g("bl")})`} />
      <ellipse cx="40.5" cy="32" rx="2.6" ry="16" fill={`url(#${g("n")})`} />
      {/* sound waves */}
      <path d="M51 22c3 3 3 17 0 20M56 17c5 5 5 25 0 30" fill="none" stroke={`url(#${g("b")})`} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GrowthIcon({ className }: P) {
  const g = useIds();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={g("gr")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id={g("ar")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#22c55e" />
          <stop offset="1" stopColor="#16a34a" />
        </linearGradient>
      </defs>
      {/* sprout */}
      <path d="M12 56V44" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12 46c-6 0-9-4-9-8 5 0 9 3 9 8Z" fill={`url(#${g("gr")})`} />
      <path d="M12 44c0-6 4-9 9-9 0 5-4 9-9 9Z" fill={`url(#${g("gr")})`} />
      {/* bars */}
      <rect x="22" y="42" width="8" height="14" rx="1.8" fill={`url(#${g("gr")})`} />
      <rect x="33" y="35" width="8" height="21" rx="1.8" fill={`url(#${g("gr")})`} />
      <rect x="44" y="26" width="8" height="30" rx="1.8" fill={`url(#${g("gr")})`} />
      <path d="M23.5 43.5h2M34.5 36.5h2M45.5 27.5h2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      {/* arrow */}
      <path d="M16 34l12-8 7 5 17-17" fill="none" stroke={`url(#${g("ar")})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 9h10v10Z" fill={`url(#${g("ar")})`} />
    </svg>
  );
}
