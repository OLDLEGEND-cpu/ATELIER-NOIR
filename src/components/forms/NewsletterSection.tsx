"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="border-t border-stone bg-ivory-dark/60 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Private Dispatch
          </p>
          <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl lg:text-5xl">
            Notes from the Atelier
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Receive seasonal edition previews, material studies, and invitations
            to private viewings at our Mercer Street showroom.
          </p>

          {submitted ? (
            <div
              role="status"
              className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 border border-walnut/40 bg-ivory px-5 py-4 text-sm text-charcoal"
            >
              <Check className="h-4 w-4 text-walnut" />
              <span>
                Thank you for subscribing. Your address has been noted for our
                next seasonal dispatch (concept demo).
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 max-w-md"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="your@email.com"
                  className="flex-1 border border-stone bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-walnut focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-charcoal px-6 py-3 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {error && (
                <p
                  role="alert"
                  className="mt-2.5 text-left text-xs text-walnut"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
