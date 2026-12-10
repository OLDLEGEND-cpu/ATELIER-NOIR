"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-stone bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-ivory/30 font-serif text-xs tracking-widest text-ivory">
                AN
              </span>
              <span className="font-serif text-xl tracking-[0.22em] uppercase">
                Atelier Noir
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone/80">
              Objects for considered living. Architectural furniture crafted
              from solid timber, Roman travertine, and natural Belgian
              textiles.
            </p>

            {/* Newsletter Form */}
            <div className="mt-8 max-w-md">
              <p className="text-[11px] tracking-[0.2em] text-bronze uppercase">
                The Atelier Dispatch
              </p>
              <p className="mt-1.5 text-xs text-stone/75">
                Receive seasonal collection notes, studio essays, and private
                showroom invitations.
              </p>

              {subscribed ? (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2.5 border border-bronze/40 bg-ivory/5 px-4 py-3 text-xs text-ivory"
                >
                  <Check className="h-4 w-4 text-bronze" />
                  <span>
                    Thank you. You are subscribed to the Atelier Dispatch
                    (concept demo).
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-4">
                  <div className="flex border-b border-stone/40 pb-2 focus-within:border-bronze">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Enter your email address"
                      className="w-full bg-transparent text-sm text-ivory placeholder:text-stone/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="inline-flex items-center gap-1.5 text-xs tracking-[0.18em] text-bronze uppercase transition-colors hover:text-ivory"
                    >
                      <span>Join</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="mt-2 text-xs text-bronze">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-sans tracking-[0.2em] text-bronze uppercase">
                Showroom
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone/80">
                <li>
                  <Link href="/shop" className="hover:text-ivory">
                    All Objects
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="hover:text-ivory">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link href="/living-room" className="hover:text-ivory">
                    Living Room
                  </Link>
                </li>
                <li>
                  <Link href="/bedroom" className="hover:text-ivory">
                    Bedroom
                  </Link>
                </li>
                <li>
                  <Link href="/dining" className="hover:text-ivory">
                    Dining
                  </Link>
                </li>
                <li>
                  <Link href="/workspace" className="hover:text-ivory">
                    Workspace
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-sans tracking-[0.2em] text-bronze uppercase">
                Maison
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone/80">
                <li>
                  <Link href="/about" className="hover:text-ivory">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="hover:text-ivory">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ivory">
                    Contact &amp; Inquiries
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-ivory">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-ivory">
                    Shopping Bag
                  </Link>
                </li>
                <li>
                  <Link href="/checkout" className="hover:text-ivory">
                    Checkout Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-sans tracking-[0.2em] text-bronze uppercase">
                Flagship Atelier
              </h3>
              <address className="mt-4 space-y-2 text-sm not-italic text-stone/80">
                <p>18 Mercer Street</p>
                <p>New York, NY 10013, USA</p>
                <p className="pt-2">
                  <a
                    href="mailto:hello@ateliernoir.example"
                    className="hover:text-ivory"
                  >
                    hello@ateliernoir.example
                  </a>
                </p>
                <p>+1 (212) 555-0148</p>
                <p className="pt-2 text-xs text-stone/55">
                  Tue – Sat: 10:00 – 18:00
                </p>
              </address>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-stone/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} ATELIER NOIR. Luxury Furniture
            Concept Showroom.
          </p>
          <p>
            Concept demonstration only &mdash; all pricing, orders, and
            inquiries are simulated.
          </p>
        </div>
      </div>
    </footer>
  );
}
