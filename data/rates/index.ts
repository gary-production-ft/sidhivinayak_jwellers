export interface GoldRates {
  /** YYYY-MM-DD in Asia/Kolkata. Leave empty until today's rates are supplied. */
  date: string;
  rate24k?: number;
  rate22k?: number;
  rate18k?: number;
}

/**
 * Indicative daily gold rates per gram (INR).
 * Update `date` to today's YYYY-MM-DD (IST) and supply verified rates to display the rate bar.
 */
export const GOLD_RATES: GoldRates = {
  date: "",
};
