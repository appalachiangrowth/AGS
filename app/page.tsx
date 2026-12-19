import { Hero } from "@/components/home/Hero";
import { ScrollStory } from "@/components/home/ScrollStory";
import { GrowthStack } from "@/components/home/GrowthStack";
import { Ecosystem } from "@/components/home/Ecosystem";
import { ResultsShowcase } from "@/components/home/ResultsShowcase";
import { IndustryBar } from "@/components/home/IndustryBar";
import { Stats } from "@/components/home/Stats";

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
    </>
  );
}
