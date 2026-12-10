"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PriceRange, Product, RoomCategory, SortOption } from "@/types";
import { ALL_MATERIALS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { getRoomLabel } from "@/lib/format";
import { ProductCard } from "./ProductCard";

interface ProductCatalogProps {
  products: Product[];
  lockedCategory?: RoomCategory;
  initialQuery?: string;
}

const PRICE_RANGES: { value: PriceRange; label: string }[] = [
  { value: "all", label: "All Prices" },
  { value: "under-1500", label: "Under $1,500" },
  { value: "1500-3500", label: "$1,500 – $3,500" },
  { value: "3500-6000", label: "$3,500 – $6,000" },
  { value: "over-6000", label: "$6,000+" },
];

export function ProductCatalog({
  products,
  lockedCategory,
  initialQuery = "",
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    lockedCategory ?? "all"
  );
  const [selectedCollection, setSelectedCollection] = useState<string>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    (!lockedCategory && selectedCategory !== "all") ||
    selectedCollection !== "all" ||
    selectedMaterial !== "all" ||
    priceRange !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    if (!lockedCategory) setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedMaterial("all");
    setPriceRange("all");
    setSortBy("featured");
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = products.filter((p) => {
      if (q) {
        const searchable = [
          p.name,
          p.shortDescription,
          p.description,
          p.collection,
          p.subcategory,
          getRoomLabel(p.category),
          ...p.materials,
          ...p.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      if (!lockedCategory && selectedCategory !== "all") {
        if (p.category !== selectedCategory) return false;
      }

      if (selectedCollection !== "all") {
        if (p.collectionSlug !== selectedCollection) return false;
      }

      if (selectedMaterial !== "all") {
        if (!p.materials.includes(selectedMaterial)) return false;
      }

      if (priceRange === "under-1500" && p.price >= 1500) return false;
      if (priceRange === "1500-3500" && (p.price < 1500 || p.price > 3500))
        return false;
      if (priceRange === "3500-6000" && (p.price < 3500 || p.price > 6000))
        return false;
      if (priceRange === "over-6000" && p.price <= 6000) return false;

      return true;
    });

    const sorted = [...matches];
    if (sortBy === "featured") {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "alphabetical") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }, [
    products,
    searchQuery,
    lockedCategory,
    selectedCategory,
    selectedCollection,
    selectedMaterial,
    priceRange,
    sortBy,
  ]);

  return (
    <div>
      {/* Top Toolbar: Search + Filter Toggle + Sort */}
      <div className="flex flex-col gap-4 border-y border-stone py-4 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/50"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, material, or style..."
            aria-label="Filter catalog by keyword"
            className="w-full border border-stone bg-white/60 py-2 pl-9 pr-8 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-walnut focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal/50 hover:text-charcoal"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            className="inline-flex items-center gap-2 border border-stone bg-white/60 px-4 py-2 text-xs tracking-[0.16em] text-charcoal uppercase transition-colors hover:border-charcoal"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{filtersOpen ? "Hide Filters" : "Filter"}</span>
          </button>

          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort"
              className="text-[11px] tracking-[0.16em] text-charcoal/60 uppercase"
            >
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-stone bg-white/60 px-3 py-2 text-xs tracking-[0.06em] text-charcoal focus:border-walnut focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {filtersOpen && (
        <div className="grid grid-cols-1 gap-4 border-b border-stone bg-stone-light/40 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {!lockedCategory && (
            <div>
              <label
                htmlFor="filter-category"
                className="mb-1.5 block text-[11px] tracking-[0.16em] text-charcoal/70 uppercase"
              >
                Room Category
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-stone bg-ivory px-3 py-2 text-sm text-charcoal focus:border-walnut focus:outline-none"
              >
                <option value="all">All Rooms</option>
                <option value="living-room">Living Room</option>
                <option value="bedroom">Bedroom</option>
                <option value="dining">Dining</option>
                <option value="workspace">Workspace</option>
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="filter-collection"
              className="mb-1.5 block text-[11px] tracking-[0.16em] text-charcoal/70 uppercase"
            >
              Collection
            </label>
            <select
              id="filter-collection"
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              className="w-full border border-stone bg-ivory px-3 py-2 text-sm text-charcoal focus:border-walnut focus:outline-none"
            >
              <option value="all">All Collections</option>
              {COLLECTIONS.map((col) => (
                <option key={col.id} value={col.slug}>
                  {col.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-material"
              className="mb-1.5 block text-[11px] tracking-[0.16em] text-charcoal/70 uppercase"
            >
              Material
            </label>
            <select
              id="filter-material"
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="w-full border border-stone bg-ivory px-3 py-2 text-sm text-charcoal focus:border-walnut focus:outline-none"
            >
              <option value="all">All Materials</option>
              {ALL_MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-price"
              className="mb-1.5 block text-[11px] tracking-[0.16em] text-charcoal/70 uppercase"
            >
              Price Range
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="w-full border border-stone bg-ivory px-3 py-2 text-sm text-charcoal focus:border-walnut focus:outline-none"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Results Count & Active Reset */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs tracking-[0.14em] text-charcoal/65 uppercase">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "Object" : "Objects"}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] text-walnut uppercase hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="my-16 border border-stone bg-white/40 px-6 py-16 text-center">
          <p className="font-serif text-3xl text-charcoal">
            No matching pieces found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
            Adjust your selected filters or search term to explore the full
            Atelier Noir collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 border border-charcoal bg-charcoal px-6 py-3 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut hover:border-walnut"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
