import { RoomCategory } from "@/types";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const ROOM_LABELS: Record<RoomCategory, string> = {
  "living-room": "Living Room",
  bedroom: "Bedroom",
  dining: "Dining",
  workspace: "Workspace",
};

export function getRoomLabel(category: RoomCategory): string {
  return ROOM_LABELS[category] ?? category;
}
