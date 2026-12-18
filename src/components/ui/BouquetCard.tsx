import Image from "next/image";
import type { Bouquet } from "@/lib/catalog";
import { formatPHP } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function BouquetCard({ bouquet }: { bouquet: Bouquet }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.5rem] bg-white p-2.5 shadow-soft ring-1 ring-line transition-shadow duration-500 hover:shadow-lift">
      {/* Cut-out bouquet on a soft blush tile. */}
      <div className="relative aspect-square overflow-hidden rounded-[1.1rem] bg-[radial-gradient(circle_at_50%_40%,#fff_0%,var(--mood-light)_85%)]">
        {bouquet.image ? (
          <Image
            src={bouquet.image}
            alt={bouquet.alt}
            fill
            sizes="(min-width: 1024px) 15rem, (min-width: 640px) 38vw, 70vw"
            className="object-contain p-4 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <PhotoPlaceholder label={bouquet.alt} />
        )}
      </div>
      <div className="flex flex-1 flex-col items-center px-2 pt-3 pb-1.5 text-center">
        <h3 className="font-display text-xl font-medium leading-tight text-fg">{bouquet.name}</h3>
        <p className="mt-0.5 text-xs text-fg-muted">{bouquet.detail}</p>
        <p className="mt-1.5 font-bold text-mood-ink tabular-nums">{formatPHP(bouquet.price)}</p>
        <div className="mt-auto flex w-full justify-center pt-3">
          <AddToCartButton id={bouquet.id} name={bouquet.name} className="w-full max-w-[10rem] min-h-10" />
        </div>
      </div>
    </article>
  );
}
