import type { Metadata } from "next";
import { RoomPageView } from "@/components/products/RoomPageView";

export const metadata: Metadata = {
  title: "Workspace",
  description:
    "Walnut writing desks, aniline leather task seating, and modular architectural shelving.",
};

export default function WorkspacePage() {
  return (
    <RoomPageView
      category="workspace"
      eyebrow="Spatial Study 04"
      title="Workspace"
      description="Precision walnut writing desks with saddle-leather inlays, ergonomic studio seating, and open library shelving for focused work."
      heroImage="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1800&q=85"
    />
  );
}
