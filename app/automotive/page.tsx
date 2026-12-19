import type { Metadata } from "next";
import { AutoHero } from "@/components/automotive/AutoHero";
import { Sprawl } from "@/components/automotive/Sprawl";
import { Integrations } from "@/components/automotive/Integrations";
import { WhyAGS } from "@/components/automotive/WhyAGS";
import { TourVideo } from "@/components/automotive/TourVideo";
import { Walkthrough } from "@/components/automotive/Walkthrough";

export const metadata: Metadata = {
  title: "AGS Automotive — The all-in-one dealership platform",
  description:
    "Dealer websites and SEO, inventory with VIN decode and AI Quick Add, a built-in CRM, visitor intelligence, CarGurus syndication, Facebook automation, deals and state forms, and a multi-dealership admin, in one platform.",
};

/**
 * AGS Automotive product page: hero, everything a dealership needs, integrations, why AGS,
 * the guided explainer tour and the 4K product walkthrough. The site footer follows.
 */
export default function AutomotivePage() {
  return (
    <>
      <AutoHero />
      <Sprawl />
      <Integrations />
      <WhyAGS />
      <TourVideo />
      <Walkthrough />
    </>
  );
}
