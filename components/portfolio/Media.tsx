"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Bot, Check, MousePointerClick, Search, Sparkles, TrendingUp } from "lucide-react";
import { AutoScreen } from "@/components/home/StackDevices";
import { unsplash, type WorkItem } from "@/lib/portfolio";

/** Photo with a gradient underneath, shown while loading or if the image fails. */
export function Photo({ src, pos = "50% 50%", alt = "", w = 1000, className = "" }: { src: string; pos?: string; alt?: string; w?: number; className?: string }) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const url = src.startsWith("/") ? src : unsplash(src, w);
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,transparent_45%),linear-gradient(135deg,#dfe8ff,#9fb8f2)] ${className}`}>
      {state !== "error" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={(el) => {
            if (el && el.complete && state === "loading") setState(el.naturalWidth ? "ok" : "error");
          }}
          src={url}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${state === "ok" ? "opacity-100" : "opacity-0"}`}
          style={{ objectPosition: pos }}
        />
      )}
    </div>
  );
}

/** Renders a fixed-size UI (e.g. the 616×385 dealer dashboard) scaled to fit its box. */
export function ScaledScreen({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setK(Math.max(e.contentRect.width / w, e.contentRect.height / h)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden bg-white">
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${k})` }}>
        {children}
      </div>
    </div>
  );
}

/** Browser chrome around a screen. */
export function BrowserFrame({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-[14px] border border-white/80 bg-white shadow-[0_18px_40px_-20px_rgba(26,31,113,.45)] ${className}`}>
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-[#eef1f6] bg-[#f7f9fc] px-3">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#8a93ab] ring-1 ring-[#eef1f6]">{url}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* ── Small, animated visuals for the service cards ── */

function SeoVisual() {
  const rows = [
    ["used cars near me", 1],
    ["dealership salem va", 2],
    ["indoor golf simulator", 1],
    ["persian rugs store", 3],
  ] as const;
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-[linear-gradient(160deg,#f5f8ff,#e8efff)] p-5 pt-12">
      <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] text-[#5b6480] shadow-sm">
        <Search className="h-3.5 w-3.5 text-[#2f5bff]" /> Google search
      </div>
      {rows.map(([q, rank], i) => (
        <div key={q} className="pf-rise flex items-center justify-between rounded-xl bg-white/90 px-3 py-2 text-[11.5px] shadow-sm" style={{ animationDelay: `${i * 0.12}s` }}>
          <span className="truncate text-[#1d2a55]">{q}</span>
          <span className="ml-2 shrink-0 rounded-full bg-[#e8efff] px-2 py-0.5 text-[10.5px] font-semibold text-[#2f5bff]">#{rank}</span>
        </div>
      ))}
    </div>
  );
}

function MarketingVisual() {
  const bars = [32, 46, 40, 58, 66, 74, 88];
  return (
    <div className="flex h-full flex-col justify-between bg-[linear-gradient(160deg,#f5f8ff,#e8efff)] p-5 pt-14">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1d2a55]">
          <MousePointerClick className="h-3.5 w-3.5 text-[#2f5bff]" /> Campaign leads
        </span>
        <span className="rounded-full bg-[#e8efff] px-2 py-0.5 text-[10.5px] font-semibold text-[#2f5bff]">+38%</span>
      </div>
      <div className="flex h-[58%] items-end gap-2">
        {bars.map((b, i) => (
          <span
            key={i}
            className="pf-grow flex-1 origin-bottom rounded-t-md bg-[linear-gradient(180deg,#5b8cff,#2f5bff)]"
            style={{ height: `${b}%`, animationDelay: `${i * 0.08}s`, opacity: 0.55 + i * 0.06 }}
          />
        ))}
      </div>
      <div className="flex gap-1.5 text-[10px] text-[#5b6480]">
        {["Facebook", "Google", "Marketplace"].map((c) => (
          <span key={c} className="rounded-full bg-white px-2 py-0.5 shadow-sm">{c}</span>
        ))}
      </div>
    </div>
  );
}

function WebVisual() {
  return (
    <div className="flex h-full items-center justify-center bg-[linear-gradient(160deg,#f5f8ff,#e8efff)] p-5 pt-12">
      <div className="w-full max-w-[260px] overflow-hidden rounded-xl bg-white shadow-[0_12px_28px_-16px_rgba(26,31,113,.5)]">
        <div className="flex h-5 items-center gap-1 bg-[#f7f9fc] px-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#d5dbe8]" />
          ))}
        </div>
        <div className="space-y-2 p-3">
          <div className="pf-shimmer h-14 rounded-lg bg-[linear-gradient(120deg,#2f5bff,#16a2ec)]" />
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-8 rounded-md bg-[#eef3ff]" />
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#5b6480]">
            <span className="flex items-center gap-1"><Check className="h-3 w-3 text-[#2f5bff]" /> 98 performance</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3 text-[#2f5bff]" /> fast</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-[linear-gradient(160deg,#f5f8ff,#e8efff)] p-5 pt-12 text-[11.5px]">
      <div className="pf-rise max-w-[80%] self-end rounded-2xl rounded-br-md bg-white px-3 py-2 text-[#1d2a55] shadow-sm">Is the 2021 Santa Fe still available?</div>
      <div className="pf-rise flex max-w-[85%] items-start gap-2 self-start rounded-2xl rounded-bl-md bg-[linear-gradient(135deg,#2f5bff,#16a2ec)] px-3 py-2 text-white shadow-sm" style={{ animationDelay: ".25s" }}>
        <Bot className="mt-[1px] h-3.5 w-3.5 shrink-0" />
        Yes! Want to book a test drive for tomorrow at 4 PM?
      </div>
      <div className="pf-rise flex items-center gap-1.5 self-start rounded-full bg-white px-2.5 py-1 text-[10.5px] text-[#2f5bff] shadow-sm" style={{ animationDelay: ".5s" }}>
        <Sparkles className="h-3 w-3" /> Appointment booked · lead saved
      </div>
    </div>
  );
}

/** Picks the right visual for a work item. */
export function WorkMedia({ media, title }: { media: WorkItem["media"]; title: string }) {
  switch (media.type) {
    case "photo":
      return (
        <div className="relative h-full w-full">
          <Photo src={media.src} pos={media.pos} alt={title} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,28,0)_35%,rgba(6,12,28,.72)_100%)]" />
          {media.headline && (
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">{media.sub}</p>
              <p className="mt-0.5 text-[20px] font-bold leading-tight tracking-[-0.02em]">{media.headline}</p>
            </div>
          )}
        </div>
      );
    case "screenshot":
      return (
        <div className="h-full bg-[linear-gradient(160deg,#eef3ff,#dfe8ff)] p-4 pb-0">
          <BrowserFrame url="tabibistan.com" className="rounded-b-none">
            <Photo src={media.src} pos="50% 0%" alt={title} />
          </BrowserFrame>
        </div>
      );
    case "dealer":
      return (
        <div className="h-full bg-[linear-gradient(160deg,#eef3ff,#dfe8ff)] p-4 pb-0">
          <BrowserFrame url="dealer.appalachiangrowthsolutions.com" className="rounded-b-none">
            <ScaledScreen w={616} h={385}>
              <AutoScreen />
            </ScaledScreen>
          </BrowserFrame>
        </div>
      );
    case "seo":
      return <SeoVisual />;
    case "marketing":
      return <MarketingVisual />;
    case "web":
      return <WebVisual />;
    case "ai":
      return <AiVisual />;
  }
}
