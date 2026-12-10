"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof CheckoutFormState, string>>;

const INITIAL_FORM: CheckoutFormState = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  postalCode: "",
  country: "United States",
  notes: "",
};

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, isHydrated } = useStore();
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<{
    reference: string;
    total: number;
    itemCount: number;
  } | null>(null);

  const deliveryFee =
    cart.length === 0 || cartSubtotal >= 3500 ? 0 : 195;
  const total = cartSubtotal + deliveryFee;

  const updateField = (field: keyof CheckoutFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    if (!form.address.trim()) next.address = "Street address is required.";
    if (!form.city.trim()) next.city = "City is required.";
    if (!form.state.trim()) next.state = "State or region is required.";
    if (!form.postalCode.trim()) next.postalCode = "Postal code is required.";
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const ref = `AN-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;

    setConfirmedOrder({
      reference: ref,
      total,
      itemCount,
    });
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="animate-fade-in py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="border border-stone bg-white/70 p-8 text-center sm:p-12">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-walnut"
              strokeWidth={1.5}
            />
            <p className="mt-4 text-[11px] tracking-[0.22em] text-walnut uppercase">
              Concept Simulation Complete
            </p>
            <h1 className="mt-2 font-serif text-4xl text-charcoal">
              Thank You
            </h1>
            <p className="mt-3 text-sm text-charcoal/75">
              Reference:{" "}
              <span className="font-medium text-charcoal">
                {confirmedOrder.reference}
              </span>{" "}
              &middot; {confirmedOrder.itemCount}{" "}
              {confirmedOrder.itemCount === 1 ? "object" : "objects"} &middot;{" "}
              {formatPrice(confirmedOrder.total)}
            </p>

            <div
              role="status"
              className="mt-6 border border-walnut/40 bg-ivory px-5 py-4 text-sm font-medium text-charcoal"
            >
              This is a concept demo. No payment was taken and no order was
              placed.
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
              >
                <span>Return to Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 border border-stone px-7 py-3.5 text-xs tracking-[0.18em] text-charcoal uppercase hover:border-charcoal"
              >
                <span>Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-charcoal/70 uppercase hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shopping Bag</span>
          </Link>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
            Checkout Demonstration
          </h1>
          <div className="mt-4 inline-flex items-center gap-2.5 border border-walnut/40 bg-ivory px-4 py-2.5 text-xs text-charcoal">
            <Info className="h-4 w-4 shrink-0 text-walnut" />
            <span>
              This is a concept demo. No payment was taken and no order was
              placed.
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          {!isHydrated ? (
            <div className="h-64 animate-pulse bg-stone-light" />
          ) : cart.length === 0 ? (
            <div className="border border-stone bg-white/40 px-6 py-16 text-center">
              <h2 className="font-serif text-3xl text-charcoal">
                Your shopping bag is empty
              </h2>
              <p className="mt-2 text-sm text-charcoal/65">
                Add at least one object to preview the checkout experience.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase hover:bg-walnut"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Checkout Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-10 lg:col-span-7"
              >
                {/* Contact Information */}
                <div>
                  <h2 className="border-b border-stone pb-3 font-serif text-2xl text-charcoal">
                    1. Contact Information
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-name"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="Julian Mercer"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="client@example.com"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Phone *
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="+1 (212) 555-0199"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <h2 className="border-b border-stone pb-3 font-serif text-2xl text-charcoal">
                    2. White-Glove Delivery Address
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-address"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Street Address *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => updateField("address", e.target.value)}
                        placeholder="18 Mercer Street"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.address && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-apt"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Apartment, Suite, or Floor (Optional)
                      </label>
                      <input
                        id="checkout-apt"
                        type="text"
                        value={form.apartment}
                        onChange={(e) =>
                          updateField("apartment", e.target.value)
                        }
                        placeholder="Penthouse B"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        City *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        placeholder="New York"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.city && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-state"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        State / Region *
                      </label>
                      <input
                        id="checkout-state"
                        type="text"
                        value={form.state}
                        onChange={(e) => updateField("state", e.target.value)}
                        placeholder="NY"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.state && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.state}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-zip"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Postal Code *
                      </label>
                      <input
                        id="checkout-zip"
                        type="text"
                        value={form.postalCode}
                        onChange={(e) =>
                          updateField("postalCode", e.target.value)
                        }
                        placeholder="10013"
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                      {errors.postalCode && (
                        <p role="alert" className="mt-1 text-xs text-walnut">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-country"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Country
                      </label>
                      <input
                        id="checkout-country"
                        type="text"
                        value={form.country}
                        onChange={(e) => updateField("country", e.target.value)}
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-notes"
                        className="mb-1.5 block text-xs tracking-[0.14em] text-charcoal/75 uppercase"
                      >
                        Access &amp; Placement Notes (Optional)
                      </label>
                      <textarea
                        id="checkout-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => updateField("notes", e.target.value)}
                        placeholder="Freight elevator dimensions, preferred delivery window..."
                        className="w-full border border-stone bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-walnut focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Concept Demo Payment Notice */}
                <div className="border border-stone bg-ivory-dark/60 p-5">
                  <p className="text-xs tracking-[0.16em] text-walnut uppercase">
                    Simulated Confirmation
                  </p>
                  <p className="mt-2 text-sm text-charcoal/80">
                    No payment card information is requested or collected.
                    Submitting this form demonstrates the checkout flow locally
                    without transmitting personal data.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-charcoal px-8 py-4 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-walnut"
                >
                  Complete Demo Order
                </button>
              </form>

              {/* Order Summary Sidebar */}
              <aside className="lg:col-span-5">
                <div className="border border-stone bg-white/55 p-6 sm:p-8">
                  <h2 className="font-serif text-2xl text-charcoal">
                    Order Summary
                  </h2>

                  <div className="mt-6 divide-y divide-stone border-b border-stone">
                    {cart.map((item) => (
                      <div
                        key={`${item.productId}-${item.finish}`}
                        className="flex items-center gap-4 py-4"
                      >
                        <div className="h-16 w-14 shrink-0 overflow-hidden bg-stone-light">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-lg text-charcoal">
                            {item.name}
                          </p>
                          <p className="text-xs text-charcoal/65">
                            {item.finish} &middot; Qty {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-charcoal">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <dl className="mt-6 space-y-3 border-b border-stone pb-6 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-charcoal/70">Subtotal</dt>
                      <dd className="text-charcoal">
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
                  </dl>

                  <div className="mt-6 flex items-baseline justify-between">
                    <span className="text-xs tracking-[0.18em] text-charcoal/70 uppercase">
                      Total (USD)
                    </span>
                    <span className="font-serif text-3xl text-charcoal">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
