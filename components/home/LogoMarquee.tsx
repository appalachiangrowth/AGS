import { marquee } from "@/lib/content";

/** Infinite logo strip. Duplicated list + translate(-50%) gives a seamless loop. */
export function LogoMarquee() {
  const row = [...marquee, ...marquee, ...marquee, ...marquee];
  const half = marquee.length * 2;
  return (
    <div className="relative border-y border-line/80 bg-white/60 backdrop-blur-sm">
      <div className="container-x flex items-center gap-8 py-4">
        <p className="hidden shrink-0 text-sm text-ink-soft md:block">
          Brands we build
          <br />
          and grow
        </p>
        <div className="group relative flex-1 overflow-hidden mask-fade-x">
          <ul className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused] max-sm:gap-11">
            {row.map((logo, i) => (
              <li key={`${logo.name}-${i}`} aria-hidden={i >= marquee.length} className="flex h-16 shrink-0 items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={i < marquee.length ? logo.name : ""}
                  width={logo.w}
                  height={logo.h}
                  loading={i < half ? "eager" : "lazy"}
                  draggable={false}
                  style={{ height: logo.display }}
                  className="w-auto select-none opacity-90 transition-[opacity,transform] duration-300 hover:scale-105 hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
