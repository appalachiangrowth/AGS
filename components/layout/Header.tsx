"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MegaMenu } from "./MegaMenu";
import { ProductIcon } from "./ProductIcon";

type MenuKey = "products" | "services" | "clients" | null;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (k: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  const menus = [
    { key: "products" as const, label: "Products", items: nav.products, title: "Our products", footer: "Two platforms we build and run ourselves.", footerLink: undefined },
    { key: "services" as const, label: "Services", items: nav.services, title: "What we do for clients", footer: "SEO, marketing, websites and AI — under one roof.", footerLink: undefined },
    { key: "clients" as const, label: "Our Clients", items: nav.clients, title: "Client work", footer: "Every project, in one place.", footerLink: { label: "View portfolio →", href: "/portfolio" } },
  ];

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobile ? "is-solid border-b border-line/80 bg-white/80 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <div className="shrink-0">
            <Logo className="h-9 lg:h-8 xl:h-10" />
          </div>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {menus.map((m) => (
              <div key={m.key} className="relative" onMouseEnter={() => enter(m.key)} onMouseLeave={leave}>
                <button
                  type="button"
                  aria-expanded={open === m.key}
                  aria-controls={`menu-${m.key}`}
                  onClick={() => setOpen(open === m.key ? null : m.key)}
                  onFocus={() => enter(m.key)}
                  className="flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium text-ink/85 transition-colors hover:text-ink xl:px-4"
                >
                  {m.label}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open === m.key ? "rotate-180" : ""}`} />
                </button>
                <MegaMenu id={`menu-${m.key}`} open={open === m.key} items={m.items} title={m.title} footer={m.footer} footerLink={m.footerLink} />
              </div>
            ))}
            {nav.links.map((l) => (
              <Link key={l.label} href={l.href} className={`whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium text-ink/85 transition-colors hover:text-ink xl:px-4 ${l.label === "Company" ? "hidden xl:block" : ""}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Link href={site.dealerLogin} className="whitespace-nowrap px-3 text-[15px] font-medium text-ink/85 hover:text-ink">
              Log in
            </Link>
            <Button href="#contact" variant="outline" size="sm" className="h-10 whitespace-nowrap px-5 max-xl:!hidden">
              Contact sales
            </Button>
            <Button href="#contact" arrow size="sm" className="h-10 whitespace-nowrap px-5">
              Get started
            </Button>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white lg:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[var(--header-h)] z-40 overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col py-6">
              {menus.map((m) => (
                <MobileAccordion key={m.key} label={m.label} items={m.items} onNavigate={() => setMobile(false)} />
              ))}
              {nav.links.map((l) => (
                <Link key={l.label} href={l.href} onClick={() => setMobile(false)} className="border-b border-line py-5 text-xl font-medium">
                  {l.label}
                </Link>
              ))}
              <div className="mt-8 grid gap-3">
                <Button href="#contact" arrow size="lg">
                  Get started
                </Button>
                <Button href="#contact" variant="outline" size="lg">
                  Contact sales
                </Button>
                <Link href={site.dealerLogin} className="py-3 text-center font-medium text-ink-soft">
                  Log in
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileAccordion({ label, items, onNavigate }: { label: string; items: { label: string; desc: string; href: string; key: string }[]; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between py-5 text-xl font-medium">
        {label}
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="grid gap-1 pb-4">
              {items.map((it) => (
                <Link key={it.key} href={it.href} onClick={onNavigate} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-mist">
                  <ProductIcon k={it.key} />
                  <span>
                    <span className="block font-medium">{it.label}</span>
                    <span className="block text-sm text-ink-soft">{it.desc}</span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
