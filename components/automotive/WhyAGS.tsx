"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Eye, Flame, Globe, Layers, Link2, Megaphone, MessageSquare, Receipt, Server, Store, Workflow } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 5200;

const REASONS = [
  { Icon: Layers, title: "One centralized dealership platform", text: "Website, inventory, leads and marketing under a single login." },
  { Icon: Workflow, title: "Less manual inventory management", text: "Add a car once and it updates everywhere it is listed." },
  { Icon: Link2, title: "Connected website and customer data", text: "Every inquiry arrives with the buyer's browsing history attached." },
  { Icon: Eye, title: "Better visibility into customer interest", text: "See which cars shoppers want and who is ready to buy." },
  { Icon: Store, title: "Built for independent dealerships", text: "Designed around how small and mid-size lots actually work." },
];

/**
 * Optional customer story. Leave as null until Peerless Auto Sales approves a quote and results,
 * then fill it in and it appears under the reasons.
 */
const TESTIMONIAL: { quote: string; name: string; role: string } | null = null;

/* ───────────── small glass UI scenes, one per reason ───────────── */

const glass = "rounded-[20px] border border-white/70 bg-white/90 shadow-[0_30px_60px_-28px_rgba(7,11,31,.6)] backdrop-blur-xl";
const pop = (d: number) => ({ initial: { opacity: 0, y: 14, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: "spring" as const, stiffness: 220, damping: 20, delay: d } });

function SceneHub() {
  const apps = [
    { label: "Website", Icon: Globe, x: -150, y: -110 },
    { label: "Inventory", Icon: Layers, x: 150, y: -110 },
    { label: "Leads", Icon: MessageSquare, x: -170, y: 40 },
    { label: "Marketing", Icon: Megaphone, x: 170, y: 40 },
    { label: "Deals", Icon: Receipt, x: 0, y: 140 },
  ];
  return (
    <div className="relative h-full w-full">
      {apps.map(({ label, Icon, x, y }, i) => (
        <motion.div
          key={label}
          className="absolute left-1/2 top-1/2"
          initial={{ x, y, opacity: 0, scale: 0.8 }}
          animate={{ x: [x, x, 0], y: [y, y, 0], opacity: [0, 1, 0], scale: [0.8, 1, 0.5] }}
          transition={{ duration: 2.2, times: [0, 0.35, 1], delay: 0.1 + i * 0.08, ease: "easeInOut" }}
        >
          <span className={`${glass} flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#0b1033]`}>
            <Icon className="h-4 w-4 text-[#2f5bff]" /> {label}
          </span>
        </motion.div>
      ))}
      <motion.div {...pop(1.9)} className="absolute left-1/2 top-1/2 w-[280px] -translate-x-1/2 -translate-y-1/2">
        <div className={`${glass} p-5 text-center`}>
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white">
            <Layers className="h-6 w-6" />
          </span>
          <p className="mt-3 text-[17px] font-bold text-[#0b1033]">One login</p>
          <p className="text-[12.5px] text-[#5b6480]">Website · Inventory · Leads · Marketing · Deals</p>
        </div>
      </motion.div>
    </div>
  );
}

