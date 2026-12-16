"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Samsung-style product still life (original artwork, pure HTML/CSS/SVG):
 * a rug on the floor, a laptop with a dealer website, a Tabibistan phone,
 * a toy car (automotive) and a golf ball on a tee (indoor sports).
 * Everything floats very gently; motion is disabled for reduced-motion users.
 */
export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative h-[540px] w-[660px] ${className}`}>
      {/* Rug lying on the floor */}
      <div className="absolute left-[30px] top-[250px] h-[270px] w-[600px] [perspective:1100px]">
        <div
          className="h-full w-full rounded-[10px] shadow-[0_40px_60px_-30px_rgba(40,20,80,.45)]"
          style={{
            transform: "rotateX(64deg) rotateZ(-7deg)",
            background:
              "radial-gradient(circle, #ff3d9a 0 5px, transparent 6px) 0 0/46px 46px, repeating-linear-gradient(45deg, transparent 0 15px, rgba(91,76,255,.75) 15px 19px, transparent 19px 32.5px), repeating-linear-gradient(-45deg, transparent 0 15px, rgba(255,106,61,.75) 15px 19px, transparent 19px 32.5px), #f3e7cf",
            boxShadow: "inset 0 0 0 12px #f6efe2, inset 0 0 0 20px #1a1f71, inset 0 0 0 24px #ffb800, inset 0 0 0 34px #f6efe2",
          }}
        />
      </div>

      {/* Laptop — dealer website */}
      <Float delay={0} amp={6} className="absolute left-[118px] top-[18px] w-[400px]">
        <div className="[transform:perspective(1200px)_rotateY(-14deg)_rotateX(4deg)]">
          <div className="rounded-[18px] bg-[#16161d] p-[9px] shadow-[0_30px_60px_-20px_rgba(30,20,70,.55)]">
            <div className="overflow-hidden rounded-[10px] bg-white">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-[4px] bg-gradient-to-br from-brand to-pink" />
                  <span className="h-1.5 w-12 rounded-full bg-ink/70" />
                </span>
                <span className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-7 rounded-full bg-ink/15" />
                  ))}
                  <span className="h-3 w-10 rounded-full bg-brand" />
                </span>
              </div>
              <div className="relative mx-2 h-[118px] overflow-hidden rounded-lg bg-gradient-to-br from-[#1a1f71] via-[#3a2fb8] to-[#a960ee]">
                <div className="absolute left-3 top-4 space-y-1.5">
                  <span className="block h-2.5 w-28 rounded-full bg-white/90" />
                  <span className="block h-2.5 w-20 rounded-full bg-white/90" />
                  <span className="mt-2 block h-1.5 w-24 rounded-full bg-white/40" />
                  <span className="mt-3 block h-4 w-14 rounded-full bg-white" />
                </div>
                <div className="absolute -right-2 bottom-2 w-[190px]">
                  <ToyCar body="#ffb800" shade="#ff6a3d" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 p-2">
                {["#5b4cff", "#ff6a3d", "#0e7c5a"].map((c) => (
                  <div key={c} className="rounded-md border border-line p-1.5">
                    <div className="mb-1.5 grid h-9 place-items-center rounded bg-mist">
                      <div className="w-12">
                        <ToyCar body={c} shade={c} flat />
                      </div>
                    </div>
                    <span className="block h-1.5 w-12 rounded-full bg-ink/60" />
                    <span className="mt-1 block h-1.5 w-8 rounded-full bg-ink/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mx-auto h-[12px] w-[440px] -translate-x-[20px] rounded-b-[14px] bg-gradient-to-b from-[#d9dce6] to-[#a9afc0] shadow-[0_14px_20px_-10px_rgba(30,20,70,.5)]" />
        </div>
      </Float>

      {/* Phone — Tabibistan */}
      <Float delay={0.6} amp={9} className="absolute left-[488px] top-[150px] w-[132px]">
        <div className="rotate-[9deg] rounded-[26px] bg-[#16161d] p-[6px] shadow-[0_30px_50px_-18px_rgba(20,60,50,.55)]">
          <div className="overflow-hidden rounded-[20px] bg-white">
            <div className="bg-gradient-to-br from-ridge to-[#14b8a6] px-2.5 pb-5 pt-3">
              <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-black/30" />
              <span className="block h-1.5 w-12 rounded-full bg-white/70" />
              <span className="mt-1.5 block h-2 w-20 rounded-full bg-white" />
            </div>
            <div className="-mt-3 space-y-1.5 px-2 pb-3">
              <div className="flex items-center gap-1.5 rounded-xl bg-white p-1.5 shadow-soft">
                <span className="h-5 w-5 rounded-full bg-gradient-to-br from-sky to-brand" />
                <span className="h-1.5 flex-1 rounded-full bg-ink/20" />
                <span className="h-3 w-6 rounded-full bg-ink" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="grid h-12 place-items-center rounded-lg bg-pink/10">
                  <span className="h-2.5 w-7 rounded-full bg-gradient-to-r from-pink to-violet" />
                </div>
                <div className="grid h-12 place-items-center rounded-lg bg-amber/15">
                  <span className="h-2.5 w-7 rounded-full bg-gradient-to-r from-amber to-orange" />
                </div>
              </div>
              <span className="block h-1.5 w-full rounded-full bg-ink/10" />
              <span className="block h-1.5 w-2/3 rounded-full bg-ink/10" />
              <span className="mt-1 block h-5 w-full rounded-full bg-ink" />
            </div>
          </div>
        </div>
      </Float>

      {/* Toy car — automotive */}
      <Float delay={1.1} amp={4} className="absolute left-[220px] top-[352px] w-[200px]">
        <Shadow className="-bottom-2 left-4 right-4" />
        <ToyCar body="#5b4cff" shade="#3a2fb8" />
      </Float>

      {/* Golf ball on a tee — indoor sports */}
      <Float delay={0.3} amp={7} className="absolute left-[78px] top-[318px] w-[78px]">
        <Shadow className="-bottom-1 left-3 right-3" />
        <div
          className="relative mx-auto h-[62px] w-[62px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 34% 30%, #fff 0 18%, transparent 19%), radial-gradient(rgba(150,150,180,.35) 1.4px, transparent 1.6px) 0 0/7px 7px, radial-gradient(circle at 35% 30%, #ffffff, #e6e6f0 60%, #b9b9cc)",
            boxShadow: "inset -6px -8px 14px rgba(80,70,120,.25), 0 10px 18px -8px rgba(40,30,80,.4)",
          }}
        />
        <svg viewBox="0 0 40 46" className="mx-auto -mt-1 h-[46px] w-[40px]">
          <path d="M6 2h28l-8 10h-12Z" fill="#ff3d9a" />
          <path d="M16 12h8l-2 32h-4Z" fill="#ff3d9a" />
          <path d="M16 12h4l-1 32h-1Z" fill="#fff" opacity=".35" />
        </svg>
      </Float>

      {/* Sparkle accents in brand colours */}
      <Sparkle className="absolute left-[40px] top-[90px] h-9 w-9" color="#a960ee" />
      <Sparkle className="absolute left-[600px] top-[40px] h-7 w-7" color="#ff6a3d" />
      <Sparkle className="absolute left-[470px] top-[440px] h-6 w-6" color="#6ea8ff" />
    </div>
  );
}

function Float({ children, className = "", delay = 0, amp = 6 }: { children: ReactNode; className?: string; delay?: number; amp?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -amp, 0] }}
      transition={
        reduce
          ? { duration: 0.6, delay }
          : { opacity: { duration: 0.9, delay: 0.2 + delay * 0.4 }, y: { duration: 5 + amp * 0.2, delay, repeat: Infinity, ease: "easeInOut" } }
      }
    >
      {children}
    </motion.div>
  );
}

function Shadow({ className = "" }: { className?: string }) {
  return <span className={`absolute h-3 rounded-[50%] bg-[#2a1f5c]/30 blur-[6px] ${className}`} />;
}

