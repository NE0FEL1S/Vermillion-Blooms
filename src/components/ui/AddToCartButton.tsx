"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { buttonClass } from "./Button";

export function AddToCartButton({ id, name }: { id: string; name: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      aria-label={`Add ${name} to cart`}
      onClick={() => {
        add(id, name);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1600);
      }}
      className={buttonClass("primary", "w-full max-w-[11rem]")}
    >
      {added ? (
        <>
          <Check aria-hidden className="size-4" /> Added
        </>
      ) : (
        "Add to Cart"
      )}
    </button>
  );
}
