import Link from "next/link";

/** AGS mark: three overlapping ridgelines rising left-to-right (growth + Appalachian peaks). */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="ags-g1" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FF6A3D" />
          <stop offset=".5" stopColor="#FF3D9A" />
          <stop offset="1" stopColor="#A960EE" />
        </linearGradient>
        <linearGradient id="ags-g2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5B4CFF" />
          <stop offset="1" stopColor="#6EA8FF" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="#0A0A0F" />
      <path d="M5 31 15 17l5 6 5-9 10 17Z" fill="url(#ags-g2)" opacity=".95" />
      <path d="M5 31 13 22l5 5 7-12 10 16Z" fill="url(#ags-g1)" opacity=".9" style={{ mixBlendMode: "screen" }} />
      <path d="M25 11.5 28.5 9l.6 4.2" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Appalachian Growth Solutions logo (mountain mark + wordmark), used in the header and footer. */
export function Logo({ dark = false, className = "h-9 sm:h-10" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className="group flex shrink-0 items-center" aria-label="Appalachian Growth Solutions — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/appalachian-lockup.webp"
        alt="Appalachian Growth Solutions"
        width={1019}
        height={160}
        className={`w-auto transition-transform duration-500 group-hover:scale-[1.02] ${dark ? "brightness-0 invert" : ""} ${className}`}
      />
    </Link>
  );
}
