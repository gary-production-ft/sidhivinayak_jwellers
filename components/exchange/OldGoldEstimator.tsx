"use client";

import { useState } from "react";
import { GOLD_RATES } from "@/data/rates";
import { STORE_POLICIES } from "@/data/policies";
import { calculateOldGoldExchange } from "@/lib/exchange";
import { getTodayIST } from "@/lib/pricing";

export function OldGoldEstimator() {
  const [todayIST] = useState(() =>
    typeof window !== "undefined" ? getTodayIST() : ""
  );
  const [weight, setWeight] = useState("");
  const [purity, setPurity] = useState<"24K" | "22K" | "18K">("22K");

  const deduction = STORE_POLICIES.oldGoldDeductionPercent;
  const hasTodayRate =
    Boolean(GOLD_RATES.date) && GOLD_RATES.date === todayIST;

  if (!hasTodayRate || deduction === undefined) {
    return null;
  }

  const parsedWeight = Number.parseFloat(weight);
  const estimate = calculateOldGoldExchange({
    weightGrams: parsedWeight,
    purity,
    rates: GOLD_RATES,
    deductionPercent: deduction,
    todayIST,
  });

  return (
    <section className="showroom-glass mt-12 rounded-sm p-7">
      <p className="text-xs tracking-[0.22em] text-gold-champagne uppercase">
        Old Gold Exchange Estimate
      </p>
      <h2 className="font-editorial mt-2 text-2xl text-ivory">
        Indicative Exchange Value
      </h2>
      <p className="mt-1 text-xs text-secondary">
        Subject to in-store testing and purity verification.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ex-weight"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Weight (Grams)
          </label>
          <input
            id="ex-weight"
            type="number"
            min="0.1"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g. 10"
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="ex-purity"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Purity
          </label>
          <select
            id="ex-purity"
            value={purity}
            onChange={(e) => setPurity(e.target.value as "24K" | "22K" | "18K")}
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
          >
            <option value="24K">24K</option>
            <option value="22K">22K</option>
            <option value="18K">18K</option>
          </select>
        </div>
      </div>

      {estimate !== null && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-xs text-secondary">Indicative Exchange Estimate</p>
          <p className="font-editorial mt-1 text-3xl text-gold-champagne">
            ₹{estimate.toLocaleString("en-IN")}
          </p>
        </div>
      )}
    </section>
  );
}
