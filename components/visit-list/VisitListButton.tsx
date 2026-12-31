"use client";

import { useState } from "react";
import { Bookmark, Check } from "lucide-react";
import { useVisitList, VisitListItem } from "./VisitListContext";

export function VisitListButton({ item }: { item: VisitListItem }) {
  const { hasItem, addItem, removeItem } = useVisitList();
  const [notice, setNotice] = useState<string | null>(null);
  const saved = hasItem(item.id);

  const handleClick = () => {
    setNotice(null);
    if (saved) {
      removeItem(item.id);
      return;
    }
    const res = addItem(item);
    if (!res.ok && res.reason) {
      setNotice(res.reason);
    }
  };

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleClick}
        className={`flex h-12 w-full items-center justify-center gap-2 border px-6 text-xs tracking-[0.2em] uppercase transition ${
          saved
            ? "border-gold-champagne bg-gold-antique/15 text-gold-champagne"
            : "border-white/20 text-ivory hover:border-gold-champagne hover:text-gold-champagne"
        }`}
      >
        {saved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        <span>{saved ? "Saved in Store Visit List" : "Save for Store Visit"}</span>
      </button>
      {notice && <p className="text-xs text-gold-champagne">{notice}</p>}
    </div>
  );
}
