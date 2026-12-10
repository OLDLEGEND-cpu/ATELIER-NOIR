"use client";

import React, { useMemo, useState } from "react";
import { ARTICLES } from "@/data/articles";
import { SafeImage } from "@/components/ui/SafeImage";

const CATEGORIES = [
  "All",
  "Materials",
  "Interior Styling",
  "Craftsmanship",
  "Minimalist Living",
  "Modern Architecture",
  "Design Inspiration",
];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles = useMemo(() => {
    if (activeCategory === "All") return ARTICLES;
    return ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="animate-fade-in">
      <section className="border-b border-stone bg-ivory-dark/40 py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            Editorial Publication
          </p>
          <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            The Journal
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Essays and studio notes on architectural proportion, natural stone,
            solid timber joinery, and considered living.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={active}
                  className={`border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "border-charcoal bg-charcoal text-ivory"
                      : "border-stone bg-ivory text-charcoal/80 hover:border-charcoal"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] space-y-20 px-4 sm:px-6 lg:px-10">
          {filteredArticles.map((article, idx) => (
            <article
              key={article.id}
              id={article.slug}
              className="grid grid-cols-1 items-start gap-8 border-b border-stone pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
            >
              <div className="aspect-[16/10] overflow-hidden bg-stone-light lg:col-span-5">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  priority={idx < 2}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.18em] text-charcoal/60 uppercase">
                  <span className="text-walnut">{article.category}</span>
                  <span>&middot;</span>
                  <span>{article.publishedAt}</span>
                  <span>&middot;</span>
                  <span>{article.readTime}</span>
                </div>

                <h2 className="mt-3 font-serif text-3xl leading-snug text-charcoal sm:text-4xl">
                  {article.title}
                </h2>
                <p className="mt-2 text-xs tracking-[0.12em] text-charcoal/55 uppercase">
                  By {article.author}
                </p>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal/80">
                  {article.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
