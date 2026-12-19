"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrowserFrame, ScaledScreen } from "@/components/portfolio/Media";
import { playTour } from "./AutoHero";
import { MODULES, type Media, type Module, type ModuleId, type Overlay } from "./data";
import { AdminScreen, DealsScreen, PipelineCard, SCREEN } from "./Screens";

const ease = [0.22, 1, 0.36, 1] as const;

const MOCKS: Partial<Record<ModuleId, () => ReactNode>> = {
  deals: () => <DealsScreen />,
  admin: () => <AdminScreen />,
};

/** A muted screen recording that plays only while it is on screen. */
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduce]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} className="h-full w-full object-cover object-top" />;
}

function MainMedia({ m }: { m: Module }) {
  const media: Media = m.media;
  if (media.kind === "clip") return <Clip src={media.src} poster={media.poster} label={`${m.short} screen recording`} />;
  if (media.kind === "img")
    return <Image src={media.src} alt={`${m.short} in the AGS dealer portal`} width={media.w} height={media.h} sizes="(min-width: 1280px) 1200px, 100vw" className="h-full w-full object-cover object-top" />;
  return (
    <ScaledScreen w={SCREEN.w} h={SCREEN.h}>
      {MOCKS[m.id]?.()}
    </ScaledScreen>
  );
}

const POS = { br: "-bottom-8 -right-3 md:-right-8", bl: "-bottom-8 -left-3 md:-left-8", tr: "-top-8 -right-3 md:-right-8" };

function OverlayCard({ o, i }: { o: Overlay; i: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease }}
      className={`absolute z-10 hidden md:block ${POS[o.pos]}`}
      style={{ width: o.width }}
    >
      <motion.div animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 + i }}>
        {"mock" in o ? (
          <PipelineCard />
        ) : (
          <div className="overflow-hidden rounded-[14px] border border-white bg-white shadow-[0_30px_70px_-26px_rgba(26,31,113,.6)]">
            {o.label && (
              <p className="flex items-center gap-1.5 border-b border-[#eef1f6] bg-[#f7f9fc] px-3 py-1.5 text-[11px] font-semibold text-[#4a5470]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2f5bff]" />
                {o.label}
              </p>
            )}
            <Image src={o.src} alt={o.label ?? ""} width={o.w} height={o.h} sizes="480px" className="block h-auto w-full" />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function Visual({ m }: { m: Module }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const rotX = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const dark = m.id === "admin";
  const real = m.media.kind !== "mock";
  return (
    <div ref={ref} className="relative mt-12 [perspective:2400px] md:mt-14">
      <div aria-hidden className={`absolute -inset-x-10 -bottom-10 top-16 -z-10 rounded-[48px] blur-[70px] ${dark ? "bg-[#2f5bff]/30" : "bg-[linear-gradient(120deg,#2f5bff2e,#16a2ec29,#5b45f52e)]"}`} />
      <motion.div style={reduce ? undefined : { scale, rotateX: rotX }} className="relative origin-top">
        <div className={`rounded-[20px] border p-1.5 shadow-[0_50px_100px_-45px_rgba(26,31,113,.6)] ${dark ? "border-white/10 bg-[#0c1330]" : "border-white bg-white/60 backdrop-blur"}`}>
          <BrowserFrame url={m.url} className="rounded-[15px]">
            <div className="relative aspect-[1440/665] w-full overflow-hidden">
              <MainMedia m={m} />
              {real && m.media.kind === "clip" && (
                <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0b1033]/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ef4444]" /> Real screen recording
                </span>
              )}
            </div>
          </BrowserFrame>
        </div>
        {m.overlays?.map((o, i) => <OverlayCard key={i} o={o} i={i} />)}
      </motion.div>
    </div>
  );
}

function ModuleRow({ m, i }: { m: Module; i: number }) {
  return (
    <article id={`m-${m.id}`} data-module={m.id} className="scroll-mt-[calc(var(--header-h)+80px)] py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease }}
        className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
      >
        <div className="min-w-0">
          <p className="flex items-center gap-3">
            <span className="font-mono text-[13px] font-semibold text-[#2f5bff]">{String(i + 1).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-[#c9d4f2]" />
            <span className="eyebrow text-[#5b6480]">{m.eyebrow}</span>
          </p>
          <h3 className="mt-4 text-[clamp(28px,3.1vw,46px)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0b1033]">{m.title}</h3>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {m.chips.map((c) => (
              <span key={c} className="rounded-full border border-[#dfe6f7] bg-white px-3 py-1 text-[12.5px] font-semibold text-[#3b4466]">
                {c}
              </span>
            ))}
            {m.t !== undefined && (
              <button type="button" onClick={() => playTour(m.t)} className="group ml-1 inline-flex items-center gap-2 rounded-full bg-[#0b1033] py-1 pl-1 pr-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2f5bff]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15">
                  <Play className="h-3 w-3 translate-x-[1px] fill-current" />
                </span>
                Watch in the tour
              </button>
            )}
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-[16.5px] leading-relaxed text-[#4a5470]">{m.lead}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {m.points.map((p, k) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + k * 0.06, ease }}
                className="flex items-start gap-2.5 text-[14.5px] leading-snug text-[#29304a]"
              >
                <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e8efff] text-[#2f5bff]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {p}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
      <Visual m={m} />
    </article>
  );
}

/** Every module of the platform, shown with real screens, plus a sticky jump bar. */
export function Modules() {
  const [active, setActive] = useState<ModuleId>("websites");
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-module]"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.getAttribute("data-module") as ModuleId)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    // keep the active pill visible inside the jump bar without scrolling the page
    const pill = document.querySelector<HTMLElement>(`[data-jump="${active}"]`);
    const bar = pill?.parentElement;
    if (pill && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: pill.offsetLeft - bar.clientWidth / 2 + pill.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <section id="features" aria-labelledby="features-title" className="relative overflow-x-clip bg-white pt-24 md:pt-32">
      <div className="container-x">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="eyebrow text-[#2f5bff]">Inside the platform</p>
          <h2 id="features-title" className="mt-4 text-[clamp(32px,4.2vw,60px)] font-bold leading-[1.03] tracking-[-0.04em] text-[#0b1033]">
            Every screen, <span className="text-gradient">for real.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#4a5470]">These are real screens and recordings from the AGS dealer portal. Every part shares the same live inventory and the same buyers.</p>
        </div>
      </div>

      <div className="sticky top-[calc(var(--header-h)+10px)] z-30 mt-12">
        <div className="container-x">
          <nav aria-label="Platform modules" className="no-scrollbar mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-white bg-white/85 p-1.5 shadow-[0_14px_34px_-18px_rgba(26,31,113,.45)] backdrop-blur-xl">
            {MODULES.map((m) => (
              <a key={m.id} data-jump={m.id} href={`#m-${m.id}`} className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${active === m.id ? "text-white" : "text-[#4a5470] hover:text-[#0b1033]"}`}>
                {active === m.id && <motion.span layoutId="mod-pill" className="absolute inset-0 rounded-full bg-[linear-gradient(100deg,#2f5bff,#5b45f5)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{m.short}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-x">
        {MODULES.map((m, i) => (
          <ModuleRow key={m.id} m={m} i={i} />
        ))}
      </div>
    </section>
  );
}
