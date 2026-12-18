import { Gem, Gift, HeartHandshake, Clock } from "lucide-react";
import { IconFeature } from "@/components/ui/IconFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="shell py-12 md:py-14">
      <SectionHeading id="why-title" before="Why Choose" accent="Us" after="?" subtitle="Because every feeling deserves the best blooms." />
      <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        <IconFeature icon={Gem} title="Premium Blooms" text="Hand-selected stems, fresh every morning." />
        <IconFeature icon={Gift} title="Elegant Wrapping" text="Satin ribbons and layered paper, mood-matched." />
        <IconFeature icon={Clock} title="On-Time Delivery" text="Right on schedule, anywhere in Metro Cebu." />
        <IconFeature icon={HeartHandshake} title="Made with Care" text="Every bouquet tied by hand, never rushed." />
      </ul>
    </section>
  );
}
