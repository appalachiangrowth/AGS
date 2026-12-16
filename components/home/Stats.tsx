import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="relative isolate overflow-hidden bg-ink py-28 text-white md:py-32">
      <div aria-hidden className="absolute -left-40 top-0 -z-10 h-[480px] w-[480px] rounded-full bg-brand/30 blur-[120px]" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-pink/20 blur-[120px]" />
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-white/50">By the numbers</p>
          <h2 id="stats-title" className="display mt-4 text-[clamp(34px,4.4vw,60px)]">
            Steady climbs, <span className="text-gradient">real results.</span>
          </h2>
        </Reveal>
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-white/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-ink p-8 md:p-10">
              <dt className="text-sm text-white/55">{s.label}</dt>
              <dd className="mt-3 text-[clamp(40px,5vw,68px)] font-semibold leading-none tracking-[-0.04em]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
        {/* TODO: stats above are placeholders — replace in lib/content.ts */}
      </div>
    </section>
  );
}