function ScenePublish() {
  const dest = [
    { label: "Your website", Icon: Globe },
    { label: "CarGurus feed", Icon: Server },
    { label: "Facebook", Icon: Megaphone },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="w-[300px] space-y-2.5">
        <motion.div {...pop(0.05)} className={`${glass} p-4`}>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a93ab]">Add vehicle</p>
          <p className="mt-1 text-[16px] font-bold text-[#0b1033]">2022 Toyota RAV4 XLE</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[15px] font-bold text-[#2f5bff]">$29,450</span>
            <motion.span
              initial={{ scale: 1 }}
              animate={{ scale: [1, 0.92, 1] }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="rounded-full bg-[linear-gradient(100deg,#1f5bff,#2f8bff)] px-3.5 py-1.5 text-[12px] font-semibold text-white"
            >
              Publish once
            </motion.span>
          </div>
        </motion.div>
        {dest.map(({ label, Icon }, i) => (
          <motion.div key={label} {...pop(1 + i * 0.35)} className={`${glass} flex items-center gap-3 px-4 py-3`}>
            <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[#eef3ff] text-[#2f5bff]">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-[14px] font-semibold text-[#0b1033]">{label}</span>
            <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-[#22c55e] text-white">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SceneLead() {
  const steps = ["Viewed 2022 RAV4 XLE · 3 times", "Scrolled the photo gallery to the end", "Opened the financing form", "Tapped call · 2 min ago"];
  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div {...pop(0.05)} className={`${glass} w-[320px] p-5`}>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-[13px] font-bold text-white">JW</span>
          <div>
            <p className="text-[15px] font-bold text-[#0b1033]">New lead · Jordan W.</p>
            <p className="text-[12px] text-[#5b6480]">Test drive request · Roanoke, VA</p>
          </div>
        </div>
        <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a93ab]">Before they reached out</p>
        <ul className="relative mt-2 space-y-2.5 pl-5">
          <span aria-hidden className="absolute bottom-1 left-[5px] top-1 w-px bg-[#dbe4fb]" />
          {steps.map((t, i) => (
            <motion.li key={t} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.5 + i * 0.3, ease }} className="relative text-[13px] text-[#29304a]">
              <span className="absolute -left-5 top-[5px] h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2f5bff] shadow-[0_0_0_3px_rgba(47,91,255,.15)]" />
              {t}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

function SceneDemand() {
  const cars = [
    { name: "2020 Ford Mustang", v: 100 },
    { name: "2017 Toyota Tacoma", v: 92 },
    { name: "2004 Toyota 4Runner", v: 84 },
    { name: "2015 BMW 528i", v: 58 },
  ];
  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div {...pop(0.05)} className={`${glass} w-[330px] p-5`}>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-bold text-[#0b1033]">Vehicle demand</p>
          <span className="flex items-center gap-1 rounded-full bg-[linear-gradient(90deg,#ff9f1a,#ff6a3d)] px-2 py-0.5 text-[10.5px] font-bold text-white">
            <Flame className="h-3 w-3" /> 3 high-intent buyers
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {cars.map((c, i) => (
            <div key={c.name}>
              <div className="flex justify-between text-[12.5px]">
                <span className="font-semibold text-[#0b1033]">{c.name}</span>
                <span className="font-bold text-[#2f5bff]">{c.v}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#eef2fb]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: c.v > 90 ? "linear-gradient(90deg,#ff9f1a,#ff4d4d)" : "linear-gradient(90deg,#16a2ec,#2f5bff)" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${c.v}%` }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SceneLots() {
  const lots = ["Single rooftop", "Growing used-car lot", "Several locations"];
  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div {...pop(0.05)} className={`${glass} w-[320px] p-5`}>
        <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white">
          <Store className="h-5 w-5" />
        </span>
        <p className="mt-3 text-[17px] font-bold leading-snug text-[#0b1033]">Made for lots like yours</p>
        <p className="mt-1 text-[12.5px] text-[#5b6480]">No enterprise contracts or IT team needed.</p>
        <div className="mt-4 space-y-2">
          {lots.map((l, i) => (
            <motion.div key={l} {...pop(0.4 + i * 0.25)} className="flex items-center gap-2.5 rounded-[12px] border border-[#e6ebf3] bg-white px-3 py-2 text-[13px] font-semibold text-[#1f2747]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e8efff] text-[#2f5bff]">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {l}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const SCENES: (() => ReactNode)[] = [() => <SceneHub />, () => <ScenePublish />, () => <SceneLead />, () => <SceneDemand />, () => <SceneLots />];

/* ───────────── section ───────────── */

export function WhyAGS() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % REASONS.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView, paused, reduce]);

  return (
    <section ref={ref} aria-labelledby="why-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f6ff_100%)] py-24 md:py-32">
      <div aria-hidden className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[#6f9bff]/15 blur-[120px]" />
      <div aria-hidden className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-[#86d4fc]/20 blur-[120px]" />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* reasons */}
          <div className="min-w-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="eyebrow text-[#2f5bff]"
            >
              Why AGS Automotive
            </motion.p>
            <motion.h2
              id="why-title"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="mt-4 text-[clamp(32px,3.8vw,56px)] font-bold leading-[1.03] tracking-[-0.04em] text-[#0b1033]"
            >
              Less busywork. <span className="text-gradient">More cars sold.</span>
            </motion.h2>

            <div role="tablist" aria-label="Reasons to choose AGS Automotive" className="mt-9 space-y-2">
              {REASONS.map(({ Icon, title, text }, i) => {
                const on = i === active;
                return (
                  <motion.button
                    key={title}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    initial={reduce ? false : { opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.1 + i * 0.07, ease }}
                    className={`group relative w-full overflow-hidden rounded-[20px] border px-4 py-3.5 text-left transition-[background,border-color,box-shadow] duration-500 ${
                      on ? "border-white bg-white shadow-[0_24px_50px_-28px_rgba(47,91,255,.6)]" : "border-transparent hover:bg-white/60"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-[13px] transition-all duration-500 ${
                          on ? "bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] text-white shadow-[0_12px_24px_-12px_rgba(47,91,255,.9)]" : "bg-[#e9eefb] text-[#5b6480] group-hover:text-[#2f5bff]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className={`text-[16.5px] font-bold tracking-[-0.01em] transition-colors duration-300 ${on ? "text-[#0b1033]" : "text-[#4a5470]"}`}>{title}</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease }}
                          className="overflow-hidden pl-[60px] text-[14.5px] leading-relaxed text-[#5b6480]"
                        >
                          <span className="block pt-1">{text}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {on && (
                      <span className="absolute inset-x-4 bottom-0 h-[3px] overflow-hidden rounded-full bg-[#eef2fb]">
                        <motion.span
                          key={`${active}-${paused}`}
                          className="block h-full rounded-full bg-[linear-gradient(90deg,#2f5bff,#16a2ec)]"
                          initial={{ width: "0%" }}
                          animate={{ width: paused || reduce ? "100%" : "100%" }}
                          transition={{ duration: paused || reduce ? 0 : STEP_MS / 1000, ease: "linear" }}
                        />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {TESTIMONIAL && (
              <figure className="mt-8 rounded-[20px] border border-[#e6ebf3] bg-white p-5 shadow-[0_18px_40px_-28px_rgba(47,91,255,.5)]">
                <blockquote className="text-[16px] leading-relaxed text-[#1f2747]">“{TESTIMONIAL.quote}”</blockquote>
                <figcaption className="mt-3 text-[13px] text-[#5b6480]">
                  <b className="text-[#0b1033]">{TESTIMONIAL.name}</b> · {TESTIMONIAL.role}
                </figcaption>
              </figure>
            )}

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.45, ease }}
              className="mt-8"
            >
              <Link
                href={site.demoSignup}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(100deg,#1f5bff,#2f8bff)] px-6 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(31,91,255,.85)] transition-transform hover:-translate-y-0.5"
              >
                Create your demo account <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* living visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease }}
            className="relative min-w-0 [perspective:2000px]"
          >
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[48px] bg-[linear-gradient(120deg,#2f5bff33,#16a2ec2e,#5b45f533)] blur-[50px]" />
            <div className="relative aspect-[1/1] overflow-hidden rounded-[32px] border border-white/80 shadow-[0_50px_100px_-45px_rgba(26,31,113,.7)] sm:aspect-[6/5]">
              <Image src="/automotive/why-showroom.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="scale-105 object-cover object-[40%_50%]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(160deg,rgba(11,16,51,.55)_0%,rgba(31,60,190,.45)_55%,rgba(7,11,31,.75)_100%)]" />
              <div aria-hidden className="absolute inset-0 opacity-30 [background:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px)_0_0/40px_40px,linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)_0_0/40px_40px]" />

              {/* step counter */}
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
                <span className="tabular-nums">0{active + 1}</span>
                <span className="text-white/50">/ 0{REASONS.length}</span>
              </div>
              <div className="absolute right-5 top-5 flex gap-1.5">
                {REASONS.map((r, i) => (
                  <button
                    key={r.title}
                    type="button"
                    aria-label={r.title}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-7 bg-white" : "w-2 bg-white/40 hover:bg-white/70"}`}
                  />
                ))}
              </div>

              {/* scene */}
              <div className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[440px] w-[480px] -translate-x-1/2 -translate-y-1/2 scale-[.68] sm:scale-90 lg:scale-[.86] xl:scale-100">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
                      transition={{ duration: 0.45, ease }}
                    >
                      {SCENES[active]()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="absolute inset-x-5 bottom-5 text-[13px] font-semibold text-white/85">{REASONS[active].title}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
