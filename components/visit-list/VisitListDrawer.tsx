"use client";

import Link from "next/link";
import { useState } from "react";
import { Bookmark, MessageCircle, Trash2, X } from "lucide-react";
import { useVisitList } from "./VisitListContext";
import { buildVisitListEnquiryLink } from "@/lib/whatsapp";

export function VisitListDrawer() {
  const { items, removeItem, clearList } = useVisitList();
  const [open, setOpen] = useState(false);

  if (items.length === 0 && !open) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open store visit list (${items.length} saved)`}
        className="showroom-glass fixed bottom-5 left-5 z-40 flex h-12 items-center gap-2 rounded-full border border-gold-antique/50 px-5 text-xs tracking-[0.18em] text-ivory uppercase shadow-2xl transition hover:border-gold-champagne"
      >
        <Bookmark className="h-4 w-4 text-gold-champagne" />
        <span>Visit List ({items.length}/5)</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Store Visit List"
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/70 backdrop-blur-sm sm:items-stretch"
        >
          <div className="flex h-[80vh] w-full flex-col border-t border-white/15 bg-obsidian p-6 sm:h-full sm:max-w-md sm:border-t-0 sm:border-l">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-2xl text-ivory">
                Store Visit List ({items.length}/5)
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close store visit list"
                className="flex h-10 w-10 items-center justify-center text-secondary hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-3 overflow-y-auto">
              {items.length === 0 ? (
                <p className="text-sm text-secondary">
                  Save up to 5 pieces to enquire together or try on during your
                  showroom visit.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-sm border border-white/10 bg-graphite/60 p-4"
                  >
                    <div>
                      <Link
                        href={`/jewellery/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="font-editorial text-lg text-ivory hover:text-gold-champagne"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-secondary">
                        {item.id} · {item.collectionName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center text-secondary hover:text-ivory"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                <a
                  href={buildVisitListEnquiryLink(items)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 bg-gold-antique px-5 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send List on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={clearList}
                  className="flex h-10 w-full items-center justify-center text-xs tracking-[0.18em] text-secondary uppercase hover:text-ivory"
                >
                  Clear List
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
