/**
 * Minimum order quantity (MOQ) maths, shared by the MOQ calculator and the
 * crawlable MOQ table on /check-moq so both always show the same numbers.
 *
 * MOQ is 350 kg per order (confirmed by the marketing team, 2026-11-30).
 * Pouch counts are estimates from typical laminate thickness per format and
 * an average laminate density, so they are labelled "about" everywhere.
 */
export const MOQ_KG = 350;
export const LIMITS = { pouchW: [80, 300], pouchL: [100, 450], rollW: [100, 1300], colours: 9 } as const;
/** Grams of laminate per m² per micron (average of PET ~1.39 and PE ~0.92 layers). */
const G_PER_M2_PER_MICRON = 1.05;

export type FormatKey = "rolls" | "standup" | "zipper" | "pillow" | "centre" | "gusset" | "spout";
export const FORMATS: Record<FormatKey, { label: string; name: string; microns: number; pouch: boolean }> = {
  rolls: { label: "printed laminate rolls", name: "Printed laminate rolls", microns: 70, pouch: false },
  standup: { label: "stand-up pouches", name: "Stand-up pouch", microns: 100, pouch: true },
  zipper: { label: "zipper pouches", name: "Zipper pouch", microns: 110, pouch: true },
  pillow: { label: "pillow pouches", name: "Pillow pouch", microns: 60, pouch: true },
  centre: { label: "centre-seal pouches", name: "Centre-seal pouch", microns: 70, pouch: true },
  gusset: { label: "gusset pouches", name: "Gusset pouch", microns: 100, pouch: true },
  spout: { label: "spout pouches", name: "Spout pouch", microns: 120, pouch: true },
};

export const SIZES = [
  { key: "50", label: "50 g", w: 100, l: 150 },
  { key: "100", label: "100 g", w: 120, l: 180 },
  { key: "250", label: "250 g", w: 150, l: 230 },
  { key: "500", label: "500 g", w: 190, l: 280 },
  { key: "1000", label: "1 kg", w: 230, l: 330 },
  { key: "custom", label: "custom size", w: 0, l: 0 },
] as const;

export type Unit = "pieces" | "kg";

export const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Estimated grams of laminate in one pouch: two faces plus about 15% for seals, gussets and trim. */
export const gramsPerPouch = (format: FormatKey, w: number, l: number) =>
  ((2 * w * l) / 1e6) * FORMATS[format].microns * G_PER_M2_PER_MICRON * 1.15;

/** Smallest order (in the chosen unit) that reaches the 350 kg MOQ, pieces rounded up to the next 1,000. */
export const minQtyFor = (format: FormatKey, w: number, l: number, unit: Unit) => {
  if (unit === "kg" || !FORMATS[format].pouch) return MOQ_KG;
  const g = gramsPerPouch(format, w, l);
  return g > 0 ? Math.ceil((MOQ_KG * 1000) / g / 1000) * 1000 : 0;
};

/** Preset pack sizes only (no custom), for the MOQ table. */
export const PRESET_SIZES = SIZES.filter((s) => s.key !== "custom");

/** Minimum pieces for a preset size and pouch format. */
export const minPieces = (format: FormatKey, sizeKey: string) => {
  const s = PRESET_SIZES.find((x) => x.key === sizeKey);
  return s ? minQtyFor(format, s.w, s.l, "pieces") : 0;
};
