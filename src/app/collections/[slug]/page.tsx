import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SafeImage } from "@/components/ui/SafeImage";

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };
  return {
    title: `${collection.name} Collection`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const products = getProductsByCollection(collection.slug);

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0">
          <SafeImage
            src={collection.image}
            alt={collection.name}
            priority
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/25" />
        </div>

        <div className="relative mx-auto flex min-h-[46vh] max-w-[1440px] flex-col justify-end px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <Link
            href="/collections"
            className="mb-6 inline-flex items-center gap-2 text-xs tracking-[0.18em] text-stone uppercase hover:text-ivory"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Collections</span>
          </Link>
          <p className="text-[11px] tracking-[0.22em] text-bronze uppercase">
            Collection · {products.length} Objects
          </p>
          <h1 className="mt-2 font-serif text-4xl text-ivory sm:text-5xl lg:text-6xl">
            {collection.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone/90 sm:text-base">
            {collection.description}
          </p>
        </div>
      </section>

      <section className="border-b border-stone bg-ivory-dark/40 py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="max-w-3xl font-serif text-xl italic leading-relaxed text-charcoal/85 sm:text-2xl">
            &ldquo;{collection.editorialNote}&rdquo;
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
