import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ThemeWidget from "./components/ThemeWidget";
import ScrollFX from "./components/ScrollFX";
import Hero from "./components/sections/Hero";
import IndustriesBand from "./components/sections/IndustriesBand";
import Timeline from "./components/sections/Timeline";
import Categories from "./components/sections/Categories";
import SpecSpotlight from "./components/sections/SpecSpotlight";
import MakerSelector from "./components/sections/MakerSelector";
import ProcessLine from "./components/sections/ProcessLine";
import ContractMfg from "./components/sections/ContractMfg";
import TrustBand from "./components/sections/TrustBand";
import FinalCta from "./components/sections/FinalCta";
import Enquiry from "./components/sections/Enquiry";

/*
  One continuous story:
  ingredient (hero) → history (heritage) → range (conveyor + specs) →
  you (selector) → manufacturing (walk the line) → partnership (contract)
  → trust → the finished product and the ask.
*/

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <IndustriesBand />
        <Timeline />
        <Categories />
        <SpecSpotlight />
        <MakerSelector />
        <ProcessLine />
        <ContractMfg />
        <TrustBand />
        <FinalCta />
        <Enquiry />
      </main>
      <SiteFooter />
      <ThemeWidget />
      <ScrollFX />
    </div>
  );
}
