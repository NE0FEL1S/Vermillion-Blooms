import { Hero } from "@/components/hero/Hero";
import { PetalSpill } from "@/components/hero/PetalSpill";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RevealController } from "@/components/motion/RevealController";
import { About } from "@/components/sections/About";
import { BloomList } from "@/components/sections/BloomList";
import { BringBeautyHome } from "@/components/sections/BringBeautyHome";
import { Journal } from "@/components/sections/Journal";
import { PopularBouquets } from "@/components/sections/PopularBouquets";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <PetalSpill />
        <TrustStrip />
        <PopularBouquets />
        <PromoBanner />
        <WhyChooseUs />
        <BloomList />
        <Services />
        <About />
        <Reviews />
        <Journal />
        <BringBeautyHome />
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
