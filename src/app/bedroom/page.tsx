import type { Metadata } from "next";
import { RoomPageView } from "@/components/products/RoomPageView";

export const metadata: Metadata = {
  title: "Bedroom",
  description:
    "Architectural oak platform beds, floating walnut nightstands, and serene evening lighting.",
};

export default function BedroomPage() {
  return (
    <RoomPageView
      category="bedroom"
      eyebrow="Spatial Study 02"
      title="Bedroom"
      description="Cantilevered white oak platforms, mitered walnut nightstands, and wheel-thrown stoneware lighting designed for quiet evening repose."
      heroImage="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85"
    />
  );
}
