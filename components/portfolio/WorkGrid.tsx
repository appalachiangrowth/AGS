"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { WORK, logoFor, type WorkKind } from "@/lib/portfolio";
import { WorkMedia } from "./Media";

const ease = [0.22, 1, 0.36, 1] as const;

const FILTERS: { key: "all" | WorkKind; label: string }[] = [
  { key: "all", label: "All work" },
  { key: "product", label: "Products" },
  { key: "client", label: "Client work" },
  { key: "service", label: "Services" },
];

const BADGE: Record<WorkKind, { label: string; cls: string }> = {
  product: { label: "Our product", cls: "bg-[linear-gradient(135deg,#2f5bff,#4f46e5)] text-white" },
  client: { label: "Client project", cls: "bg-[#e8efff] text-[#2f5bff]" },
  service: { label: "Service", cls: "border border-[#d9e2f7] bg-white text-[#3b4666]" },
};

export function WorkGrid() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<"all" | WorkKind>("all");
  const items = WORK.filter((w) => filter === "all" || w.kind === filter);
  const count = (k: "all" | WorkKind) => (k === "all" ? WORK.length : WORK.filter((w) => w.kind === k).length);

  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-[var(--header-h)] bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2f5bff]">Everything we&apos;ve built</p>
            <h2 id="work-title" className="mt-3 max-w-[640px] text-[clamp(30px,3.3vw,48px)] font-bold leading-[1.05] tracking-[-0.04em] text-[#0b1033]">
              Products, client work
              <br className="hidden sm:block" /> and the services behind them.
            </h2>
          </div>

          {/* filter tabs */}
          <LayoutGroup id="pf-filter">
            <div role="tablist" aria-label="Filter work" className="flex max-w-full shrink-0 gap-1 overflow-x-auto rounded-full [scrollbar-width:none] border border-[#e3e9f6] bg-[#f5f7fd] p-1.5">
              {FILTERS.map((f) => {
                const on = filter === f.key;
                return (
                  <button
                    key={f.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(f.key)}
                    className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? "text-white" : "text-[#3b4666] hover:text-[#0b1033]"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="pf-filter-pill"
                        className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#2f5bff,#4f46e5)] shadow-[0_8px_18px_-8px_rgba(47,91,255,.8)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">
                      {f.label}
                      <span className={`ml-1.5 text-[12px] ${on ? "text-white/75" : "text-[#8a93ab]"}`}>{count(f.key)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="mt-12 grid grid-flow-row-dense gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((w, i) => (
              <motion.li
                layout
                key={w.id}
                id={w.id}
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease, delay: Math.min(i, 6) * 0.04 }}
                className={`scroll-mt-[calc(var(--header-h)+24px)] ${w.size === "wide" ? "lg:col-span-2" : ""}`}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#e6ebf5] bg-white shadow-[0_2px_4px_rgba(10,10,15,.03),0_18px_40px_-26px_rgba(26,31,113,.35)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_rgba(26,31,113,.45)]">
                  <div className={`relative overflow-hidden ${w.size === "wide" ? "h-[260px] sm:h-[300px]" : "h-[230px]"}`}>
                    <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.035]">
                      <WorkMedia media={w.media} title={w.title} />
                    </div>
                    <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11.5px] font-semibold shadow-sm ${BADGE[w.kind].cls}`}>{BADGE[w.kind].label}</span>
                    {logoFor(w.id) && <LogoChip src={logoFor(w.id)!} bottom={w.media.type !== "photo"} />}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[12.5px] font-medium text-[#6b7490]">{w.industry}</p>
                        <h3 className="mt-1 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[#0b1033]">{w.title}</h3>
                      </div>
                      {w.metric && (
                        <div className="shrink-0 text-right">
                          <p className="text-[22px] font-bold leading-none tracking-[-0.03em]">
                            <span className="text-gradient">{w.metric.value}</span>
                          </p>
                          <p className="mt-1 max-w-[110px] text-[11.5px] leading-tight text-[#6b7490]">{w.metric.label}</p>
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#4a5470]">{w.blurb}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {w.services.map((s) => (
                          <span key={s} className="rounded-full bg-[#f3f6fd] px-2.5 py-1 text-[12px] font-medium text-[#3b4666]">
                            {s}
                          </span>
                        ))}
                      </div>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e3e9f6] text-[#2f5bff] transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[#2f5bff] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

/** White glass chip with the brand logo, pinned to the card media. */
function LogoChip({ src, bottom }: { src: string; bottom?: boolean }) {
  return (
    <span className={`absolute left-4 ${bottom ? "bottom-4" : "top-4"} grid h-14 w-[104px] place-items-center rounded-[16px] border border-white bg-white/95 p-1.5 shadow-[0_12px_28px_-14px_rgba(10,16,40,.55)] backdrop-blur`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden className="h-full w-full object-contain" draggable={false} />
    </span>
  );
}
