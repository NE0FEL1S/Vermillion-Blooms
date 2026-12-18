"use client";

import { useId, useState } from "react";
import { Mail } from "lucide-react";

/**
 * Newsletter by email. Not automated: the studio writes to the list by hand
 * now and then. Explicit opt-in (PH Data Privacy Act).
 * TODO: persist to Supabase. Right now nothing is stored.
 */
export function BloomList() {
  const id = useId();
  const [joined, setJoined] = useState(false);

  return (
    <section aria-labelledby={`${id}-title`} className="shell py-6">
      <div
        data-reveal
        className="on-deep relative flex flex-col gap-6 overflow-hidden rounded-[1.75rem] bg-[radial-gradient(40rem_18rem_at_100%_0%,color-mix(in_srgb,var(--mood-glow)_16%,transparent),transparent_70%),linear-gradient(100deg,var(--mood-ink),var(--mood-dark))] px-6 py-7 text-on-deep shadow-soft sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-8"
      >
        <div className="flex items-center gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-on-deep/15 ring-1 ring-on-deep/25">
            <Mail aria-hidden strokeWidth={1.5} className="size-6" />
          </span>
          <div>
            <h2 id={`${id}-title`} className="font-display text-[1.75rem] leading-tight font-medium sm:text-3xl">
              Join our <em className="text-mood-glow italic">Bloom List</em>
            </h2>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-on-deep/90">
              Seasonal blooms and little offers, written by our florists now and then.
            </p>
          </div>
        </div>

        {joined ? (
          <p role="status" className="rounded-2xl bg-on-deep/15 px-6 py-5 text-sm font-medium lg:w-full lg:max-w-md">
            You&rsquo;re on the Bloom List! Watch your inbox for a note from us.
          </p>
        ) : (
          <form
            className="w-full lg:max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
          >
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div className="flex items-center rounded-full bg-white p-1.5 text-fg shadow-[0_10px_30px_-14px_rgb(0_0_0/0.5)] focus-within:ring-2 focus-within:ring-mood-glow">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Your email address"
                className="min-h-11 min-w-0 flex-1 bg-transparent pl-4 pr-2 text-base outline-none placeholder:text-fg-muted/70"
              />
              <button
                type="submit"
                className="min-h-11 shrink-0 rounded-full bg-mood-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-mood-ink"
              >
                Subscribe
              </button>
            </div>
            <label className="mt-3 flex items-start gap-2.5 pl-1 text-xs leading-relaxed text-on-deep">
              <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[var(--mood-glow)]" />
              I agree to receive emails from Vermillion Blooms and can unsubscribe anytime.
            </label>
          </form>
        )}
      </div>
    </section>
  );
}
