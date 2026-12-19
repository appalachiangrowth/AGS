import Link from "next/link";
import type { ReactNode } from "react";

export const LEGAL_EMAIL = "appalachiangrowth@gmail.com";
export const LEGAL_SITE = "https://appalachiangrowthsolutions.com";

/** Page frame for the legal pages, in the site's own look (the global header and footer come from the layout). */
export function LegalShell({ badge, title, intro, meta, children }: { badge: string; title: string; intro?: ReactNode; meta?: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-[linear-gradient(180deg,#f2f5ff_0%,#ffffff_420px)]">
      <section className="relative overflow-hidden pb-10 pt-[calc(var(--header-h)+56px)] md:pb-14">
        <div aria-hidden className="absolute -left-40 -top-32 h-[460px] w-[460px] rounded-full bg-[#6f9bff]/20 blur-[110px]" />
        <div aria-hidden className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[#86d4fc]/20 blur-[110px]" />
        <div className="container-x relative max-w-[920px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2f5bff] shadow-[0_6px_18px_-10px_rgba(47,91,255,.6)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2f5bff]" />
            {badge}
          </span>
          <h1 className="mt-5 text-[clamp(30px,4.4vw,54px)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0b1033]">{title}</h1>
          {intro && <p className="mt-5 max-w-[720px] text-[16.5px] leading-relaxed text-[#4a5470]">{intro}</p>}
          {meta && <div className="mt-6 grid gap-2 text-[14px] text-[#4a5470] sm:grid-cols-2">{meta}</div>}
          <nav aria-label="Legal pages" className="mt-7 flex flex-wrap gap-2 text-[13.5px] font-semibold">
            <Link href="/privacy-policy" className="rounded-full border border-[#dfe6f7] bg-white px-3.5 py-1.5 text-[#2b3456] transition-colors hover:border-[#2f5bff] hover:text-[#2f5bff]">
              Privacy Policy
            </Link>
            <Link href="/delete-account" className="rounded-full border border-[#dfe6f7] bg-white px-3.5 py-1.5 text-[#2b3456] transition-colors hover:border-[#2f5bff] hover:text-[#2f5bff]">
              Account Deletion
            </Link>
          </nav>
        </div>
      </section>
      <div className="container-x max-w-[920px] pb-24">
        <article className="space-y-10 rounded-[28px] border border-[#e6ebf3] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(26,31,113,.5)] sm:p-10 md:p-12">{children}</article>
      </div>
    </div>
  );
}

export function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p>
      <span className="font-semibold text-[#0b1033]">{label}:</span> {children}
    </p>
  );
}

export function Sec({ n, title, children, border = false }: { n?: string | number; title: string; children: ReactNode; border?: boolean }) {
  return (
    <section className={`space-y-4 ${border ? "border-t border-[#eef1f6] pt-8" : ""}`}>
      <h2 className="flex items-center gap-3 text-[clamp(19px,1.8vw,23px)] font-bold tracking-[-0.02em] text-[#0b1033]">
        {n !== undefined && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-[13px] font-bold text-white">{n}</span>
        )}
        {title}
      </h2>
      <div className="space-y-4 text-[15.5px] leading-relaxed text-[#3b4466]">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f5bff]" />
          <div>{it}</div>
        </li>
      ))}
    </ul>
  );
}

export const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-[#0b1033]">{children}</strong>;

export function Mail({ subject }: { subject?: string }) {
  return (
    <a href={`mailto:${LEGAL_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`} className="font-semibold text-[#2f5bff] hover:underline">
      {LEGAL_EMAIL}
    </a>
  );
}

export function Site() {
  return (
    <a href={LEGAL_SITE} className="font-semibold text-[#2f5bff] hover:underline">
      {LEGAL_SITE}
    </a>
  );
}

export function ContactBox() {
  return (
    <div className="space-y-1.5 rounded-[18px] border border-[#e6ebf3] bg-[#f7f9ff] p-5 text-[15px] text-[#29304a]">
      <p>
        <B>Developer &amp; Operator:</B> Appalachian Growth Solutions
      </p>
      <p>
        <B>Email:</B> <Mail />
      </p>
      <p>
        <B>Platform Website:</B> <Site />
      </p>
    </div>
  );
}
