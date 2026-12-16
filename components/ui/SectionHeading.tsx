import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow mb-4 ${dark ? "text-white/60" : "text-brand"}`}>{eyebrow}</p>
      <h2 className={`display text-[clamp(34px,4.6vw,64px)] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed md:text-xl ${dark ? "text-white/70" : "text-ink-soft"}`}>{sub}</p>}
    </Reveal>
  );
}
