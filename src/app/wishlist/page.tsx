"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatPrice, getRoomLabel } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export default function WishlistPage() {
  const { wishlistIds, removeFromWishlist, addToCart, isHydrated } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Saved Objects
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
            Wishlist
          </h1>
          <p className="mt-3 text-sm text-charcoal/70">
            Curate pieces for your upcoming residence or architectural project.
            Saved selections remain in your browser.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {!isHydrated ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="aspect-[4/5] animate-pulse bg-stone-light"
                />
              ))}
            </div>
          ) : savedProducts.length === 0 ? (
            <div className="border border-stone bg-white/40 px-6 py-20 text-center">
              <Heart
                className="mx-auto h-8 w-8 text-charcoal/35"
                strokeWidth={1.25}
              />
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Your wishlist is empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
                Save furniture pieces while browsing to compare finishes,
                proportions, and materials.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {savedProducts.map((product) => {
                const defaultFinish = product.finishes[0]?.name ?? "Standard";
                return (
                  <article
                    key={product.id}
                    className="flex flex-col border border-stone/70 bg-white/45 p-4"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="group aspect-[4/5] w-full overflow-hidden bg-stone-light"
                    >
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>

                    <div className="mt-4 flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-[10px] tracking-[0.18em] text-charcoal/55 uppercase">
                          {getRoomLabel(product.category)} · {product.collection}
                        </p>
                        <Link
                          href={`/product/${product.slug}`}
                          className="mt-1 block font-serif text-xl text-charcoal hover:text-walnut"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-sm font-medium text-charcoal">
                          {formatPrice(product.price)}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2 border-t border-stone/70 pt-4">
                        <button
                          type="button"
                          onClick={() => addToCart(product, defaultFinish, 1)}
                          className="flex flex-1 items-center justify-center gap-2 bg-charcoal px-3 py-2.5 text-[11px] tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-walnut"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Move to Bag</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="border border-stone p-2.5 text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
