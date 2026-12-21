"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { storySteps } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { Bot, Monitor, Search, TrendingUp } from "lucide-react";
import { StoryCubes } from "./StoryCubes";
import { useIsMobile } from "@/lib/useIsMobile";

/**
 * Pinned services section (4 services), shown right after the hero.
 * Desktop: the section is 400vh tall; its inner panel is `position: sticky`, so it stays on
 * screen while scroll progress (0 → 1) picks the active step. The copy swaps and the 3D cubes
 * glide into that step's formation. The pills jump straight to a step.
 * Mobile: the same pinned scroll scene, stacked — copy on top, cubes underneath.
 */
export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const n = storySteps.length;
  const mobile = useIsMobile();

  // Short, snappy steps: a little scroll (TRIGGER of the screen) moves to the next service,
  // then the scene holds for the rest of that step (STEP of the screen) so it never feels rushed.
  const STEP = 0.42;
  const TRIGGER = 0.1;
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const scrolled = v * (el.offsetHeight - vh);
    const next = scrolled < TRIGGER * vh ? 0 : Math.floor((scrolled - TRIGGER * vh) / (STEP * vh)) + 1;
    setActive(Math.min(n - 1, Math.max(0, next)));
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const offset = i === 0 ? 0 : (TRIGGER + (i - 1) * STEP + 0.12) * vh;
    window.scrollTo({ top: top + offset, behavior: "smooth" });
  };

  return (
    <section id="company" aria-labelledby="story-title" className="relative bg-white">
      {/* Section intro — gives breathing room before the pinned services */}
      <div className="relative hidden overflow-hidden border-t border-line bg-[linear-gradient(180deg,#ffffff_0%,#f6f8ff_100%)] lg:block">
        <IntroWaves />
        <div className="container-x relative flex items-center gap-14 pb-32 pt-24">
          <Reveal className="shrink-0">
            <h2 id="story-title" className="text-[clamp(38px,3.8vw,58px)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0b1033]">
              We don&apos;t just
              <br />
              build websites.
              <br />
              <span className="text-[#1f6bff]">
                We build your
                <br />
                business.
              </span>
            </h2>
          </Reveal>
          <span aria-hidden className="h-44 w-px shrink-0 bg-[#0b1033]/20" />
          <Reveal delay={0.1} className="max-w-[620px]">
            <p className="text-[18px] leading-[1.7] text-[#2b3550]">{INTRO}</p>
            <IntroChips className="mt-7" />
          </Reveal>
        </div>
      </div>

      {/* ── Mobile / tablet intro ── */}
      <div className="container-x pb-6 pt-20 lg:hidden">
        <Reveal>
          <h2 className="text-[clamp(32px,8vw,52px)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0b1033]">
            We don&apos;t just build websites. <span className="text-[#1f6bff]">We build your business.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#2b3550]">{INTRO}</p>
          <IntroChips className="mt-5" />
        </Reveal>
      </div>

      {/* ── Pinned scroll scene (every screen size) ── */}
      <div ref={ref} className="relative h-[250vh]">
        <div className="sticky top-[var(--header-h)] h-[calc(100vh-var(--header-h))] overflow-hidden">
          <WaveBackdrop />

          <div className="container-x relative grid h-full grid-cols-1 content-center gap-2 lg:grid-cols-[1.15fr_0.85fr] lg:content-normal lg:items-center lg:gap-8">
            {/* Copy */}
            <div className="relative">
              <div className="min-h-[230px] sm:min-h-[290px] lg:min-h-[380px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand sm:text-[15px]">
                      {storySteps[active].kicker}
                    </p>
                    <h3 className="mt-3 max-w-[15ch] text-[clamp(28px,7vw,44px)] lg:mt-6 lg:text-[clamp(40px,3.9vw,64px)] font-bold leading-[1.05] tracking-[-0.035em] text-[#0b1033]">
                      {storySteps[active].title}
                    </h3>
                    <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.55] text-ink-soft sm:text-[17px] lg:mt-7 lg:text-[clamp(17px,1.35vw,21px)] lg:leading-[1.6]">{storySteps[active].body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 lg:mt-10 lg:flex-nowrap" role="tablist" aria-label="Services">
                {storySteps.map((s, i) => (
                  <button
                    key={s.tag}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    onClick={() => goTo(i)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold lg:px-4 lg:py-2.5 lg:text-[14px] transition-all duration-500 2xl:px-5 2xl:text-[15px] ${
                      i === active ? "bg-brand text-white shadow-[0_10px_24px_-10px_rgba(91,76,255,.8)]" : "bg-[#e8ebf8] text-[#0b1033] hover:bg-[#dde2f6]"
                    }`}
                  >
                    {s.tag}
                  </button>
                ))}
              </div>
            </div>

            {/* 3D cubes */}
            <StoryCubes step={active} size={mobile ? 0.5 : 1} className="h-[min(250px,32vh)] w-full max-lg:order-first lg:h-[min(620px,78vh)]" />
          </div>
        </div>
      </div>

    </section>
  );
}

const INTRO =
  "From high-converting web platforms and SEO to high-intent lead generation, growth marketing and modern Agentic AI. We don't just ship code — we integrate autonomous technology and growth systems that turn visitors into clients and scale your revenue.";

const CHIPS = [
  { label: "Web Development", Icon: Monitor },
  { label: "SEO & Search", Icon: Search },
  { label: "Lead Growth", Icon: TrendingUp },
  { label: "Agentic AI", Icon: Bot },
];

function IntroChips({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 xl:flex-nowrap ${className}`}>
      {CHIPS.map(({ label, Icon }) => (
        <li key={label} className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#dbe4ff] bg-white/80 px-3.5 py-1.5 text-[13.5px] font-medium text-[#2b3550] shadow-[0_4px_12px_-8px_rgba(47,91,255,.45)] backdrop-blur">
          <Icon className="h-3.5 w-3.5 text-[#1f6bff]" strokeWidth={2.2} />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** Soft white-to-blue waves along the bottom of the intro (static). */
function IntroWaves() {
  return (
    <svg aria-hidden viewBox="0 0 1600 420" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="iw-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dbe6ff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#eef3ff" stopOpacity=".6" />
          <stop offset="1" stopColor="#b9cfff" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="iw-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c7d8ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#9fbcff" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <path d="M0 350C280 320 560 380 860 355C1140 332 1360 290 1600 262L1600 420L0 420Z" fill="url(#iw-a)" />
      <path d="M0 350C280 320 560 380 860 355C1140 332 1360 290 1600 262" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M0 392C300 372 600 410 900 392C1180 376 1400 340 1600 318L1600 420L0 420Z" fill="url(#iw-b)" />
      <path d="M0 392C300 372 600 410 900 392C1180 376 1400 340 1600 318" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
      <path d="M1100 -10C1250 60 1420 60 1600 20" fill="none" stroke="#c9d8ff" strokeOpacity=".7" strokeWidth="2" />
    </svg>
  );
}

/** Light backdrop with soft flowing blue/lavender waves (static, no filters → cheap to paint). */
function WaveBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,#f7f8ff_0%,#eef1ff_45%,#dfe6ff_100%)]" />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="wv-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c9d4ff" stopOpacity=".0" />
            <stop offset=".5" stopColor="#b7c6ff" stopOpacity=".55" />
            <stop offset="1" stopColor="#8fb8ff" stopOpacity=".8" />
          </linearGradient>
          <linearGradient id="wv-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#d7e4ff" stopOpacity=".2" />
            <stop offset=".6" stopColor="#a9cdff" stopOpacity=".55" />
            <stop offset="1" stopColor="#9ad3ff" stopOpacity=".85" />
          </linearGradient>
          <linearGradient id="wv-c" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c7c2ff" stopOpacity=".0" />
            <stop offset=".7" stopColor="#9c8bff" stopOpacity=".45" />
            <stop offset="1" stopColor="#7a6bff" stopOpacity=".75" />
          </linearGradient>
        </defs>
        {/* big sweeping wave from the top-right */}
        <path d="M820 -20C980 180 1120 260 1330 300C1470 326 1560 300 1620 270L1620 -20Z" fill="url(#wv-b)" />
        <path d="M640 -20C760 260 980 430 1240 470C1420 498 1540 470 1620 430" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="2" />
        <path d="M640 -20C760 260 980 430 1240 470C1420 498 1540 470 1620 430L1620 -20Z" fill="url(#wv-a)" opacity=".55" />
        {/* lower waves */}
        <path d="M300 920C620 760 980 700 1300 640C1450 612 1550 600 1620 590L1620 920Z" fill="url(#wv-b)" opacity=".7" />
        <path d="M300 920C620 760 980 700 1300 640C1450 612 1550 600 1620 590" fill="none" stroke="#ffffff" strokeOpacity=".75" strokeWidth="2" />
        <path d="M760 920C1000 840 1260 790 1620 720L1620 920Z" fill="url(#wv-c)" />
      </svg>
    </div>
  );
}
