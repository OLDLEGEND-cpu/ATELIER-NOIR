import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore ATELIER NOIR architectural furniture collections: Monolith, Solstice, Atelier Line, and Nocturne.",
};

export default function CollectionsPage() {
  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Material Series
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Collections
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Each collection represents a distinct material study—from the
            geological mass of Roman travertine to the tactile warmth of
            unbleached Belgian linen.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-16 px-4 sm:px-6 lg:px-10">
          {COLLECTIONS.map((col, idx) => (
            <article
              key={col.id}
              className="grid grid-cols-1 items-center gap-8 border-b border-stone pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Link
                  href={`/collections/${col.slug}`}
                  className="group block aspect-[16/10] overflow-hidden bg-stone-light"
                >
                  <SafeImage
                    src={col.image}
                    alt={col.name}
                    priority={idx < 2}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
              </div>

              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  Series 0{idx + 1} · {col.productIds.length} Objects
                </p>
                <h2 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
                  {col.name}
                </h2>
                <p className="mt-2 font-serif text-lg italic text-charcoal/75">
                  {col.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                  {col.description}
                </p>
                <Link
                  href={`/collections/${col.slug}`}
                  className="mt-8 inline-flex items-center gap-2.5 bg-charcoal px-6 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
                >
                  <span>Explore {col.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
