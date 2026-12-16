import Image from "next/image";

/*
 * Soft, out-of-focus roses tucked into the page edges behind the sections
 * (cut from our own pink rose bouquet photo by scripts/build-decor-assets.mjs).
 * Multiply blends their studio backdrop into the blush page. Purely
 * decorative; left out on small screens, where the edges hold text.
 */
const ROSES = [
  { src: "/images/decor/roses-cluster.webp", w: 720, h: 505, cls: "top-[1%] -right-[9vw] w-[clamp(16rem,27vw,32rem)] rotate-[8deg]" },
  { src: "/images/decor/rose-single.webp", w: 440, h: 420, cls: "top-[21%] -left-[6vw] w-[clamp(10rem,16vw,19rem)] -rotate-[6deg]" },
  { src: "/images/decor/roses-pair.webp", w: 440, h: 501, cls: "top-[42%] -right-[6vw] w-[clamp(11rem,18vw,21rem)] rotate-[4deg]" },
  { src: "/images/decor/roses-cluster.webp", w: 720, h: 505, cls: "top-[63%] -left-[10vw] w-[clamp(16rem,26vw,30rem)] -rotate-[10deg]" },
  { src: "/images/decor/rose-single.webp", w: 440, h: 420, cls: "top-[84%] -right-[5vw] w-[clamp(10rem,15vw,18rem)] rotate-[12deg]" },
];

export function PageRoses() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block">
      {ROSES.map((r, i) => (
        <Image
          key={i}
          src={r.src}
          alt=""
          width={r.w}
          height={r.h}
          sizes="(min-width: 1536px) 32rem, 27vw"
          className={`absolute h-auto opacity-80 mix-blend-multiply ${r.cls}`}
        />
      ))}
    </div>
  );
}
