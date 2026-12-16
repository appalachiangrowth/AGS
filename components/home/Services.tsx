import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductIcon } from "@/components/layout/ProductIcon";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-mist py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title={<span id="services-title">Everything you need to grow — <span className="text-ink-soft">under one roof.</span></span>}
          sub="SEO, marketing, websites and AI agents — the same team that builds our own platforms builds yours, working as one."
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08}>
              <article id={s.key} className="glow-card group flex h-full flex-col rounded-[28px] border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <ProductIcon k={s.key} size="lg" />
                <h3 className="mt-7 text-[22px] font-semibold leading-tight tracking-[-0.025em] text-ink xl:min-h-[2.5em]">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.body}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[15px] text-ink">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10">
                        <Check className="h-3 w-3 text-brand" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className="mt-auto inline-flex items-center gap-1.5 pt-8 font-medium text-brand">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
