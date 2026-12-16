import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* PLACEHOLDER posts and images. */
const POSTS = [
  {
    tag: "Flower care",
    title: "Keeping your bouquet fresh in Cebu heat",
    excerpt: "Five small habits that add days to your blooms.",
    image: "/images/bouquets/sunflower.jpg",
    alt: "Sunflower bouquet",
  },
  {
    tag: "Gifting",
    title: "Gift by mood, not just by occasion",
    excerpt: "A quick guide to what each flower quietly says.",
    image: "/images/bouquets/pink-peonies.jpg",
    alt: "Pink peony bouquet",
  },
  {
    tag: "Weddings",
    title: "Choosing flowers for a Cebuano wedding",
    excerpt: "Season, colour and budget, explained simply.",
    image: "/images/bouquets/white-lilies.jpg",
    alt: "White lily bouquet",
  },
];

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="shell py-24">
      <SectionHeading id="journal-title" before="From Our" accent="Journal" subtitle="Flower care, gifting ideas and stories from the studio." />
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {POSTS.map((post) => (
          <li key={post.title} data-reveal>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-line transition-shadow duration-500 hover:shadow-lift">
              <div className="relative isolate aspect-[3/2] overflow-hidden bg-tint">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover object-[50%_30%] mix-blend-multiply transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mood-ink">{post.tag}</p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-fg">
                  {/* Stretched link: the whole card is clickable, one tab stop. */}
                  <a href="#journal" className="after:absolute after:inset-0 focus-visible:outline-none">
                    {post.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{post.excerpt}</p>
                <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-mood-ink">
                  Read more
                  <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
                </span>
              </div>
              {/* Focus ring for the stretched link, drawn on the card. */}
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-mood-ink group-has-[a:focus-visible]:ring-2" />
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
