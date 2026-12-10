"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

const FREE_DELIVERY_THRESHOLD = 3500;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCartDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartDrawerOpen, closeCartDrawer]);

  if (!isCartDrawerOpen) return null;

  const progress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs transition-opacity"
        onClick={closeCartDrawer}
      />

      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone px-6 py-5">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-walnut uppercase">
              Your Selection
            </p>
            <h2 className="font-serif text-2xl text-charcoal">
              Shopping Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close shopping bag"
            className="p-2 text-charcoal/70 transition-colors hover:text-charcoal"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Complimentary Delivery Progress */}
        <div className="border-b border-stone bg-ivory-dark/50 px-6 py-3.5">
          <p className="text-xs text-charcoal/80">
            {remaining === 0 ? (
              <span className="font-medium text-walnut">
                Complimentary White-Glove Delivery unlocked.
              </span>
            ) : (
              <>
                Add{" "}
                <span className="font-medium text-charcoal">
                  {formatPrice(remaining)}
                </span>{" "}
                for complimentary white-glove delivery.
              </>
            )}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden bg-stone">
            <div
              className="h-full bg-walnut transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-8 w-8 text-charcoal/35"
                strokeWidth={1.25}
              />
              <p className="mt-4 font-serif text-2xl text-charcoal">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-charcoal/65">
                Explore our architectural furniture collection to begin curating
                your space.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="mt-6 border border-charcoal px-6 py-2.5 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Explore Catalogue
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-stone">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.finish}`}
                  className="flex gap-4 py-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCartDrawer}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-stone-light"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCartDrawer}
                          className="font-serif text-lg leading-snug text-charcoal hover:text-walnut"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-charcoal/65">{item.finish}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.finish)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="text-charcoal/45 hover:text-walnut"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-stone bg-white/60">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.finish,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-charcoal/70 hover:text-charcoal"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-xs font-medium text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.finish,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-charcoal/70 hover:text-charcoal"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-charcoal">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-stone bg-white/60 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.18em] text-charcoal/70 uppercase">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-charcoal">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="flex items-center justify-center border border-charcoal px-4 py-3 text-[11px] tracking-[0.18em] text-charcoal uppercase transition-colors hover:bg-charcoal hover:text-ivory"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCartDrawer}
                className="flex items-center justify-center gap-1.5 bg-charcoal px-4 py-3 text-[11px] tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <span>Checkout</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
