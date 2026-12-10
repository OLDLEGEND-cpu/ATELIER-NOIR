import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The philosophy, craftsmanship, and architectural heritage behind ATELIER NOIR.",
};

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="border-b border-stone bg-ivory-dark/40 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
            The Maison
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
            Quiet architecture for the spaces we inhabit longest.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/75">
            Founded between New York and Milan, ATELIER NOIR is a design house
            dedicated to furniture that resists disposability. We work
            exclusively with solid FSC-certified hardwoods, unfilled Roman
            travertine, unlacquered bronze, and unbleached Belgian linen.
          </p>
        </div>
      </section>

      {/* Editorial Image & Story */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="aspect-[4/5] overflow-hidden bg-stone-light lg:col-span-6">
            <SafeImage
              src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=85"
              alt="Atelier Noir studio interior with natural oak and plaster"
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
              Material Provenance
            </p>
            <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
              Built with wedged joinery and living finishes.
            </h2>
            <p className="text-base leading-relaxed text-charcoal/80">
              Every dining table, platform bed, and writing desk in our
              catalogue is produced in limited studio runs. Rather than masking
              timber beneath synthetic polyurethane, we finish every piece with
              hand-rubbed botanical oils that allow the wood to breathe and
              deepen over decades.
            </p>
            <p className="text-base leading-relaxed text-charcoal/80">
              Our stonework is quarried in Tivoli and honed to a velvety matte
              finish with pores left open—honoring geological time rather than
              erasing it.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-stone pt-8 sm:grid-cols-3">
              <div>
                <h3 className="font-serif text-xl text-charcoal">
                  01. Restraint
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                  Disciplined silhouettes free from seasonal ornament.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-charcoal">
                  02. Permanence
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                  Mortise-and-tenon construction engineered for generations.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-charcoal">03. Patina</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                  Natural hides and bronzes that record daily life gracefully.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="border-t border-stone bg-charcoal py-20 text-ivory">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-bronze uppercase">
              Mercer Street Flagship
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ivory sm:text-4xl">
              Experience the materials in person.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-stone/80">
              Visit our New York showroom at 18 Mercer Street to inspect timber
              samples, travertine blocks, and Belgian linen swatches.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-ivory px-7 py-3.5 text-xs tracking-[0.18em] text-charcoal uppercase transition-colors hover:bg-bronze hover:text-ivory"
            >
              <span>Book a Private Viewing</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-ivory/40 px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase hover:border-ivory"
            >
              <span>Explore Catalogue</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
