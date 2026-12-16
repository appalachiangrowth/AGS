"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AutomotiveMock, RugsMock, SportsMock, TabibistanMock } from "./ProductMockups";

const preview = { automotive: AutomotiveMock, tabibistan: TabibistanMock, sports: SportsMock, rugs: RugsMock };

/** Horizontal, snap-scrolling carousel. Drag with the mouse, swipe on touch, or use the arrows. */
export function CaseStudies() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 460), behavior: "smooth" });
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down || !track.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) {
      drag.current.moved = true;
      setDragging(true);
    }
    track.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    setDragging(false);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden bg-white py-28 md:py-36">
      <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading eyebrow="Selected work" title={<span id="work-title">Built by us. <span className="text-ink-soft">Growing every day.</span></span>} />
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous project" className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white transition-colors hover:border-ink">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next project" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-brand">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className={`no-scrollbar mt-14 flex gap-5 overflow-x-auto px-5 pb-6 md:px-8 xl:px-[max(40px,calc((100vw_-_1280px)/2_+_40px))] ${dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory"}`}
      >
        {caseStudies.map((c) => {
          const Mock = preview[c.product];
          return (
            <a key={c.client} href="#work" draggable={false} className="group w-[82vw] shrink-0 snap-start sm:w-[440px]">
              <div className="relative h-[330px] overflow-hidden rounded-[28px] p-7" style={{ background: `linear-gradient(150deg, ${c.accent}22, ${c.accent}55)` }}>
                {/* TODO: replace mockup with a real screenshot of the project */}
                <div className="pointer-events-none origin-top-left scale-[.82] transition-transform duration-700 group-hover:scale-[.86]">
                  <Mock />
                </div>
                <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4 px-1">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{c.client}</h3>
                  <p className="mt-1 text-ink-soft">{c.type}</p>
                </div>
                <p className="mt-1 shrink-0 rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink-soft">{c.result}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
