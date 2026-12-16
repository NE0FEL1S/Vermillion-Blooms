import { BouquetCard } from "@/components/ui/BouquetCard";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOUQUETS } from "@/lib/catalog";

export function PopularBouquets() {
  return (
    <section id="bouquets" aria-labelledby="bouquets-title" className="shell pt-24 pb-8">
      <SectionHeading
        id="bouquets-title"
        before="Our Popular"
        accent="Bouquets"
        subtitle="Hand-picked, hand-tied, and ready to say what words can't."
      />
      <div data-reveal className="mt-12">
        <Carousel label="Popular bouquets">
          {BOUQUETS.map((b) => (
            <BouquetCard key={b.id} bouquet={b} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
