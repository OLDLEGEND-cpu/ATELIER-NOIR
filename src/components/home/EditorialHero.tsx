"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

interface HeroSlide {
  num: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
}

const SLIDES: HeroSlide[] = [
  {
    num: "01",
    label: "Living",
    eyebrow: "Autumn / Winter Architectural Edition",
    headline: "Objects for considered living.",
    description:
      "Hand-planed European oak, unfilled Roman travertine, and unbleached Belgian linen. Furniture conceived as quiet architecture for the modern residence.",
    ctaLabel: "Explore Catalogue",
    ctaHref: "/shop",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    alt: "Minimalist architectural living room featuring travertine and warm oak furniture",
  },
  {
    num: "02",
    label: "Dining",
    eyebrow: "Monolith Collection · Tivoli & Milan",
    headline: "Monumental forms for gathering.",
    description:
      "Wide-plank kiln-dried white oak tables and steam-bent walnut seating joined with traditional wedged tenons built to endure generations.",
    ctaLabel: "View Dining",
    ctaHref: "/dining",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=2000&q=85",
    alt: "Architectural oak dining table in warm natural daylight",
  },
  {
    num: "03",
    label: "Workspace",
    eyebrow: "Atelier Line · Private Study",
    headline: "Quiet precision for focused work.",
    description:
      "American black walnut writing desks with flush saddle-leather blotters, concealed cable routing, and diffused Spanish alabaster lighting.",
    ctaLabel: "Explore Workspace",
    ctaHref: "/workspace",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2000&q=85",
    alt: "Warm minimalist architectural workspace with walnut desk",
  },
];

export function EditorialHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDES[activeIndex];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-charcoal text-ivory"
    >
      {/* Crossfading Background Imagery */}
      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.num}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              idx === activeIndex ? "opacity-65" : "pointer-events-none opacity-0"
            }`}
          >
            <SafeImage
              src={slide.image}
              alt={slide.alt}
              priority={idx === 0}
              className="animate-hero-drift h-full w-full object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-charcoal/25" />
      </div>

      {/* Foreground Editorial Copy */}
      <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] flex-col justify-end px-4 py-14 sm:px-6 lg:min-h-[84vh] lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] tracking-[0.26em] text-bronze uppercase">
              {current.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.06] text-ivory sm:text-6xl lg:text-7xl">
              {current.headline}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-stone/90 sm:text-base">
              {current.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-2.5 bg-ivory px-7 py-3.5 text-xs tracking-[0.2em] text-charcoal uppercase transition-all duration-300 hover:bg-bronze hover:text-ivory"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2.5 border border-ivory/45 px-7 py-3.5 text-xs tracking-[0.2em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <span>View Collections</span>
              </Link>
            </div>
          </div>

          {/* Chapter Switcher */}
          <div className="flex flex-row gap-4 lg:col-span-4 lg:justify-end">
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group flex flex-1 flex-col items-start border-t pt-3 text-left transition-all lg:flex-initial lg:min-w-[92px] ${
                    isActive
                      ? "border-bronze text-ivory"
                      : "border-ivory/25 text-stone/60 hover:border-ivory/60 hover:text-ivory"
                  }`}
                >
                  <span className="text-[10px] tracking-[0.2em] uppercase">
                    {slide.num}
                  </span>
                  <span className="mt-1 font-serif text-base">
                    {slide.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
