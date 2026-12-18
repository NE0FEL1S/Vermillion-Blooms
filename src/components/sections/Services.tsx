import { Briefcase, CalendarClock, Flower, PartyPopper } from "lucide-react";
import { IconFeature } from "@/components/ui/IconFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white">
      <div className="shell py-12">
        <SectionHeading id="services-title" before="Our" accent="Services" subtitle="Flowers for every reason, big or small." />
        <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <IconFeature icon={CalendarClock} title="Same-Day Delivery" text="Order by 2 PM and it arrives today." />
          <IconFeature icon={Flower} title="Custom Arrangements" text="Pick the blooms, colours and wrap." />
          <IconFeature icon={Briefcase} title="Corporate Gifts" text="Client thank-yous, events and office blooms." />
          <IconFeature icon={PartyPopper} title="Special Occasions" text="Birthdays, weddings, debuts and more." />
        </ul>
      </div>
    </section>
  );
}
