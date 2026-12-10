import React from "react";
import { RoomCategory } from "@/types";
import { getProductsByCategory } from "@/data/products";
import { ProductCatalog } from "./ProductCatalog";
import { SafeImage } from "@/components/ui/SafeImage";

interface RoomPageViewProps {
  category: RoomCategory;
  title: string;
  eyebrow: string;
  description: string;
  heroImage: string;
}

export function RoomPageView({
  category,
  title,
  eyebrow,
  description,
  heroImage,
}: RoomPageViewProps) {
  const roomProducts = getProductsByCategory(category);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0">
          <SafeImage
            src={heroImage}
            alt={`${title} furniture collection`}
            priority
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/25" />
        </div>

        <div className="relative mx-auto flex min-h-[42vh] max-w-[1440px] flex-col justify-end px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <p className="text-[11px] tracking-[0.22em] text-bronze uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone/90 sm:text-base">
            {description}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <ProductCatalog products={roomProducts} lockedCategory={category} />
        </div>
      </section>
    </div>
  );
}
