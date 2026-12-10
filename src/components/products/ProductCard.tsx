"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, getRoomLabel } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { SafeImage } from "@/components/ui/SafeImage";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const {
    isInWishlist,
    toggleWishlist,
    addToCart,
    openQuickView,
    isHydrated,
  } = useStore();
  const [selectedFinish, setSelectedFinish] = useState(
    product.finishes[0]?.name ?? "Standard"
  );

  const saved = isHydrated && isInWishlist(product.id);
  const hasSecondImage = product.images.length > 1;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-light">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            priority={priority}
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              hasSecondImage ? "group-hover:opacity-0" : ""
            }`}
          />
          {hasSecondImage && (
            <SafeImage
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-charcoal backdrop-blur-xs transition-all hover:scale-105 hover:bg-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              saved ? "fill-walnut text-walnut" : "text-charcoal"
            }`}
            strokeWidth={1.5}
          />
        </button>

        {/* Quick View + Add to Bag Bar — visible on touch, hover-revealed on desktop */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex gap-2 transition-all duration-300 sm:inset-x-3 sm:bottom-3 lg:pointer-events-none lg:translate-y-2 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-within:pointer-events-auto lg:focus-within:translate-y-0 lg:focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product, selectedFinish, 1)}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 bg-charcoal/95 px-3 py-2 text-[10px] tracking-[0.18em] text-ivory uppercase backdrop-blur-xs transition-colors hover:bg-walnut focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex min-h-[40px] items-center justify-center bg-ivory/95 px-3 py-2 text-charcoal backdrop-blur-xs transition-colors hover:bg-charcoal hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] text-charcoal/55 uppercase">
            <span>
              {getRoomLabel(product.category)} · {product.collection}
            </span>
            <span>{product.subcategory}</span>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="mt-1.5 block font-serif text-xl leading-snug text-charcoal transition-colors hover:text-walnut"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-sm font-medium text-charcoal">
            {formatPrice(product.price)}
          </span>

          {/* Interactive Finish Swatches */}
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`Select finish for ${product.name}`}
          >
            {product.finishes.map((finish) => {
              const active = selectedFinish === finish.name;
              return (
                <button
                  key={finish.name}
                  type="button"
                  title={finish.name}
                  onClick={() => setSelectedFinish(finish.name)}
                  aria-label={`Select ${finish.name} finish`}
                  aria-pressed={active}
                  className={`h-3.5 w-3.5 rounded-full border transition-transform ${
                    active
                      ? "scale-110 border-charcoal ring-1 ring-charcoal ring-offset-1 ring-offset-ivory"
                      : "border-charcoal/25 hover:scale-110"
                  }`}
                  style={{ backgroundColor: finish.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
