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

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Appalachian Growth Solutions — home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-semibold tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>Appalachian</span>
        <span className={`mt-0.5 text-[10.5px] font-medium uppercase tracking-[0.2em] ${dark ? "text-white/55" : "text-ink-soft"}`}>Growth Solutions</span>
      </span>
    </Link>
  );
}
