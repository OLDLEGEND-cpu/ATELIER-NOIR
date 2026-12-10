"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatPrice, getRoomLabel } from "@/lib/format";
import { SafeImage } from "@/components/ui/SafeImage";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/living-room", label: "Living Room" },
  { href: "/bedroom", label: "Bedroom" },
  { href: "/dining", label: "Dining" },
  { href: "/workspace", label: "Workspace" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlistCount, isHydrated, openCartDrawer } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        getRoomLabel(p.category).toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  return (
    <header className="sticky top-0 z-40 w-full bg-ivory/95 backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="bg-charcoal px-3 py-2 text-center text-[10px] tracking-[0.18em] text-ivory uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
        <span className="sm:hidden">
          Complimentary White-Glove Delivery Over $3,500
        </span>
        <span className="hidden sm:inline">
          Complimentary White-Glove Delivery on Orders Over $3,500 &nbsp;·&nbsp;
          Objects for Considered Living
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-stone/70">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center p-2 text-charcoal transition-colors hover:text-walnut focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
            aria-label="ATELIER NOIR Home"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-charcoal/40 font-serif text-xs tracking-widest text-charcoal transition-colors group-hover:border-walnut group-hover:text-walnut">
              AN
            </span>
            <span className="font-serif text-base tracking-[0.22em] text-charcoal uppercase sm:text-lg xl:text-xl">
              Atelier Noir
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href + "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`editorial-link whitespace-nowrap text-[11px] tracking-[0.13em] uppercase transition-colors ${
                    isActive
                      ? "font-medium text-walnut"
                      : "text-charcoal/85 hover:text-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 p-2 text-charcoal transition-colors hover:text-walnut focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
              aria-label="Search catalog"
              aria-expanded={searchOpen}
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="hidden text-[11px] tracking-[0.16em] uppercase xl:inline">
                Search
              </span>
            </button>

            <Link
              href="/wishlist"
              className="relative inline-flex items-center gap-1.5 p-2 text-charcoal transition-colors hover:text-walnut focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
              aria-label={`Wishlist (${isHydrated ? wishlistCount : 0} items)`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {isHydrated && wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-walnut px-1 text-[10px] font-medium text-ivory">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              className="relative inline-flex items-center gap-1.5 p-2 text-charcoal transition-colors hover:text-walnut focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
              aria-label={`Open shopping bag (${isHydrated ? cartCount : 0} items)`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {isHydrated && cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-charcoal px-1 text-[10px] font-medium text-ivory">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Search Bar & Live Results */}
      {searchOpen && (
        <div
          role="dialog"
          aria-label="Search Atelier Noir catalog"
          className="border-b border-stone bg-ivory shadow-lg"
        >
          <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
            <div className="flex items-center gap-4 border-b border-charcoal/30 pb-3">
              <Search className="h-5 w-5 text-charcoal/60" strokeWidth={1.5} />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, travertine tables, walnut desks, or collections..."
                className="w-full bg-transparent text-base text-charcoal placeholder:text-charcoal/45 focus:outline-none sm:text-lg"
                aria-label="Search products"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(false);
                }}
                className="p-1 text-charcoal/70 hover:text-charcoal"
                aria-label="Close search"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {searchQuery.trim() ? (
              <div className="mt-6">
                {searchResults.length > 0 ? (
                  <>
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs tracking-[0.16em] text-charcoal/60 uppercase">
                        Showing {searchResults.length} matching objects
                      </p>
                      <Link
                        href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                        className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-walnut uppercase hover:underline"
                      >
                        View all in Shop
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          className="group flex items-center gap-4 border border-stone/60 bg-white/50 p-3 transition-colors hover:border-walnut/50 hover:bg-white"
                        >
                          <div className="h-16 w-16 shrink-0 overflow-hidden bg-stone-light">
                            <SafeImage
                              src={product.images[0]}
                              alt={product.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] tracking-[0.16em] text-charcoal/55 uppercase">
                              {getRoomLabel(product.category)} · {product.collection}
                            </p>
                            <p className="truncate font-serif text-lg text-charcoal">
                              {product.name}
                            </p>
                            <p className="text-xs text-walnut">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="py-8 text-center">
                    <p className="font-serif text-xl text-charcoal">
                      No pieces found for &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-1 text-sm text-charcoal/65">
                      Try searching for &ldquo;travertine&rdquo;, &ldquo;walnut&rdquo;,
                      &ldquo;linen&rdquo;, or explore the full catalogue.
                    </p>
                    <Link
                      href="/shop"
                      className="mt-4 inline-block border border-charcoal px-5 py-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:bg-charcoal hover:text-ivory"
                    >
                      Browse All Objects
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-charcoal/65">
                <span className="tracking-[0.14em] uppercase">Popular:</span>
                {["Travertine", "Walnut", "Sofa", "Dining Table", "Desk", "Linen"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="border border-stone px-3 py-1 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="animate-slide-in-left relative z-10 flex h-full w-full max-w-xs flex-col justify-between overflow-y-auto bg-ivory p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-stone pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center border border-charcoal/40 font-serif text-xs tracking-widest text-charcoal">
                    AN
                  </span>
                  <span className="font-serif text-lg tracking-[0.22em] text-charcoal uppercase">
                    Atelier Noir
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-charcoal hover:text-walnut"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="mt-5 flex w-full items-center gap-2.5 border border-stone bg-white/60 px-3.5 py-2.5 text-left text-xs tracking-[0.14em] text-charcoal/70 uppercase"
              >
                <Search className="h-4 w-4 text-charcoal/60" strokeWidth={1.5} />
                <span>Search objects...</span>
              </button>

              <nav className="mt-5 flex flex-col divide-y divide-stone/60" aria-label="Mobile">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex min-h-[44px] items-center justify-between text-sm tracking-[0.16em] uppercase transition-colors ${
                        isActive
                          ? "font-medium text-walnut"
                          : "text-charcoal/85 hover:text-charcoal"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-charcoal/35" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-stone pt-4">
              <div className="flex flex-col gap-2.5 text-xs tracking-[0.16em] uppercase">
                <Link
                  href="/wishlist"
                  className="flex items-center justify-between py-1 text-charcoal hover:text-walnut"
                >
                  <span>Wishlist</span>
                  <span>({isHydrated ? wishlistCount : 0})</span>
                </Link>
                <Link
                  href="/cart"
                  className="flex items-center justify-between py-1 text-charcoal hover:text-walnut"
                >
                  <span>Shopping Bag</span>
                  <span>({isHydrated ? cartCount : 0})</span>
                </Link>
              </div>
              <p className="mt-5 text-[11px] text-charcoal/55">
                18 Mercer Street, New York, NY 10013
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
