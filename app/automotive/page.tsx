import type { Metadata } from "next";
import { AutoHero } from "@/components/automotive/AutoHero";
import { Sprawl } from "@/components/automotive/Sprawl";
import { Integrations } from "@/components/automotive/Integrations";
import { WhyAGS } from "@/components/automotive/WhyAGS";
import { TourVideo } from "@/components/automotive/TourVideo";
import { Modules } from "@/components/automotive/Modules";
import { Included } from "@/components/automotive/Included";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "AGS Automotive — The all-in-one dealership platform",
  description:
    "Dealer websites and SEO, inventory with VIN decode and AI Quick Add, a built-in CRM, visitor intelligence, CarGurus syndication, Facebook automation, deals and state forms, and a multi-dealership admin, in one platform.",
};

/**
 * AGS Automotive product page: hero with the live Visitor Intelligence view, the tool-sprawl story,
 * the guided video tour, every platform module, onboarding and extras, then proof and the call to action.
 */
export default function AutomotivePage() {
  return (
    <>
      <AutoHero />
      <Sprawl />
      <Integrations />
      <WhyAGS />
      <TourVideo />
      <Modules />
      <Included />
      <CaseStudies />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
