"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

const TABS = [
  { id: "all", label: "Signature" },
  { id: "living-room", label: "Living Room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "dining", label: "Dining" },
  { id: "workspace", label: "Workspace" },
];

export function FeaturedShowcase() {
  const [activeTab, setActiveTab] = useState("all");

  const items = useMemo(() => {
    if (activeTab === "all") {
      return PRODUCTS.filter((p) => p.featured).slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.category === activeTab).slice(0, 4);
  }, [activeTab]);

  return (
    <section className="py-16 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-stone pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
              Curated Selection
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Signature Objects
            </h2>
          </div>

          <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:gap-8">
            {/* Scrollable Room Filter Pills on Mobile */}
            <div
              role="tablist"
              aria-label="Filter signature objects by room"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 border px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-stone bg-white/50 text-charcoal/80 hover:border-charcoal"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-walnut"
            >
              <span>View All 24</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
