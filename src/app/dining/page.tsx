import type { Metadata } from "next";
import { RoomPageView } from "@/components/products/RoomPageView";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Monumental European oak dining tables, steam-bent chairs, and alabaster linear pendants.",
};

export default function DiningPage() {
  return (
    <RoomPageView
      category="dining"
      eyebrow="Spatial Study 03"
      title="Dining"
      description="Wide-plank oak dining tables, woven paper-cord chairs, and travertine pedestals built for decades of hospitality."
      heroImage="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1800&q=85"
    />
  );
}
