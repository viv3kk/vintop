import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ThemeWidget from "./components/ThemeWidget";
import ScrollFX from "./components/ScrollFX";
import Hero from "./components/sections/Hero";
import IndustriesBand from "./components/sections/IndustriesBand";
import Timeline from "./components/sections/Timeline";
import Categories from "./components/sections/Categories";
import SpecSpotlight from "./components/sections/SpecSpotlight";
import ProcessLine from "./components/sections/ProcessLine";
import ContractMfg from "./components/sections/ContractMfg";
import Enquiry from "./components/sections/Enquiry";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <IndustriesBand />
        <Categories />
        <SpecSpotlight />
        <ProcessLine />
        <Timeline />
        <ContractMfg />
        <Enquiry />
      </main>
      <SiteFooter />
      <ThemeWidget />
      <ScrollFX />
    </div>
  );
}
