import { BOOTHS, type BoothGeometry } from "@/lib/booth-map/geometry";

export const BOOTHS_LOOKUP: Record<string, BoothGeometry> = Object.fromEntries(
  BOOTHS.map((b) => [b.code, b])
);
