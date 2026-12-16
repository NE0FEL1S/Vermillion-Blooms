import { Hero } from "@/components/hero/Hero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageRoses } from "@/components/layout/PageRoses";
import { SiteHeader } from "@/components/layout/SiteHeader";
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
      <SiteHeader />
      <main id="main">
        <Hero />
        {/* Everything below the hero sits on the blush page, with roses at its edges. */}
        {/* No isolate here: the roses multiply-blend into the page backdrop. */}
        <div className="relative">
          <PageRoses />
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
        </div>
      </main>
      <SiteFooter />
      <RevealController />
    </>
  );
}
