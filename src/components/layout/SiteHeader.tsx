"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useCart } from "@/components/providers/CartProvider";
import { NAV_LINKS } from "@/lib/site";

const iconButton =
  "relative grid size-11 place-items-center rounded-full text-fg transition-colors hover:bg-tint hover:text-mood-ink";

export function SiteHeader() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close native dialogs if Next's <Activity> hides this route.
  useLayoutEffect(() => {
    const menu = menuRef.current;
    const search = searchRef.current;
    return () => {
      menu?.close();
      search?.close();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-surface/90 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled ? "border-line shadow-soft" : "border-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" aria-label="Vermillion Blooms, home" className="shrink-0 rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={i === 0 ? "page" : undefined}
                  className="relative py-2 text-fg transition-colors hover:text-mood-ink aria-[current=page]:text-mood-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-mood-ink after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" className={iconButton} aria-label="Search" onClick={() => searchRef.current?.showModal()}>
            <Search aria-hidden className="size-5" />
          </button>
          <a href="#cart" className={iconButton} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <ShoppingBag aria-hidden className="size-5" />
            {count > 0 && (
              <span
                aria-hidden
                className="absolute top-1 right-0.5 grid min-w-5 place-items-center rounded-full bg-mood-ink px-1 text-[0.65rem] font-bold leading-5 text-white"
              >
                {count > 99 ? "99+" : count}
              </span>
            )}
          </a>
          <button
            type="button"
            className={`${iconButton} lg:hidden`}
            aria-label="Open menu"
            onClick={() => menuRef.current?.showModal()}
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu: native <dialog> traps focus and closes on Esc. */}
      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,86vw)] bg-surface p-0 text-fg shadow-lift backdrop:bg-mood-deep/40 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && menuRef.current?.close()}
      >
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" className={iconButton} aria-label="Close menu" onClick={() => menuRef.current?.close()}>
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => menuRef.current?.close()}
                    className="block rounded-xl px-3 py-3 font-display text-3xl text-fg transition-colors hover:bg-tint hover:text-mood-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>

      {/* Search: UI only for now; results page comes with the shop. */}
      <dialog
        ref={searchRef}
        aria-label="Search bouquets"
        className="mx-auto mt-24 w-[min(36rem,92vw)] rounded-3xl bg-surface p-0 text-fg shadow-lift backdrop:bg-mood-deep/40 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && searchRef.current?.close()}
      >
        <form
          role="search"
          className="flex items-center gap-2 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            searchRef.current?.close();
            document.getElementById("bouquets")?.scrollIntoView();
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search bouquets
          </label>
          <Search aria-hidden className="ml-3 size-5 shrink-0 text-fg-muted" />
          <input
            id="site-search"
            type="search"
            name="q"
            autoFocus
            placeholder="Roses, peonies, birthday…"
            className="min-h-11 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-fg-muted"
          />
          <button type="button" className={iconButton} aria-label="Close search" onClick={() => searchRef.current?.close()}>
            <X aria-hidden className="size-5" />
          </button>
        </form>
      </dialog>
    </header>
  );
}
