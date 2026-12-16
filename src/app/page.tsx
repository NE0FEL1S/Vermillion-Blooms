import { HeroStub } from "@/components/hero/HeroStub";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TopBar } from "@/components/layout/TopBar";
import { RevealController } from "@/components/motion/RevealController";
import { About } from "@/components/sections/About";
import { BloomList } from "@/components/sections/BloomList";
import { BringBeautyHome } from "@/components/sections/BringBeautyHome";
import { Journal } from "@/components/sections/Journal";
import { MoodCta } from "@/components/sections/MoodCta";
import { PopularBouquets } from "@/components/sections/PopularBouquets";
import { PromoBanner } from "@/components/sections/PromoBanner";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main id="main">
        <HeroStub />
        <MoodCta />
        <TrustStrip />
        <PopularBouquets />
        <PromoBanner />
        <WhyChooseUs />
        <Services />
        <About />
        <Reviews />
        <Journal />
        <BringBeautyHome />
        <BloomList />
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
