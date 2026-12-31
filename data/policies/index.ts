export interface PolicySection {
  title: string;
  summary: string;
}

export interface StorePolicies {
  hallmarking?: PolicySection;
  certification?: PolicySection;
  exchange?: PolicySection;
  buyback?: PolicySection;
  repairs?: PolicySection;
  /** Owner-confirmed deduction percentage for old gold exchange estimates. */
  oldGoldDeductionPercent?: number;
}

/**
 * Verified store policies supplied by the owner.
 * Leave any section undefined until confirmed; missing sections are hidden.
 */
export const STORE_POLICIES: StorePolicies = {};
