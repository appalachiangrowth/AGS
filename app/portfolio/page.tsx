import type { Metadata } from "next";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { WorkGrid } from "@/components/portfolio/WorkGrid";
import { CaseSpotlights } from "@/components/portfolio/CaseSpotlights";
import { PortfolioOutro } from "@/components/portfolio/PortfolioOutro";

export const metadata: Metadata = {
  title: "Portfolio — Appalachian Growth Solutions",
  description:
    "Our products (AGS Automotive DealerPlatform and Tabibistan), client work for dealerships, venues and online stores, and the SEO, marketing, web and AI services behind them.",
};

/** Shared keyframes for the portfolio visuals. */
const styles = `
  @keyframes pf-col-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
  @keyframes pf-col-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
  .pf-col-up { animation: pf-col-up 40s linear infinite; }
  .pf-col-down { animation: pf-col-down 46s linear infinite; }
  .pf-wall:hover .pf-col-up, .pf-wall:hover .pf-col-down { animation-play-state: paused; }
  @keyframes pf-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .pf-rise { animation: pf-rise .7s cubic-bezier(.22,1,.36,1) both; }
  @keyframes pf-grow { from { transform: scaleY(.15); } to { transform: scaleY(1); } }
  .pf-grow { animation: pf-grow 1.1s cubic-bezier(.22,1,.36,1) both; }
  @keyframes pf-shimmer { 0%,100% { filter: saturate(1) brightness(1); } 50% { filter: saturate(1.2) brightness(1.08); } }
  .pf-shimmer { animation: pf-shimmer 3.5s ease-in-out infinite; }
  @keyframes pf-orb { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(24px,-16px) scale(1.1); } }
  .pf-orb { animation: pf-orb 9s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) {
    .pf-col-up, .pf-col-down, .pf-rise, .pf-grow, .pf-shimmer, .pf-orb { animation: none; }
  }
`;

export default function PortfolioPage() {
  return (
    <>
      <style>{styles}</style>
      <PortfolioHero />
      <WorkGrid />
      <CaseSpotlights />
      <PortfolioOutro />
    </>
  );
}
