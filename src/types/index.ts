export type RoomCategory = "living-room" | "bedroom" | "dining" | "workspace";

export interface FinishOption {
  name: string;
  hex: string;
}

export interface ProductDimensions {
  summary: string;
  width: string;
  depth: string;
  height: string;
  seatHeight?: string;
  weight?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: RoomCategory;
  subcategory: string;
  collection: string;
  collectionSlug: string;
  price: number;
  shortDescription: string;
  description: string;
  images: string[];
  materials: string[];
  finishes: FinishOption[];
  dimensions: ProductDimensions;
  care: string;
  sku: string;
  tags: string[];
  featured: boolean;
  leadTime: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  editorialNote: string;
  image: string;
  productIds: string[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  image: string;
  publishedAt: string;
  readTime: string;
  author: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  project: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  finish: string;
  quantity: number;
  sku: string;
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "alphabetical";

export type PriceRange = "all" | "under-1500" | "1500-3500" | "3500-6000" | "over-6000";
