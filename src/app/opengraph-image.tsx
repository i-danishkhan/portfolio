import { cardSize, CardImage } from "@/lib/og-card";

export const alt = "Muhammad Danish Khan, full-stack developer in Karachi";
export const size = cardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return CardImage();
}
