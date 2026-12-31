"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

export interface VisitListItem {
  id: string;
  name: string;
  slug: string;
  collectionName: string;
}

interface VisitListContextValue {
  items: VisitListItem[];
  storageAvailable: boolean;
  addItem: (item: VisitListItem) => { ok: boolean; reason?: string };
  removeItem: (id: string) => void;
  clearList: () => void;
  hasItem: (id: string) => boolean;
}

const STORAGE_KEY = "sidhivinayak_visit_list";
const MAX_ITEMS = 5;

const VisitListContext = createContext<VisitListContextValue | null>(null);

export function VisitListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<VisitListItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, MAX_ITEMS);
      }
    } catch {
      // localStorage unavailable
    }
    return [];
  });
  const [storageAvailable, setStorageAvailable] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const testKey = "__sv_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  });

  const persist = useCallback((next: VisitListItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStorageAvailable(false);
    }
  }, []);

  const addItem = useCallback(
    (item: VisitListItem) => {
      if (items.some((i) => i.id === item.id)) {
        return { ok: true };
      }
      if (items.length >= MAX_ITEMS) {
        return {
          ok: false,
          reason: `You can save up to ${MAX_ITEMS} pieces for a store visit.`,
        };
      }
      persist([...items, item]);
      return { ok: true };
    },
    [items, persist]
  );

  const removeItem = useCallback(
    (id: string) => {
      persist(items.filter((i) => i.id !== id));
    },
    [items, persist]
  );

  const clearList = useCallback(() => {
    persist([]);
  }, [persist]);

  const hasItem = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items]
  );

  return (
    <VisitListContext.Provider
      value={{ items, storageAvailable, addItem, removeItem, clearList, hasItem }}
    >
      {children}
    </VisitListContext.Provider>
  );
}

export function useVisitList() {
  const ctx = useContext(VisitListContext);
  if (!ctx) {
    throw new Error("useVisitList must be used within VisitListProvider");
  }
  return ctx;
}
