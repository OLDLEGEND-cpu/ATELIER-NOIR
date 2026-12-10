import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { ARTICLES } from "@/data/articles";
import { TESTIMONIALS } from "@/data/testimonials";
import { ProductCard } from "@/components/products/ProductCard";
import { SafeImage } from "@/components/ui/SafeImage";
import { NewsletterSection } from "@/components/forms/NewsletterSection";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialLookbook } from "@/components/home/EditorialLookbook";
import { MaterialAtelierSection } from "@/components/home/MaterialAtelierSection";

const ROOM_SHOWCASE = [
  {
    title: "Living Room",
    href: "/living-room",
    caption: "Low-slung linen sofas, travertine tables, and quiet seating.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Bedroom",
    href: "/bedroom",
    caption: "Architectural oak platforms and serene evening textiles.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Dining",
    href: "/dining",
    caption: "Monumental timber tables crafted for decades of gathering.",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Workspace",
    href: "/workspace",
    caption: "Walnut writing desks and saddle-leather task seating.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85",
  },
];

const CRAFT_MARQUEE = [
  "Hand-Planed European Oak",
  "Unfilled Roman Travertine",
  "Unlacquered Brushed Bronze",
  "Unbleached Belgian Linen",
  "Wedged Mortise Joinery",
  "18 Mercer Street Showroom",
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const previewArticles = ARTICLES.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* 1. Editorial Hero Section */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
            alt="Minimalist architectural living room featuring travertine and warm oak furniture"
            priority
            className="animate-hero-drift h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/25" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] flex-col justify-end px-4 py-16 sm:px-6 lg:min-h-[84vh] lg:px-10 lg:py-24">
          <p className="text-[11px] tracking-[0.26em] text-stone uppercase">
            Autumn / Winter Architectural Edition
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.06] text-ivory sm:text-6xl lg:text-7xl">
            Objects for considered living.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone/90 sm:text-base">
            Hand-planed European oak, unfilled Roman travertine, and unbleached
            Belgian linen. Furniture conceived as quiet architecture for the
            modern residence.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 bg-ivory px-7 py-3.5 text-xs tracking-[0.2em] text-charcoal uppercase transition-colors hover:bg-bronze hover:text-ivory"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2.5 border border-ivory/45 px-7 py-3.5 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory/10"
            >
              <span>View Collections</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Architectural Craft Marquee */}
      <div className="overflow-hidden border-b border-stone bg-ivory-dark/70 py-3.5">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap text-[11px] tracking-[0.22em] text-charcoal/70 uppercase">
          {[...CRAFT_MARQUEE, ...CRAFT_MARQUEE].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-walnut" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. Brand Introduction */}
      <Reveal>
        <section className="border-b border-stone bg-ivory py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                The Atelier Philosophy
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl leading-[1.2] text-charcoal sm:text-4xl lg:text-5xl">
                We craft fewer pieces, built to gather patina rather than age
                out of fashion.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/75">
                Every ATELIER NOIR silhouette begins with raw material honesty:
                kiln-dried American walnut, solid white oak joined with wedged
                tenons, and unlacquered bronze that deepens with touch.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-walnut uppercase hover:underline"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 3. Interactive Lookbook */}
      <Reveal>
        <EditorialLookbook />
      </Reveal>

      {/* 4. Featured Products */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 border-b border-stone pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  Curated Selection
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  Signature Objects
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-walnut"
              >
                <span>View All 24 Pieces</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.id} delayMs={(index % 4) * 75}>
                <ProductCard product={product} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Material & Patina Archive */}
      <Reveal>
        <MaterialAtelierSection />
      </Reveal>

      {/* 6. Room Categories Showcase */}
      <section className="border-b border-stone bg-ivory-dark/50 py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  Spatial Studies
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  Shop by Room
                </h2>
              </div>
              <p className="max-w-md text-sm text-charcoal/70">
                Explore our catalogue organized by architectural function, from
                quiet bedrooms to monumental dining rooms.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROOM_SHOWCASE.map((room, idx) => (
              <Reveal key={room.href} delayMs={idx * 80}>
                <Link
                  href={room.href}
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden bg-charcoal"
                >
                  <SafeImage
                    src={room.image}
                    alt={room.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  <div className="relative z-10 p-6 text-ivory">
                    <h3 className="font-serif text-2xl">{room.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-stone/85">
                      {room.caption}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-bronze uppercase">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Collections */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 border-b border-stone pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  Material Series
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  The Collections
                </h2>
              </div>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-walnut"
              >
                <span>All Collections</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {COLLECTIONS.map((col, idx) => (
              <Reveal key={col.id} delayMs={idx * 90}>
                <Link
                  href={`/collections/${col.slug}`}
                  className="group block border border-stone/70 bg-white/40 transition-colors hover:border-walnut/50"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-light">
                    <SafeImage
                      src={col.image}
                      alt={col.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl text-charcoal sm:text-3xl">
                        {col.name}
                      </h3>
                      <span className="text-[11px] tracking-[0.18em] text-walnut uppercase">
                        {col.productIds.length} Pieces
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-charcoal/70">
                      {col.subtitle}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase group-hover:text-walnut">
                      <span>View Collection</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Craftsmanship Feature */}
      <Reveal>
        <section className="bg-charcoal text-ivory">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            <div className="aspect-[4/3] w-full overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[560px]">
              <SafeImage
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
                alt="Detail of honed travertine and solid walnut furniture craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:col-span-6 lg:px-16 lg:py-24">
              <p className="text-[11px] tracking-[0.22em] text-bronze uppercase">
                Craftsmanship &amp; Provenance
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ivory sm:text-4xl lg:text-5xl">
                Honest materials, shaped by hand.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-stone/80 sm:text-base">
                We partner with family-owned timber mills, Italian stone
                quarries, and Belgian linen weavers. Every mortise-and-tenon
                joint is dry-fitted without synthetic veneers, ensuring
                structural permanence across generations.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
                <div>
                  <p className="font-serif text-2xl text-ivory sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-stone/70 uppercase">
                    Solid Hardwood
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-ivory sm:text-3xl">
                    FSC
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-stone/70 uppercase">
                    Certified Timber
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-ivory sm:text-3xl">
                    25 Yr
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-stone/70 uppercase">
                    Joinery Warranty
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 9. Editorial Journal Preview */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 border-b border-stone pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  The Journal
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  Essays on Architecture &amp; Living
                </h2>
              </div>
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-walnut"
              >
                <span>Read All Essays</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {previewArticles.map((article, idx) => (
              <Reveal key={article.id} delayMs={idx * 90}>
                <article className="group flex flex-col">
                  <Link
                    href={`/journal#${article.slug}`}
                    className="aspect-[4/3] w-full overflow-hidden bg-stone-light"
                  >
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="mt-4 flex items-center gap-3 text-[11px] tracking-[0.16em] text-charcoal/55 uppercase">
                    <span className="text-walnut">{article.category}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl leading-snug text-charcoal group-hover:text-walnut">
                    <Link href={`/journal#${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {article.excerpt}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Testimonials */}
      <section className="border-t border-stone bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                Client Perspectives
              </p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                In Residence
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 90}>
                <blockquote className="flex h-full flex-col justify-between border border-stone bg-white/45 p-8">
                  <p className="font-serif text-xl leading-relaxed text-charcoal">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-8 border-t border-stone/70 pt-4">
                    <p className="text-sm font-medium text-charcoal">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-xs text-charcoal/60">
                      {item.role} &mdash; {item.location}
                    </p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Newsletter Subscription */}
      <Reveal>
        <NewsletterSection />
      </Reveal>
    </div>
  );
}
