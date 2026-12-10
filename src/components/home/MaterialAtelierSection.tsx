"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MaterialStudy {
  id: string;
  name: string;
  origin: string;
  year0Hex: string;
  year10Hex: string;
  year0Note: string;
  year10Note: string;
  textureDetail: string;
  searchTerm: string;
}

const MATERIALS: MaterialStudy[] = [
  {
    id: "travertine",
    name: "Unfilled Roman Travertine",
    origin: "Tivoli, Italy",
    year0Hex: "#DDD5C7",
    year10Hex: "#CFC4B1",
    year0Note:
      "Chalky ivory tone with crisp, unfilled geological pores honed to a dry matte sheen.",
    year10Note:
      "Edges soften slightly with daily touch while mineral pores gather subtle architectural depth.",
    textureDetail: "Open-pore sedimentary limestone, sealed with breathable matte wax.",
    searchTerm: "Travertine",
  },
  {
    id: "walnut",
    name: "American Black Walnut",
    origin: "Appalachian Valley, USA",
    year0Hex: "#76543D",
    year10Hex: "#5B3E2B",
    year0Note:
      "Rich chocolate heartwood rubbed with cold-pressed linseed and botanical beeswax.",
    year10Note:
      "UV exposure and hand contact deepen the grain into a warm, luminous amber-umber patina.",
    textureDetail: "Kiln-dried solid timber joined with dry-fitted wedged tenons.",
    searchTerm: "Walnut",
  },
  {
    id: "linen",
    name: "Unbleached Belgian Linen",
    origin: "Flanders, Belgium",
    year0Hex: "#E6DFD3",
    year10Hex: "#DAD1C1",
    year0Note:
      "Crisp, heavyweight 620 gsm weave retaining the natural flax slub and oat-husk hue.",
    year10Note:
      "Fibers relax into an effortlessly draped, cloud-soft hand without losing structural tension.",
    textureDetail: "Long-staple flax woven on shuttle looms without optical brighteners.",
    searchTerm: "Linen",
  },
  {
    id: "bronze",
    name: "Unlacquered Brushed Bronze",
    origin: "Milan Foundry, Italy",
    year0Hex: "#A58A6A",
    year10Hex: "#6B5742",
    year0Note:
      "Directional hand-brushed satin luster with warm golden-taupe undertones.",
    year10Note:
      "Oxidizes naturally where touched most—darkening in recesses while burnishing along edges.",
    textureDetail: "Solid architectural bronze alloy left free of synthetic lacquer.",
    searchTerm: "Bronze",
  },
];

export function MaterialAtelierSection() {
  const [selectedId, setSelectedId] = useState("travertine");
  const [aged, setAged] = useState(false);

  const material =
    MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];
  const currentHex = aged ? material.year10Hex : material.year0Hex;

  return (
    <section className="border-b border-stone bg-ivory-dark/45 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Selector */}
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
              Material Archive
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl lg:text-5xl">
              Finishes designed to evolve.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
              We reject synthetic coatings that freeze materials in a showroom
              state. Inspect how our raw stones, timbers, hides, and metals
              mature over a decade of living.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MATERIALS.map((mat) => {
                const active = mat.id === selectedId;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setSelectedId(mat.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-3.5 border p-4 text-left transition-all ${
                      active
                        ? "border-charcoal bg-ivory shadow-xs"
                        : "border-stone bg-white/40 hover:border-charcoal/50"
                    }`}
                  >
                    <span
                      className="h-8 w-8 shrink-0 rounded-full border border-charcoal/20 transition-colors duration-500"
                      style={{
                        backgroundColor: aged ? mat.year10Hex : mat.year0Hex,
                      }}
                    />
                    <div>
                      <p className="font-serif text-lg text-charcoal">
                        {mat.name}
                      </p>
                      <p className="text-[10px] tracking-[0.16em] text-charcoal/55 uppercase">
                        {mat.origin}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Patina Card */}
          <div className="border border-stone bg-ivory p-8 sm:p-10 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-walnut uppercase">
                  Provenance · {material.origin}
                </p>
                <h3 className="mt-1 font-serif text-3xl text-charcoal">
                  {material.name}
                </h3>
              </div>

              {/* Year 0 vs Year 10 Toggle */}
              <div
                role="group"
                aria-label="Material age simulation"
                className="inline-flex border border-stone bg-ivory-dark/60 p-1"
              >
                <button
                  type="button"
                  onClick={() => setAged(false)}
                  aria-pressed={!aged}
                  className={`px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    !aged
                      ? "bg-charcoal text-ivory"
                      : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  Year 0
                </button>
                <button
                  type="button"
                  onClick={() => setAged(true)}
                  aria-pressed={aged}
                  className={`px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    aged
                      ? "bg-walnut text-ivory"
                      : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  Year 10 Patina
                </button>
              </div>
            </div>

            {/* Swatch & Observation */}
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div
                className="h-36 w-full shrink-0 border border-charcoal/15 transition-colors duration-700 sm:w-36"
                style={{ backgroundColor: currentHex }}
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] tracking-[0.18em] text-walnut uppercase">
                  {aged ? "After 10 Years of Use" : "Fresh from the Workshop"}
                </p>
                <p className="mt-2 text-base leading-relaxed text-charcoal">
                  {aged ? material.year10Note : material.year0Note}
                </p>
                <p className="mt-3 text-xs text-charcoal/60">
                  {material.textureDetail}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-stone pt-6">
              <span className="text-xs text-charcoal/55">
                Tone reference: {currentHex}
              </span>
              <Link
                href={`/shop?q=${encodeURIComponent(material.searchTerm)}`}
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:text-walnut"
              >
                <span>Pieces in {material.searchTerm}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
