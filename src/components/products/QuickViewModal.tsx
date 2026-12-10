"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice, getRoomLabel } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isInWishlist,
    isHydrated,
  } = useStore();

  const [selectedFinish, setSelectedFinish] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedFinish(quickViewProduct.finishes[0]?.name ?? "Standard");
      setSelectedImage(0);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const saved = isHydrated && isInWishlist(quickViewProduct.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-charcoal/55 backdrop-blur-xs"
        onClick={closeQuickView}
      />

      <div className="animate-fade-in relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-stone bg-ivory shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-charcoal hover:bg-ivory"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {/* Image */}
        <div className="bg-stone-light md:col-span-6">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <SafeImage
              src={
                quickViewProduct.images[selectedImage] ??
                quickViewProduct.images[0]
              }
              alt={quickViewProduct.name}
              className="h-full w-full object-cover"
            />
          </div>
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2 bg-ivory p-3">
              {quickViewProduct.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`h-14 w-14 overflow-hidden border ${
                    selectedImage === i
                      ? "border-charcoal"
                      : "border-stone opacity-65 hover:opacity-100"
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${quickViewProduct.name} view ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-walnut uppercase">
              {getRoomLabel(quickViewProduct.category)} ·{" "}
              {quickViewProduct.collection}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal">
              {quickViewProduct.name}
            </h2>
            <p className="mt-2 text-lg font-medium text-charcoal">
              {formatPrice(quickViewProduct.price)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
              {quickViewProduct.shortDescription}
            </p>

            {/* Finish Swatches */}
            <div className="mt-6">
              <p className="text-[11px] tracking-[0.16em] text-charcoal/70 uppercase">
                Finish:{" "}
                <span className="font-medium text-charcoal">
                  {selectedFinish}
                </span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {quickViewProduct.finishes.map((finish) => {
                  const active = selectedFinish === finish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinish(finish.name)}
                      className={`flex items-center gap-2 border px-3 py-1.5 text-xs ${
                        active
                          ? "border-charcoal bg-white text-charcoal"
                          : "border-stone text-charcoal/75 hover:border-charcoal/60"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-charcoal/20"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-stone pt-4 text-xs text-charcoal/70">
              <p>
                <span className="uppercase tracking-wider text-charcoal/50">
                  Dimensions:
                </span>{" "}
                {quickViewProduct.dimensions.summary}
              </p>
              <p className="mt-1">
                <span className="uppercase tracking-wider text-charcoal/50">
                  Lead Time:
                </span>{" "}
                {quickViewProduct.leadTime}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedFinish, 1);
                  closeQuickView();
                }}
                className="flex flex-1 items-center justify-center gap-2 bg-charcoal px-5 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Add to Bag</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  toggleWishlist(quickViewProduct.id, quickViewProduct.name)
                }
                aria-label="Toggle wishlist"
                className={`border px-4 transition-colors ${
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

            <Link
              href={`/product/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="flex w-full items-center justify-center gap-1.5 border border-stone py-2.5 text-[11px] tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-charcoal"
            >
              <span>View Full Specifications</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
