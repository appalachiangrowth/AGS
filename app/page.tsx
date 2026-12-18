import { Hero } from "@/components/home/Hero";
import { ProductStack } from "@/components/home/ProductStack";
import { ScrollStory } from "@/components/home/ScrollStory";
import { GrowthStack } from "@/components/home/GrowthStack";
import { Ecosystem } from "@/components/home/Ecosystem";
import { ResultsShowcase } from "@/components/home/ResultsShowcase";
import { IndustryBar } from "@/components/home/IndustryBar";
import { Services } from "@/components/home/Services";
import { CaseStudies } from "@/components/home/CaseStudies";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollStory />
      <Stats />
      <GrowthStack />
      <Ecosystem />
      <ResultsShowcase />
      <IndustryBar />
      <ProductStack />
      <Services />
      <CaseStudies />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
