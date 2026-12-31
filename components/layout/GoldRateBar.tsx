"use client";

import { useState } from "react";
import { GOLD_RATES } from "@/data/rates";
import { getTodayIST } from "@/lib/pricing";

export function GoldRateBar() {
  const [todayIST] = useState(() =>
    typeof window !== "undefined" ? getTodayIST() : ""
  );

  const isToday = Boolean(GOLD_RATES.date) && GOLD_RATES.date === todayIST;

  const entries = [
    GOLD_RATES.rate24k ? { label: "24K", value: GOLD_RATES.rate24k } : null,
    GOLD_RATES.rate22k ? { label: "22K", value: GOLD_RATES.rate22k } : null,
    GOLD_RATES.rate18k ? { label: "18K", value: GOLD_RATES.rate18k } : null,
  ].filter((item): item is { label: string; value: number } => item !== null);

  if (!isToday || entries.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-white/10 bg-graphite/90 px-4 py-2 text-xs text-secondary">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="tracking-[0.18em] text-gold-champagne uppercase">
            Indicative Gold Rate ({GOLD_RATES.date})
          </span>
          {entries.map((item) => (
            <span key={item.label} className="text-ivory">
              {item.label}: ₹{item.value.toLocaleString("en-IN")}/g
            </span>
          ))}
        </div>
        <span className="text-[11px] text-muted">
          Indicative per gram · Confirm in store
        </span>
      </div>
    </div>
  );
}
