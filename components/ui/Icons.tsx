import type { SVGProps } from "react";

/** Simple monochrome social icons (lucide no longer ships brand marks). */
export function SocialIcon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...props };
  switch (name) {
    case "Facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg {...common}>
          <path d="M6.9 8.8H3.8V20h3.1V8.8ZM5.3 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM20.2 13.6c0-3-1.6-5-4.3-5-1.4 0-2.4.7-2.9 1.5V8.8H10V20h3.1v-5.9c0-1.5.6-2.6 2-2.6s1.9 1 1.9 2.6V20h3.2v-6.4Z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...common}>
          <path d="M21.6 7.7a2.6 2.6 0 0 0-1.8-1.8C18.2 5.5 12 5.5 12 5.5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.7 27 27 0 0 0 2 12c0 1.5.1 2.9.4 4.3a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.3-1.4.4-2.8.4-4.3s-.1-2.9-.4-4.3ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    default:
      return null;
  }
}

/** Four-point glowing star used as an accent on the product cards. */
export function GlowStar({ className = "", hue = "#6EA8FF", hue2 = "#5B4CFF" }: { className?: string; hue?: string; hue2?: string }) {
  const id = `star-${hue.replace("#", "")}`;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id={`${id}-glow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor={hue} stopOpacity=".55" />
          <stop offset="1" stopColor={hue} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor={hue} />
          <stop offset="1" stopColor={hue2} />
        </linearGradient>
        <pattern id={`${id}-lines`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
        </pattern>
      </defs>
      <circle cx="100" cy="100" r="100" fill={`url(#${id}-glow)`} />
      <path d="M100 18c6 44 18 66 82 82-64 16-76 38-82 82-6-44-18-66-82-82 64-16 76-38 82-82Z" fill={`url(#${id}-fill)`} />
      <path d="M100 18c6 44 18 66 82 82-64 16-76 38-82 82-6-44-18-66-82-82 64-16 76-38 82-82Z" fill={`url(#${id}-lines)`} />
    </svg>
  );
}
