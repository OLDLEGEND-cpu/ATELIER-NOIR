import type { Metadata } from "next";
import { RoomPageView } from "@/components/products/RoomPageView";

export const metadata: Metadata = {
  title: "Living Room",
  description:
    "Low-slung linen sofas, sculpted walnut lounge chairs, and monolithic travertine coffee tables.",
};

export default function LivingRoomPage() {
  return (
    <RoomPageView
      category="living-room"
      eyebrow="Spatial Study 01"
      title="Living Room"
      description="Low-slung Belgian linen seating, solid walnut lounge chairs, and unfilled Roman travertine tables conceived for unhurried conversation."
      heroImage="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1800&q=85"
    />
  );
}
