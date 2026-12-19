"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Clock, Download, Globe, Lock, MessageSquare, Newspaper, Search, Smartphone, Sparkles, UserCog, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const EXTRAS = [
  { Icon: Lock, title: "Custom domain & SSL", text: "Your own address, secured and fast everywhere." },
  { Icon: Smartphone, title: "Mobile-first", text: "Storefront and portal both work on a phone." },
  { Icon: Search, title: "Ask me anything", text: "AI search across inventory, leads and settings." },
  { Icon: UserCog, title: "Team & permissions", text: "Give sales, managers and admins the right access." },
  { Icon: Newspaper, title: "Blog & news", text: "Publish posts that help your local SEO." },
  { Icon: Clock, title: "Business details & hours", text: "Edited once, shown everywhere on your site." },
  { Icon: Download, title: "CSV & XML exports", text: "Your data is always yours to take." },
  { Icon: Workflow, title: "AI workflows", text: "Descriptions, follow-ups and posting on autopilot." },
];

const STEPS = ["Business details", "Logo & brand colours", "Pick a theme", "Add your first vehicles", "Connect CarGurus & Facebook", "Go live on your domain"];

function Checklist() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setN(STEPS.length);
    const id = setInterval(() => setN((v) => (v >= STEPS.length ? v : v + 1)), 650);
    return () => clearInterval(id);
  }, [inView, reduce]);
  return (
    <div ref={ref} className="rounded-[24px] border border-white bg-white p-6 shadow-[0_40px_80px_-40px_rgba(26,31,113,.5)] md:p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[17px] font-bold text-[#0b1033]">Finish setting up your website</p>
          <p className="mt-0.5 text-[13px] text-[#6b7590]">Follow the steps in order. Your site goes live when the last one is done.</p>
        </div>
        <span className="shrink-0 rounded-full bg-[#eef2ff] px-3 py-1 text-[12.5px] font-bold tabular-nums text-[#2f5bff]">
          {n} of {STEPS.length}
        </span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eef2fb]">
        <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#2f5bff,#16a2ec)]" animate={{ width: `${(n / STEPS.length) * 100}%` }} transition={{ duration: 0.5, ease }} />
      </div>
      <ol className="mt-5 grid gap-2 sm:grid-cols-2">
        {STEPS.map((s, i) => {
          const done = i < n;
          return (
            <li key={s} className={`flex items-center gap-3 rounded-[14px] border px-3.5 py-3 text-[14px] font-semibold transition-colors duration-500 ${done ? "border-[#cfe0ff] bg-[#f4f8ff] text-[#0b1033]" : "border-[#eef1f6] text-[#8a93ab]"}`}>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] transition-colors duration-500 ${done ? "bg-[#2f5bff] text-white" : "bg-[#eef1f6]"}`}>
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </span>
              {s}
            </li>
          );
        })}
      </ol>
      <motion.div
        animate={{ opacity: n >= STEPS.length ? 1 : 0, y: n >= STEPS.length ? 0 : 8 }}
        transition={{ duration: 0.5 }}
        className="mt-5 flex items-center gap-2 rounded-[14px] bg-[linear-gradient(100deg,#2f5bff,#5b45f5)] px-4 py-3 text-[14px] font-semibold text-white"
      >
        <Globe className="h-4 w-4" /> automotivemotors.com is live
        <Sparkles className="ml-auto h-4 w-4" />
      </motion.div>
    </div>
  );
}

export function Included() {
  return (
    <section aria-labelledby="included-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff,#f3f6ff)] py-24 md:py-32">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="eyebrow text-[#2f5bff]">Go live in days, not months</p>
            <h2 id="included-title" className="mt-4 text-[clamp(30px,3.8vw,54px)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0b1033]">
              Set up once. <span className="text-gradient">Everything else is included.</span>
            </h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-[#4a5470]">
              A guided checklist walks every new dealership from business details to a live website. We help with the setup and stay on call after launch.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[14px] font-semibold text-[#2f5bff]">
              <MessageSquare className="h-4 w-4" /> Real people for support, not a ticket queue.
            </div>
          </div>
          <Checklist />
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRAS.map(({ Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease }}
              className="group rounded-[20px] border border-[#e6ebf3] bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#cfe0ff] hover:shadow-[0_24px_50px_-28px_rgba(47,91,255,.55)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-[linear-gradient(135deg,#eef3ff,#e0ebff)] text-[#2f5bff] transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-[15.5px] font-bold text-[#0b1033]">{title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-[#5b6480]">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
