import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-[11px] tracking-[0.22em] text-walnut uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">
        Object not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-charcoal/70">
        The page or furniture piece you are looking for may have moved or is no
        longer listed.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-xs tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-walnut"
      >
        <span>Explore Catalogue</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
