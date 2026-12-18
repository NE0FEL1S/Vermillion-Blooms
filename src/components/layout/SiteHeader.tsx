"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useCart } from "@/components/providers/CartProvider";
import { useMood } from "@/components/providers/MoodProvider";
import { NAV_LINKS } from "@/lib/site";

const iconButton =
  "relative grid size-11 place-items-center rounded-full text-fg transition-colors hover:bg-tint hover:text-mood-ink";

export function SiteHeader() {
  const { count } = useCart();
  // At the very top of the hero the header is transparent and takes the hero's
  // colours; as soon as the page scrolls it turns solid, so the nav stays
  // readable over the bouquets sliding up beneath it. On the Signature landing
  // scene it is solid white at all times, as in the reference.
  const [atHeroTop, setAtHeroTop] = useState(true);
  const { scene } = useMood();
  const overHero = atHeroTop && scene.id !== "signature";
  const menuRef = useRef<HTMLDialogElement>(null);
  // Search slides out to the left of its icon, inside the header.
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top");
      setAtHeroTop(!!hero && window.scrollY < 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close the native dialog if Next's <Activity> hides this route.
  useLayoutEffect(() => {
    const menu = menuRef.current;
    return () => menu?.close();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        data-header-bar
        className={`border-b transition-[background-color,box-shadow,border-color] duration-500 ${
          overHero
            ? "hero-chrome border-transparent bg-transparent"
            : atHeroTop
              ? "border-line bg-white"
              : "border-line bg-surface/90 shadow-soft backdrop-blur-md"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-5">
          <a
            href="#top"
            aria-label="Vermillion Blooms, home"
            className={`shrink-0 rounded-lg transition-opacity duration-200 ${searchOpen ? "max-sm:pointer-events-none max-sm:opacity-0" : ""}`}
          >
            <Logo />
          </a>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-7 text-sm font-medium">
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
            <div
              className="relative flex items-center"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSearchOpen(false);
              }}
            >
              {/* UI only for now; results come with the shop. Own (page) colours,
                  so it reads over every hero scene. Large screens: it opens in
                  the row, sliding the nav links left. Phones: it slides over the logo. */}
              <form
                id="site-search-form"
                role="search"
                inert={!searchOpen}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                  document.getElementById("bouquets")?.scrollIntoView();
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  e.stopPropagation();
                  setSearchOpen(false);
                  searchButton.current?.focus();
                }}
                className={`brand-blush absolute top-1/2 right-full mr-1 w-[min(18rem,calc(100vw-10.5rem))] -translate-y-1/2 transition-[clip-path,opacity,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:static lg:translate-y-0 ${
                  searchOpen
                    ? "opacity-100 [clip-path:inset(0_0_0_0_round_999px)] lg:w-64"
                    : "pointer-events-none opacity-0 [clip-path:inset(0_0_0_100%_round_999px)] lg:w-0"
                }`}
              >
                <label htmlFor="site-search" className="sr-only">
                  Search bouquets
                </label>
                <input
                  ref={searchInput}
                  id="site-search"
                  type="search"
                  name="q"
                  placeholder="Roses, peonies, birthday…"
                  className="h-11 w-full rounded-full bg-surface px-5 text-sm text-fg shadow-soft ring-1 ring-line outline-none placeholder:text-fg-muted focus-visible:ring-2 focus-visible:ring-mood-ink"
                />
              </form>
              <button
                ref={searchButton}
                type="button"
                className={iconButton}
                aria-label={searchOpen ? "Close search" : "Search"}
                aria-expanded={searchOpen}
                aria-controls="site-search-form"
                onClick={() => setSearchOpen((o) => !o)}
              >
                {searchOpen ? <X aria-hidden className="size-5" /> : <Search aria-hidden className="size-5" />}
              </button>
            </div>
            <a href="#cart" className={iconButton} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
              <ShoppingCart aria-hidden className="size-5" />
              {count > 0 && (
                <span
                  aria-hidden
                  className="absolute top-1 right-0.5 grid min-w-5 place-items-center rounded-full bg-mood-ink px-1 text-[0.65rem] font-bold leading-5 text-[var(--badge-fg,#fff)]"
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

    </header>
  );
}
