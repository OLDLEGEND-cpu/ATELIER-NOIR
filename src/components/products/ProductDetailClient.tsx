"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingBag, Check, ArrowLeft } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, getRoomLabel } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isInWishlist, isHydrated } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(
    product.finishes[0]?.name ?? "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const saved = isHydrated && isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedFinish, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="animate-fade-in">
      {/* Breadcrumbs */}
      <div className="border-b border-stone bg-ivory-dark/30">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 text-xs tracking-[0.14em] text-charcoal/65 uppercase sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/shop" className="hover:text-charcoal">
              Shop
            </Link>
            <span>/</span>
            <Link href={`/${product.category}`} className="hover:text-charcoal">
              {getRoomLabel(product.category)}
            </Link>
            <span>/</span>
            <span className="text-charcoal">{product.name}</span>
          </nav>

          <Link
            href="/shop"
            className="hidden items-center gap-1.5 hover:text-walnut sm:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Catalogue</span>
          </Link>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="py-10 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] w-full overflow-hidden bg-stone-light">
              <SafeImage
                src={product.images[selectedImage] ?? product.images[0]}
                alt={`${product.name} — view ${selectedImage + 1}`}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`aspect-square overflow-hidden border transition-all ${
                      selectedImage === idx
                        ? "border-charcoal ring-1 ring-charcoal"
                        : "border-stone opacity-70 hover:opacity-100"
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Controls */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-walnut uppercase">
              <Link
                href={`/collections/${product.collectionSlug}`}
                className="hover:underline"
              >
                {product.collection} Collection
              </Link>
              <span className="text-charcoal/55">SKU {product.sku}</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline justify-between border-b border-stone pb-6">
              <span className="text-2xl font-normal text-charcoal">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs tracking-[0.14em] text-charcoal/65 uppercase">
                Lead time: {product.leadTime}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-charcoal/80">
              {product.description}
            </p>

            {/* Finish Selector */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.16em] text-charcoal/70 uppercase">
                  Finish
                </span>
                <span className="text-xs font-medium text-charcoal">
                  {selectedFinish}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.finishes.map((finish) => {
                  const active = selectedFinish === finish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinish(finish.name)}
                      aria-pressed={active}
                      className={`flex items-center gap-2.5 border px-3.5 py-2 text-xs transition-all ${
                        active
                          ? "border-charcoal bg-white text-charcoal shadow-xs"
                          : "border-stone bg-transparent text-charcoal/75 hover:border-charcoal/60"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-charcoal/20"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center justify-between border border-stone bg-white/60 px-3 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-charcoal/70 hover:text-charcoal"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  aria-live="polite"
                  className="text-sm font-medium text-charcoal"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-charcoal/70 hover:text-charcoal"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2.5 bg-charcoal px-6 py-3.5 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                    <span>Add to Shopping Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-pressed={saved}
                aria-label={
                  saved
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                className={`inline-flex items-center justify-center border px-4 py-3.5 transition-colors ${
                  saved
                    ? "border-walnut bg-walnut/10 text-walnut"
                    : "border-stone text-charcoal hover:border-charcoal"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${saved ? "fill-walnut text-walnut" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            {/* Specifications */}
            <div className="mt-10 space-y-6 border-t border-stone pt-8">
              <div>
                <h2 className="text-[11px] font-sans tracking-[0.2em] text-walnut uppercase">
                  Materials
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.materials.map((mat) => (
                    <span
                      key={mat}
                      className="border border-stone bg-white/50 px-3 py-1 text-xs text-charcoal"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-[11px] font-sans tracking-[0.2em] text-walnut uppercase">
                  Dimensions
                </h2>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div className="flex justify-between border-b border-stone/60 py-1.5">
                    <dt className="text-charcoal/60">Width</dt>
                    <dd className="text-charcoal">{product.dimensions.width}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone/60 py-1.5">
                    <dt className="text-charcoal/60">Depth</dt>
                    <dd className="text-charcoal">{product.dimensions.depth}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone/60 py-1.5">
                    <dt className="text-charcoal/60">Height</dt>
                    <dd className="text-charcoal">
                      {product.dimensions.height}
                    </dd>
                  </div>
                  {product.dimensions.seatHeight && (
                    <div className="flex justify-between border-b border-stone/60 py-1.5">
                      <dt className="text-charcoal/60">Seat Height</dt>
                      <dd className="text-charcoal">
                        {product.dimensions.seatHeight}
                      </dd>
                    </div>
                  )}
                  {product.dimensions.weight && (
                    <div className="flex justify-between border-b border-stone/60 py-1.5">
                      <dt className="text-charcoal/60">Weight</dt>
                      <dd className="text-charcoal">
                        {product.dimensions.weight}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div>
                <h2 className="text-[11px] font-sans tracking-[0.2em] text-walnut uppercase">
                  Care Instructions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {product.care}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-stone bg-ivory-dark/40 py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
                  Curated Pairings
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal">
                  Related Objects
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs tracking-[0.18em] text-charcoal uppercase hover:text-walnut"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Sticky Mobile Add-to-Bag Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 border-t border-stone bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-serif text-base text-charcoal">
            {product.name}
          </p>
          <p className="text-xs font-medium text-walnut">
            {formatPrice(product.price)} &middot; {selectedFinish}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="inline-flex shrink-0 items-center gap-2 bg-charcoal px-5 py-3 text-[11px] tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
        >
          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{justAdded ? "Added" : "Add to Bag"}</span>
        </button>
      </div>
    </div>
  );
}
