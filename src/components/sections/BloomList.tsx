"use client";

import { useId, useState } from "react";
import { MessageCircleHeart } from "lucide-react";

/**
 * Newsletter, adapted: the shop has no email, so updates go by SMS to a
 * mobile number, with explicit opt-in (PH Data Privacy Act).
 * TODO: persist to Supabase. Right now nothing is stored.
 */
export function BloomList() {
  const id = useId();
  const [joined, setJoined] = useState(false);

  return (
    <section aria-labelledby={`${id}-title`} className="shell py-12">
      <div
        data-reveal
        className="on-deep flex flex-col gap-8 rounded-[2rem] bg-[linear-gradient(100deg,var(--mood-ink),var(--mood-deep))] p-7 text-on-deep shadow-lift md:p-10 lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex items-start gap-5">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-on-deep/15">
            <MessageCircleHeart aria-hidden strokeWidth={1.5} className="size-7" />
          </span>
          <div>
            <h2 id={`${id}-title`} className="font-display text-3xl font-medium leading-tight sm:text-4xl">
              Join our <em className="italic text-mood-glow">Bloom List</em>
            </h2>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-on-deep-muted">
              New moods, seasonal drops and occasion reminders, sent by text. No email needed.
            </p>
          </div>
        </div>

        {joined ? (
          <p role="status" className="rounded-2xl bg-on-deep/10 px-6 py-5 text-sm font-medium lg:max-w-md">
            You&rsquo;re on the Bloom List! Watch for a text from us.
          </p>
        ) : (
          <form
            className="w-full lg:max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
          >
            <label htmlFor={`${id}-phone`} className="sr-only">
              Mobile number
            </label>
            <div className="flex items-center rounded-full bg-white p-1.5 text-fg focus-within:ring-2 focus-within:ring-mood-glow">
              <span aria-hidden className="pl-4 pr-1 text-sm font-semibold text-fg-muted">
                +63
              </span>
              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                pattern="0?9\d{2} ?\d{3} ?\d{4}"
                title="A Philippine mobile number, e.g. 917 123 4567"
                placeholder="9XX XXX XXXX"
                aria-describedby={`${id}-hint`}
                className="min-h-11 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-fg-muted/70"
              />
              <button
                type="submit"
                className="min-h-11 rounded-full bg-mood-deep px-6 text-sm font-semibold text-white transition-colors hover:bg-mood-ink"
              >
                Join
              </button>
            </div>
            <p id={`${id}-hint`} className="sr-only">
              Philippine mobile number, for example 917 123 4567.
            </p>
            <label className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-on-deep-muted">
              <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[var(--mood-glow)]" />
              I agree to receive SMS updates from Vermillion Blooms and can opt out anytime.
            </label>
          </form>
        )}
      </div>
    </section>
  );
}
