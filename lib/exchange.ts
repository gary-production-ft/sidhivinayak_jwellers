import type { GoldRates } from "@/data/rates";
import { getTodayIST } from "./pricing";

export function calculateOldGoldExchange(params: {
  weightGrams: number;
  purity: "24K" | "22K" | "18K";
  rates: GoldRates;
  deductionPercent?: number;
  todayIST?: string;
}): number | null {
  const today = params.todayIST ?? getTodayIST();
  if (!params.rates.date || params.rates.date !== today) return null;
  if (params.deductionPercent === undefined) return null;
  if (!Number.isFinite(params.weightGrams) || params.weightGrams <= 0) return null;

  const rate =
    params.purity === "24K"
      ? params.rates.rate24k
      : params.purity === "22K"
        ? params.rates.rate22k
        : params.rates.rate18k;

  if (!rate) return null;

  const gross = params.weightGrams * rate;
  const net = gross * (1 - params.deductionPercent / 100);
  return Math.max(0, Math.round(net));
}