function Sparkle({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <path d="M20 2c1.5 10 4 13.5 18 18-14 4.5-16.5 8-18 18-1.5-10-4-13.5-18-18 14-4.5 16.5-8 18-18Z" fill={color} opacity=".85" />
    </svg>
  );
}

/** Rounded, toy-like car in side view. */
function ToyCar({ body, shade, flat = false }: { body: string; shade: string; flat?: boolean }) {
  return (
    <svg viewBox="0 0 200 92" className="relative w-full">
      <path d="M14 62c0-10 6-15 18-17l26-20c6-5 12-7 22-7h40c10 0 16 3 23 9l17 16c18 2 28 8 28 19v8c0 4-3 6-6 6H20c-4 0-6-2-6-6Z" fill={body} />
      {!flat && <path d="M14 66c0 4 2 8 6 8h160c3 0 6-2 6-6v-2Z" fill={shade} opacity=".55" />}
      <path d="M64 30c5-4 10-6 18-6h16v20H52Zm42-6h14c8 0 12 2 17 7l12 13h-43Z" fill="#dfe8ff" />
      {!flat && <path d="M66 31c4-3 8-4 13-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />}
      <circle cx="54" cy="74" r="15" fill="#16161d" />
      <circle cx="54" cy="74" r="6" fill="#c9cede" />
      <circle cx="150" cy="74" r="15" fill="#16161d" />
      <circle cx="150" cy="74" r="6" fill="#c9cede" />
      <rect x="176" y="54" width="10" height="6" rx="3" fill="#fff4d6" />
    </svg>
  );
}
