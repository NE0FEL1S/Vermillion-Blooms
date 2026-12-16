"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { AddToCartButton } from "@/components/ui/AddToCartButton";
import { formatPHP } from "@/lib/format";
import type { Callout, CloseUp } from "./hero-callouts";

/*
 * The labelled close-up over a hero bouquet: white leader lines with an elbow
 * (straight up/down then across, or a 45° angle) from a dot on each part to a
 * plain text label in the scene's colour, beside the bouquet. Lines draw from
 * the dot outwards, then labels fade in, one after another. The box is
 * measured so the lines are drawn in real pixels.
 * Phones have no room beside the bouquet, so they get numbered dots on it and
 * the numbered list in a bottom sheet (CloseUpSheet, rendered by the hero).
 */

interface Props {
  closeUp: CloseUp;
  open: boolean;
  product: { id: string; name: string; price: number };
}

type Stop = Callout & { price?: boolean };

export function BouquetCloseUp({ closeUp, open, product }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0, wide: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    // offsetWidth/Height ignore the close-up zoom (a transform), so lines stay true.
    const update = () => setBox({ w: el.offsetWidth, h: el.offsetHeight, wide: mq.matches });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    mq.addEventListener("change", update);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  const { w, h, wide } = box;
  const stops: Stop[] = [
    ...closeUp.parts,
    { label: "", value: "", ...closeUp.stems, side: "left", price: true },
  ];
  // Where lines end: outside the bouquet, where the labels sit.
  const lx = -0.14 * w;
  const rx = 1.14 * w;

  const path = (s: Stop) => {
    const x = (s.x / 100) * w;
    const y = (s.y / 100) * h;
    const ly = (s.ly / 100) * h;
    const end = s.side === "left" ? lx : rx;
    const rise = Math.abs(ly - y);
    if (rise < 2) return `M${x},${y} L${end},${y}`;
    if (s.bend === "diag") {
      const kx = s.side === "left" ? Math.max(x - rise, end + 12) : Math.min(x + rise, end - 12);
      return `M${x},${y} L${kx},${ly} L${end},${ly}`;
    }
    return `M${x},${y} L${x},${ly} L${end},${ly}`;
  };

  const delay = (i: number, base: number) => ({ transitionDelay: open ? `${base + i * 90}ms` : "0ms" });
  const halo = "[text-shadow:0_0_12px_var(--hero-bg),0_0_3px_var(--hero-bg)]";

  const fade = `transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`;

  if (w > 0 && !wide) {
    return (
      <div ref={ref} id="bouquet-close-up" className="pointer-events-none absolute inset-0" aria-hidden inert={!open}>
        {closeUp.parts.map((s, i) => (
          <span
            key={i}
            className={`absolute grid size-5 -translate-1/2 place-items-center rounded-full bg-white text-[0.65rem] font-bold text-mood-deep shadow-[0_0_0_4px_rgb(255_255_255/0.3),0_1px_4px_rgb(0_0_0/0.3)] ${fade}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, ...delay(i, 0) }}
          >
            {i + 1}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id="bouquet-close-up"
      className="pointer-events-none absolute inset-0"
      aria-hidden={!open}
      inert={!open}
    >
      {w > 0 && (
        <>
          <svg
            aria-hidden
            width={w}
            height={h}
            className="absolute top-0 left-0 overflow-visible [filter:drop-shadow(0_0_2px_rgb(0_0_0/0.3))]"
          >
            {stops.map((s, i) => (
              <g key={i}>
                <path
                  d={path(s)}
                  pathLength={1}
                  fill="none"
                  stroke="white"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1 1"
                  strokeDashoffset={open ? 0 : 1}
                  className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
                  style={delay(i, 60)}
                />
                <g className={`transition-opacity duration-300 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`} style={delay(i, 0)}>
                  <circle cx={(s.x / 100) * w} cy={(s.y / 100) * h} r={7} fill="white" fillOpacity={0.3} />
                  <circle cx={(s.x / 100) * w} cy={(s.y / 100) * h} r={3.5} fill="white" />
                </g>
              </g>
            ))}
          </svg>

          {stops.map((s, i) => {
            const left = s.side === "left";
            const top = (s.ly / 100) * h;
            const place: React.CSSProperties = left
              ? { top, right: w - lx + 12, transform: "translateY(-50%)", textAlign: "right" }
              : { top, left: rx + 12, transform: "translateY(-50%)" };
            return (
              <div
                key={i}
                className={`absolute transition-opacity duration-500 ease-out motion-reduce:transition-none ${halo} ${open ? "opacity-100" : "opacity-0"}`}
                style={{ ...place, ...delay(i, 420) }}
              >
                {s.price ? (
                  <div className={`flex items-center gap-3 ${left ? "flex-row-reverse" : ""}`}>
                    <div>
                      <p className="font-display text-xl leading-tight whitespace-nowrap">{product.name}</p>
                      <p className="text-sm font-semibold whitespace-nowrap">{formatPHP(product.price)}</p>
                    </div>
                    <span className="pointer-events-auto [text-shadow:none]">
                      <AddToCartButton id={product.id} name={product.name} className="min-h-9 px-4 text-xs whitespace-nowrap" />
                    </span>
                  </div>
                ) : (
                  <>
                    <p className="text-[0.6rem] font-semibold tracking-[0.24em] whitespace-nowrap uppercase opacity-75">{s.label}</p>
                    <p className="font-display text-lg leading-snug whitespace-nowrap">{s.value}</p>
                  </>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

/*
 * Phones: the close-up's parts in a sheet that rises from the bottom of the
 * hero, solid so nothing shows through. Numbers match the dots on the bouquet.
 */
export function CloseUpSheet({
  closeUp,
  open,
  product,
  onClose,
}: Props & { onClose: () => void }) {
  const fade = `transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`;
  return (
    <div
      id="bouquet-close-up-sheet"
      data-closeup
      role="region"
      aria-label={`Inside ${product.name}`}
      aria-hidden={!open}
      inert={!open}
      className={`absolute inset-x-0 bottom-0 z-[6] rounded-t-[1.75rem] bg-hero-bg px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_-12px_rgb(0_0_0/0.35)] ring-1 ring-white/25 transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
        open ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <span aria-hidden className="mx-auto block h-1 w-10 rounded-full bg-current opacity-25" />
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.6rem] font-semibold tracking-[0.24em] text-hero-muted uppercase">Inside the bouquet</p>
          <p className="mt-0.5 font-display text-2xl leading-tight">{product.name}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the close-up"
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <ol className="mt-3 space-y-2">
        {closeUp.parts.map((s, i) => (
          <li
            key={i}
            className={`grid grid-cols-[1.25rem_1fr] items-baseline gap-x-3 ${fade}`}
            style={{ transitionDelay: open ? `${200 + i * 60}ms` : "0ms" }}
          >
            <span className="grid size-5 translate-y-1 place-items-center rounded-full bg-white text-[0.65rem] font-bold text-mood-deep">
              {i + 1}
            </span>
            <span className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="text-[0.6rem] font-semibold tracking-[0.2em] text-hero-muted uppercase">{s.label}</span>
              <span className="font-display text-lg leading-tight">{s.value}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-current/15 pt-4">
        <p className="text-lg font-semibold">{formatPHP(product.price)}</p>
        <AddToCartButton id={product.id} name={product.name} className="min-h-11 px-6 text-sm whitespace-nowrap" />
      </div>
    </div>
  );
}
