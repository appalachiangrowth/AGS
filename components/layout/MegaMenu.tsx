"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductIcon } from "./ProductIcon";

type Item = { label: string; desc: string; href: string; key: string };

export function MegaMenu({ open, items, title, footer, id, footerLink = { label: "Talk to us →", href: "#contact" } }: { open: boolean; items: Item[]; title: string; footer: string; id: string; footerLink?: { label: string; href: string } }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          role="menu"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: "-50%" }}
          className="absolute left-1/2 top-full z-50 w-[640px] pt-3"
        >
          <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
            <p className="eyebrow px-6 pt-5 text-ink-soft">{title}</p>
            <div className={`grid gap-1 p-3 ${items.length > 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              {items.map((it) => (
                <Link
                  key={it.key}
                  href={it.href}
                  role="menuitem"
                  className="group flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-mist focus-visible:bg-mist"
                >
                  <ProductIcon k={it.key} />
                  <span>
                    <span className="flex items-center gap-1 font-medium text-ink">
                      {it.label}
                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{it.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-line bg-mist px-6 py-3.5 text-sm">
              <span className="text-ink-soft">{footer}</span>
              <Link href={footerLink.href} className="font-medium text-brand hover:underline">
                {footerLink.label}
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
