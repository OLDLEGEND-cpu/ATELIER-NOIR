"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

const FREE_DELIVERY_THRESHOLD = 3500;
const STANDARD_DELIVERY_FEE = 195;

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    isHydrated,
  } = useStore();

  const deliveryFee =
    cart.length === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const estimatedTotal = cartSubtotal + deliveryFee;

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Your Selection
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
            Shopping Bag
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {!isHydrated ? (
            <div className="h-64 animate-pulse bg-stone-light" />
          ) : cart.length === 0 ? (
            <div className="border border-stone bg-white/40 px-6 py-20 text-center">
              <ShoppingBag
                className="mx-auto h-8 w-8 text-charcoal/35"
                strokeWidth={1.25}
              />
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Your shopping bag is empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
                Discover our collection of solid timber tables, Belgian linen
                sofas, and travertine objects.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <span>Browse Objects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Line Items */}
              <div className="divide-y divide-stone border-y border-stone lg:col-span-8">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.finish}`}
                    className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/product/${item.slug}`}
                      className="aspect-[4/5] w-28 shrink-0 overflow-hidden bg-stone-light sm:w-32"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[10px] tracking-[0.18em] text-charcoal/55 uppercase">
                          SKU {item.sku}
                        </p>
                        <Link
                          href={`/product/${item.slug}`}
                          className="mt-1 block font-serif text-2xl text-charcoal hover:text-walnut"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-charcoal/70">
                          Finish: <span className="text-charcoal">{item.finish}</span>
                        </p>
                        <p className="mt-2 text-sm text-charcoal/80">
                          {formatPrice(item.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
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
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="p-2.5 text-charcoal/70 hover:text-charcoal"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[2.25rem] text-center text-sm font-medium text-charcoal">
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
                            aria-label={`Increase quantity of ${item.name}`}
                            className="p-2.5 text-charcoal/70 hover:text-charcoal"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-medium text-charcoal">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.finish)
                            }
                            className="mt-1 inline-flex items-center gap-1 text-[11px] tracking-[0.12em] text-charcoal/55 uppercase hover:text-walnut"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <aside className="lg:col-span-4">
                <div className="border border-stone bg-white/55 p-6 sm:p-8">
                  <h2 className="font-serif text-2xl text-charcoal">
                    Order Summary
                  </h2>

                  <dl className="mt-6 space-y-3 border-b border-stone pb-6 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-charcoal/70">Subtotal</dt>
                      <dd className="font-medium text-charcoal">
                        {formatPrice(cartSubtotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-charcoal/70">White-Glove Delivery</dt>
                      <dd className="text-charcoal">
                        {deliveryFee === 0
                          ? "Complimentary"
                          : formatPrice(deliveryFee)}
                      </dd>
                    </div>
                    {deliveryFee > 0 && (
                      <p className="pt-1 text-xs text-walnut">
                        Add {formatPrice(FREE_DELIVERY_THRESHOLD - cartSubtotal)}{" "}
                        more for complimentary white-glove delivery.
                      </p>
                    )}
                  </dl>

                  <div className="mt-6 flex items-baseline justify-between">
                    <span className="text-xs tracking-[0.18em] text-charcoal/70 uppercase">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl text-charcoal">
                      {formatPrice(estimatedTotal)}
                    </span>
                  </div>

                  <Link
                    href="/checkout"
                    className="mt-8 flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-4 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-walnut"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href="/shop"
                    className="mt-4 block text-center text-xs tracking-[0.16em] text-charcoal/65 uppercase hover:text-charcoal"
                  >
                    Continue Exploring
                  </Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
