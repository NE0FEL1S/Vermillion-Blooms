import { BouquetCard } from "@/components/ui/BouquetCard";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOUQUETS } from "@/lib/catalog";

export function PopularBouquets() {
  return (
    <section id="bouquets" aria-labelledby="bouquets-title" className="pt-14 pb-4 md:pt-16">
      <SectionHeading
        id="bouquets-title"
        before="Our Popular"
        accent="Bouquets"
        subtitle="Hand-picked, hand-tied, and ready to say what words can't."
      />
      {/* In the shell, so the cards line up with the cards below; the arrows sit in the gutter. */}
      <div data-reveal className="shell mt-8">
        <Carousel label="Popular bouquets">
          {BOUQUETS.map((b) => (
            <BouquetCard key={b.id} bouquet={b} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
