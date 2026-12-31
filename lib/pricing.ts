import type { GoldRates } from "@/data/rates";
import type { Product } from "@/data/types";

/**
 * CA-CONFIRMABLE PRICING RULES
 * Adjust GST and default making charge rules once confirmed by the store's CA.
 */
export const PRICING_CONFIG = {
  gstRate: 0.03,
  defaultMakingChargePercent: undefined as number | undefined,
};

export interface PriceEstimate {
  metalValue: number;
  stoneValue: number;
  makingCharges: number;
  gst: number;
  total: number;
}

export function getTodayIST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function parseGrams(weight?: string): number | null {
  if (!weight) return null;
  const match = weight.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const val = Number.parseFloat(match[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

function getRateForPurity(purity: string | undefined, rates: GoldRates): number | null {
  if (!purity) return null;
  const upper = purity.toUpperCase();
  if (upper.includes("24K") || upper.includes("999")) return rates.rate24k ?? null;
  if (upper.includes("22K") || upper.includes("916")) return rates.rate22k ?? null;
  if (upper.includes("18K") || upper.includes("750")) return rates.rate18k ?? null;
  return null;
}

export function calculatePriceEstimate(
  product: Pick<Product, "purity" | "netWeight" | "makingChargePercent" | "stoneValue">,
  rates: GoldRates,
  todayIST: string = getTodayIST()
): PriceEstimate | null {
  if (!rates.date || rates.date !== todayIST) return null;

  const grams = parseGrams(product.netWeight);
  const ratePerGram = getRateForPurity(product.purity, rates);
  const makingPercent =
    product.makingChargePercent ?? PRICING_CONFIG.defaultMakingChargePercent;

  if (grams === null || ratePerGram === null || makingPercent === undefined) {
    return null;
  }

  const metalValue = Math.round(grams * ratePerGram);
  const stoneValue = Math.round(product.stoneValue ?? 0);
  const makingCharges = Math.round((metalValue * makingPercent) / 100);
  const subtotal = metalValue + stoneValue + makingCharges;
  const gst = Math.round(subtotal * PRICING_CONFIG.gstRate);
  const total = subtotal + gst;

  return { metalValue, stoneValue, makingCharges, gst, total };
}
