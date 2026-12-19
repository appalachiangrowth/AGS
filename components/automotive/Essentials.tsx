"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Globe, Handshake, Layers, LineChart, MessageSquare, Send } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export const CATEGORIES = [
  {
    Icon: Globe,
    title: "Websites & SEO",
    text: "A fast dealer website on your own domain, with the SEO already handled.",
    features: ["Dealer websites", "Custom domains", "Themes", "Content editor", "SEO tools", "Blog"],
    href: "#walkthrough",
  },
  {
    Icon: Layers,
    title: "Inventory Management",
    text: "Add, decode, photograph and publish every vehicle from one place.",
    features: ["Vehicle management", "VIN decoding", "AI Quick Add", "Photo Studio", "CSV / XML"],
    href: "#walkthrough",
  },
  {
    Icon: MessageSquare,
    title: "CRM & Leads",
    text: "Every inquiry in one inbox, followed all the way to a sale.",
    features: ["Inquiries", "Financing requests", "Trade-in requests", "Lead management"],
    href: "#walkthrough",
  },
  {
    Icon: LineChart,
    title: "Visitor Intelligence",
    text: "See who is shopping, which cars they want and who is ready to buy.",
    features: ["Visitor tracking", "Repeat visitors", "Vehicle demand", "Location insights"],
    href: "#walkthrough",
  },
  {
    Icon: Send,
    title: "Integrations & Publishing",
    text: "Your inventory goes to CarGurus and Facebook without the copy-paste.",
    features: ["CarGurus SFTP feeds", "Facebook Pages", "Marketplace workflows"],
    href: "#walkthrough",
  },
  {
    Icon: Handshake,
    title: "Deals & Operations",
    text: "Paperwork, staff access and business settings, all built in.",
    features: ["Deal paperwork", "Team permissions", "Business settings"],
    href: "#walkthrough",
  },
];

/** "Everything your dealership needs": six feature categories that pop in with their features. */
export function Essentials() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="essentials-title" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div aria-hidden className="absolute left-1/2 top-24 -z-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,#e8efff_0%,transparent_65%)]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-[760px] text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow text-[#2f5bff]"
          >
            One platform
          </motion.p>
          <motion.h2
            id="essentials-title"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
            className="mt-4 text-[clamp(32px,4vw,58px)] font-bold leading-[1.04] tracking-[-0.04em] text-[#0b1033]"
          >
            Everything your dealership needs, <span className="text-gradient">in one place.</span>
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.12 }}
            className="mt-5 text-[17px] leading-relaxed text-[#4a5470]"
          >
            No more separate website builders, CRMs, spreadsheets and CSV uploads. Every tool shares the same live inventory and the same buyers.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ Icon, title, text, features, href }, i) => (
            <motion.article
              key={title}
              initial={reduce ? false : { opacity: 0, scale: 0.82, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 170, damping: 18, delay: (i % 3) * 0.1 + Math.floor(i / 3) * 0.12 }}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#e6ebf3] bg-white/90 p-6 shadow-[0_18px_44px_-30px_rgba(26,31,113,.45)] backdrop-blur transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#cfdcff] hover:shadow-[0_30px_60px_-30px_rgba(47,91,255,.55)] md:p-7"
            >
              <span aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,#2f5bff22,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <motion.span
                initial={reduce ? false : { scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.25 + (i % 3) * 0.1 }}
                className="grid h-14 w-14 place-items-center rounded-[16px] bg-[linear-gradient(135deg,#eef3ff,#dfe8ff)] text-[#2f5bff] transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#2f5bff,#5b45f5)] group-hover:text-white"
              >
                <Icon className="h-6 w-6" strokeWidth={1.9} />
              </motion.span>

              <h3 className="mt-5 text-[20px] font-bold tracking-[-0.02em] text-[#0b1033]">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#5b6480]">{text}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {features.map((f, k) => (
                  <motion.li
                    key={f}
                    initial={reduce ? false : { opacity: 0, scale: 0.6, y: 8 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.45 + (i % 3) * 0.1 + k * 0.07 }}
                    className="flex items-center gap-1.5 rounded-full border border-[#dfe6f7] bg-[#f6f8ff] px-3 py-1.5 text-[13px] font-semibold text-[#2b3456]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#2f5bff]" strokeWidth={3} />
                    {f}
                  </motion.li>
                ))}
              </ul>

              <a href={href} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-semibold text-[#2f5bff]">
                Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
