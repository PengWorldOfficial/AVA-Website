"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { allProducts, type Product } from "@/data/products";
import {
  readEnquiry,
  writeEnquiry,
  type EnquiryLine,
} from "@/lib/enquiry";

type EnquiryItem = EnquiryLine & { product: Product };

type EnquiryContextValue = {
  lines: EnquiryLine[];
  items: EnquiryItem[];
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<EnquiryLine[]>([]);

  useEffect(() => {
    const sync = () => setLines(readEnquiry());
    sync();
    window.addEventListener("ava-enquiry-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("ava-enquiry-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const commit = useCallback((next: EnquiryLine[]) => {
    writeEnquiry(next);
    setLines(next);
  }, []);

  const add = useCallback(
    (id: string, qty = 1) => {
      const current = readEnquiry();
      const existing = current.find((line) => line.id === id);
      const next = existing
        ? current.map((line) =>
            line.id === id
              ? { ...line, qty: Math.min(999, line.qty + qty) }
              : line,
          )
        : [...current, { id, qty }];
      commit(next);
    },
    [commit],
  );

  const setQty = useCallback(
    (id: string, qty: number) => {
      const current = readEnquiry();
      if (qty < 1) {
        commit(current.filter((line) => line.id !== id));
        return;
      }
      commit(
        current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(999, Math.floor(qty)) } : line,
        ),
      );
    },
    [commit],
  );

  const remove = useCallback(
    (id: string) => {
      commit(readEnquiry().filter((line) => line.id !== id));
    },
    [commit],
  );

  const clear = useCallback(() => commit([]), [commit]);

  const items = useMemo(
    () =>
      lines
        .map((line) => {
          const product = allProducts.find((item) => item.id === line.id);
          return product ? { ...line, product } : null;
        })
        .filter((item) => item !== null),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, items, add, setQty, remove, clear],
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within EnquiryProvider");
  }
  return context;
}
