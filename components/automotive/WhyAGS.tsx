"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, Car, Share2, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { site } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

const TOOLS = [
  { Icon: Car, title: "Inventory Management", text: "Add a car once and it updates everywhere it is listed." },
  { Icon: Users, title: "Lead Generation", text: "Every inquiry lands in one inbox, with the buyer's history." },
  { Icon: BarChart3, title: "Analytics", text: "See which cars shoppers want and who is ready to buy." },
  { Icon: Share2, title: "Multi-Platform Posting", text: "Your website, CarGurus, 300+ sites and Facebook." },
];

/** "Less busywork. More cars sold." — the AGS Automotive showroom banner with the four core tools. */
export function WhyAGS() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1.08, 1.08] : [1.14, 1.03]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-3%", "3%"]);

  return (
    <section ref={ref} aria-labelledby="why-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f6ff_100%)] py-20 md:py-28">
      <div className="container-x">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease }}
          className="relative flex flex-col overflow-hidden rounded-[28px] border border-white bg-[#eef3ff] lg:block shadow-[0_50px_100px_-50px_rgba(26,31,113,.65)] md:rounded-[36px]"
        >
          {/* showroom photo: the AGS Automotive building */}
          <div className="relative mx-4 h-[230px] overflow-hidden rounded-[22px] max-lg:order-2 sm:mx-10 sm:h-[340px] lg:absolute lg:inset-0 lg:m-0 lg:h-auto lg:rounded-none">
            <motion.div style={{ scale: imgScale, y: imgY }} className="absolute inset-0 origin-[100%_25%] will-change-transform">
              <Image
                src="/automotive/hero-dealership.webp"
                alt="AGS Automotive dealership building with a blue sedan out front"
                fill
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover object-[94%_32%] lg:object-[100%_30%]"
              />
            </motion.div>
            {/* light sweep across the glass */}
            {!reduce && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-[40%] bg-[linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent)] mix-blend-soft-light"
                initial={{ left: "-40%" }}
                whileInView={{ left: ["-40%", "120%"] }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 4 }}
              />
            )}
            {/* fades so the heading and tiles stay readable */}
            <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(246,249,255,.97)_0%,rgba(246,249,255,.9)_28%,rgba(246,249,255,.35)_52%,transparent_70%)] lg:block" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-[45%] bg-[linear-gradient(180deg,transparent,rgba(238,243,255,.92)_75%,#eef3ff)] lg:block" />
          </div>

          {/* heading */}
          <div className="relative p-6 pb-5 max-lg:order-1 sm:p-10 sm:pb-7 lg:p-14 lg:pb-0">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.2 }}
              className="eyebrow text-[#2f5bff]"
            >
              Why AGS Automotive
            </motion.p>
            <motion.h2
              id="why-title"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.28 }}
              className="mt-3 max-w-[560px] text-[clamp(34px,4.6vw,68px)] font-bold leading-[1.02] tracking-[-0.045em] text-[#0b1033]"
            >
              Less busywork.
              <br />
              <span className="text-gradient">More cars sold.</span>
            </motion.h2>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: 0.36 }}
              className="mt-4 max-w-[420px] text-[clamp(16px,1.5vw,20px)] font-medium leading-snug text-[#29304a]"
            >
              Powerful tools for modern dealerships.
            </motion.p>
          </div>

          {/* tools + CTA */}
          <div className="relative px-4 pb-8 pt-4 max-lg:order-3 sm:px-10 sm:pt-6 sm:pb-10 lg:mt-[clamp(120px,14vw,210px)] lg:px-14 lg:pb-12">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {TOOLS.map(({ Icon, title, text }, i) => (
                <motion.li
                  key={title}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: 0.35 + i * 0.09 }}
                  className="group flex flex-col items-center rounded-[20px] border border-white bg-white/90 px-3 py-5 text-center shadow-[0_22px_44px_-28px_rgba(26,31,113,.55)] backdrop-blur-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_56px_-26px_rgba(47,91,255,.6)] sm:px-5 sm:py-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#2f5bff,#16a2ec)] text-white shadow-[0_14px_28px_-12px_rgba(47,91,255,.9)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:h-14 sm:w-14 sm:rounded-[16px]">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} />
                  </span>
                  <span className="mt-3 text-[14.5px] font-bold leading-tight tracking-[-0.01em] text-[#0b1033] sm:mt-4 sm:text-[16.5px]">{title}</span>
                  <span className="mt-1.5 hidden text-[13.5px] leading-snug text-[#5b6480] sm:block">{text}</span>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.75, ease }}
              className="mt-7 flex justify-center sm:mt-9"
            >
              <Link
                href={site.demoSignup}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(100deg,#1f5bff,#2f8bff)] px-7 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(31,91,255,.85)] transition-transform hover:-translate-y-0.5"
              >
                Create your demo account <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
