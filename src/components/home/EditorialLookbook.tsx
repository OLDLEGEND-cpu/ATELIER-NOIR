"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { SafeImage } from "@/components/ui/SafeImage";

const HOTSPOTS = [
  {
    id: "p1",
    num: "01",
    x: "34%",
    y: "62%",
    note: "Anchored by a recessed smoked oak plinth and unbleached Belgian linen.",
  },
  {
    id: "p3",
    num: "02",
    x: "56%",
    y: "74%",
    note: "Honed Roman travertine left unfilled to celebrate geological strata.",
  },
  {
    id: "p6",
    num: "03",
    x: "77%",
    y: "42%",
    note: "Hand-patinated bronze stem casting warm 2700K evening light.",
  },
];

export function EditorialLookbook() {
  const [activeId, setActiveId] = useState("p1");
  const { addToCart } = useStore();

  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];
  const product = PRODUCTS.find((p) => p.id === activeSpot.id) ?? PRODUCTS[0];

  return (
    <section className="border-b border-stone bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
              Interactive Lookbook
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Mercer Street Residence Study
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-charcoal/65 sm:text-sm">
            Select any numbered marker within the room to inspect proportions,
            materials, and add directly to your selection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Room Photograph */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-light sm:aspect-[16/10]">
              <SafeImage
                src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1800&q=85"
                alt="Mercer Street Residence living room lookbook"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/10" />

              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    style={{ left: spot.x, top: spot.y }}
                    aria-label={`Inspect object ${spot.num}`}
                    aria-pressed={isActive}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span
                      className={`animate-pulse-ring absolute inset-0 rounded-full ${
                        isActive ? "bg-ivory" : "bg-bronze"
                      }`}
                    />
                    <span
                      className={`relative flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-medium tracking-wider transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-ivory bg-charcoal text-ivory shadow-xl"
                          : "border-charcoal/30 bg-ivory/95 text-charcoal hover:scale-105 hover:bg-walnut hover:text-ivory"
                      }`}
                    >
                      {spot.num}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile-Friendly Thumb Selector Strip */}
            <div className="mt-3 grid grid-cols-3 gap-2 lg:hidden">
              {HOTSPOTS.map((spot) => {
                const p = PRODUCTS.find((item) => item.id === spot.id);
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`border px-2.5 py-2 text-left transition-colors ${
                      isActive
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-stone bg-white/60 text-charcoal"
                    }`}
                  >
                    <span className="block text-[9px] tracking-[0.18em] opacity-70 uppercase">
                      {spot.num}
                    </span>
                    <span className="block truncate font-serif text-sm">
                      {p?.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Object Editorial Card */}
          <div className="flex flex-col justify-between border border-stone bg-white/60 p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-walnut uppercase">
                <span>Marker {activeSpot.num}</span>
                <span>{product.collection}</span>
              </div>

              <div className="mt-5 aspect-[4/3] w-full overflow-hidden bg-stone-light">
                <SafeImage
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <h3 className="mt-5 font-serif text-2xl text-charcoal sm:text-3xl">
                {product.name}
              </h3>
              <p className="mt-1 text-base font-medium text-walnut">
                {formatPrice(product.price)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {activeSpot.note}
              </p>
              <p className="mt-3 text-xs text-charcoal/55">
                {product.dimensions.summary}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-stone pt-5">
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    product,
                    product.finishes[0]?.name ?? "Standard",
                    1
                  )
                }
                className="flex w-full items-center justify-center gap-2 bg-charcoal px-5 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Add to Bag</span>
              </button>
              <Link
                href={`/product/${product.slug}`}
                className="flex w-full items-center justify-center gap-1.5 border border-stone py-2.5 text-[11px] tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-charcoal"
              >
                <span>Inspect Object</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
