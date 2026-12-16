import Image from "next/image";
import type { Bouquet } from "@/lib/catalog";
import { formatPHP } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function BouquetCard({ bouquet }: { bouquet: Bouquet }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] bg-white p-3 shadow-soft ring-1 ring-line transition-shadow duration-500 hover:shadow-lift">
      {/* `isolate` + multiply lets the photos' grey studio backdrop pick up the mood tint. */}
      <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-tint">
        {bouquet.image ? (
          <Image
            src={bouquet.image}
            alt={bouquet.alt}
            fill
            sizes="(min-width: 1024px) 18rem, (min-width: 640px) 42vw, 78vw"
            className="object-cover mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <PhotoPlaceholder label={bouquet.alt} />
        )}
      </div>
      <div className="flex flex-1 flex-col items-center px-2 pt-4 pb-2 text-center">
        <h3 className="font-display text-2xl font-medium leading-tight text-fg">{bouquet.name}</h3>
        <p className="mt-1 text-xs text-fg-muted">{bouquet.detail}</p>
        <p className="mt-2 text-lg font-bold text-mood-ink">{formatPHP(bouquet.price)}</p>
        <div className="mt-auto flex w-full justify-center pt-4">
          <AddToCartButton id={bouquet.id} name={bouquet.name} />
        </div>
      </div>
    </article>
  );
}
