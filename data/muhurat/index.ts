export interface MuhuratDate {
  /** YYYY-MM-DD */
  date: string;
  occasion: string;
  timing?: string;
}

/**
 * Verified Muhurat dates supplied by the owner.
 * Leave empty until the owner provides confirmed dates.
 */
export const MUHURAT_DATES: MuhuratDate[] = [];
