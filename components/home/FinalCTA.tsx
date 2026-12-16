import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GradientRibbon } from "./GradientRibbon";

export function FinalCTA() {
  return (
    <section id="pricing" aria-labelledby="cta-title" className="bg-white pb-28 md:pb-36">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[36px] bg-[#0b0d2e] px-8 py-20 text-white md:px-16 md:py-28">
            <GradientRibbon idPrefix="cta" className="absolute inset-y-0 right-0 -z-10 w-full opacity-90 [mask-image:linear-gradient(100deg,transparent_25%,#000_70%)]" />
            <div className="max-w-2xl">
              <p className="eyebrow text-white/60">Let&apos;s build what&apos;s next</p>
              <h2 id="cta-title" className="display mt-5 text-[clamp(44px,6vw,88px)]">Ready to grow?</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
                Tell us where you want your business to be in a year. We&apos;ll show you the plan — websites, SEO, software and the numbers behind it.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="#contact" variant="light" arrow size="lg">
                  Get started
                </Button>
                <Button href="#contact" variant="outline" size="lg" className="!border-white/30 !bg-white/5 !text-white hover:!bg-white/10">
                  Talk to sales
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
