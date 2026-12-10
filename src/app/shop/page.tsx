import React from "react";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { ProductCatalog } from "@/components/products/ProductCatalog";

export const metadata: Metadata = {
  title: "Shop All Objects",
  description:
    "Explore the complete ATELIER NOIR furniture catalogue across living room, bedroom, dining, and workspace.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.q ?? "";

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Complete Catalogue
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            All Objects
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Twenty-four architectural furniture pieces crafted from solid
            hardwood, unfilled Roman travertine, and unbleached Belgian linen.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ProductCatalog products={PRODUCTS} initialQuery={initialQuery} />
        </div>
      </section>
    </div>
  );
}
