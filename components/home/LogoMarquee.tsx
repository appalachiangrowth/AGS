import { marquee } from "@/lib/content";
import { LogoMark } from "@/components/ui/Logo";

/** Infinite brand strip. Duplicated list + translate(-50%) gives a seamless loop. */
export function LogoMarquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative border-y border-line/80 bg-white/60 backdrop-blur-sm">
      <div className="container-x flex items-center gap-8 py-5">
        <p className="hidden shrink-0 text-sm text-ink-soft md:block">
          Brands we build
          <br />
          and grow
        </p>
        <div className="group relative flex-1 overflow-hidden mask-fade-x">
          <ul className="flex w-max animate-marquee items-center gap-14 group-hover:[animation-play-state:paused]">
            {row.map((name, i) => (
              <li key={`${name}-${i}`} aria-hidden={i >= marquee.length} className="flex shrink-0 items-center gap-2.5 text-[16px] font-semibold tracking-[-0.01em] text-ink/60 transition-colors hover:text-ink">
                {/* TODO: replace with real client logo SVGs */}
                <LogoMark className="h-5 w-5 opacity-70 grayscale" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
