import { Collection } from "@/types";

export const COLLECTIONS: Collection[] = [
  {
    id: "col-monolith",
    name: "Monolith",
    slug: "monolith",
    subtitle: "Architectural mass in solid timber and travertine",
    description:
      "Grounded by generous proportions and quiet tectonic weight, the Monolith collection celebrates raw stone, kiln-dried oak, and honest joinery.",
    editorialNote:
      "Conceived in our Milan and New York studios, Monolith strips away ornament to let geological veining and hand-planed timber speak without interruption.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    productIds: ["p2", "p3", "p5", "p12", "p13", "p15", "p23"],
  },
  {
    id: "col-solstice",
    name: "Solstice",
    slug: "solstice",
    subtitle: "Warm linen, brushed bronze, and soft organic curves",
    description:
      "Designed for unhurried living, Solstice pairs tactile Belgian textiles and bouclé upholstery with sculpted hardwood frames that invite daily touch.",
    editorialNote:
      "Inspired by late-afternoon light across Mediterranean limestone, each silhouette balances enveloping comfort with disciplined architectural lines.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=85",
    productIds: ["p1", "p4", "p6", "p9", "p11", "p14"],
  },
  {
    id: "col-atelier-line",
    name: "Atelier Line",
    slug: "atelier-line",
    subtitle: "Precision joinery for focused work and quiet study",
    description:
      "A disciplined study in proportion and utility. Atelier Line brings residential warmth to the private library, studio, and architectural workspace.",
    editorialNote:
      "Every desk, stool, and luminaire is engineered with concealed cable routing, saddle-leather inlays, and patinated bronze hardware.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=85",
    productIds: ["p16", "p18", "p19", "p20", "p21", "p22"],
  },
  {
    id: "col-nocturne",
    name: "Nocturne",
    slug: "nocturne",
    subtitle: "Sculptural forms crafted for serene evening repose",
    description:
      "Deep smoked oak, oiled American walnut, and softly diffused alabaster define Nocturne—an intimate collection for bedrooms and dining rooms after dusk.",
    editorialNote:
      "Finished with natural matte oils that deepen in tone over decades, Nocturne pieces are built as future heirlooms.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    productIds: ["p7", "p8", "p10", "p17", "p24"],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
