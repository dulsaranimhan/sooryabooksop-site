"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { byId } from "@/lib/products";

const CartContext = createContext(null);
const KEY = "soorya_cart_v2";

/** Rebuilds a safe cart from whatever is in localStorage, dropping unknown products and bad options. */
function sanitize(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const l of raw) {
    const p = l && byId.get(l.id);
    if (!p) continue;
    const q = Math.max(1, Math.min(99, parseInt(l.q, 10) || 1));
    const opt = p.options ? (p.options.values.includes(l.opt) ? l.opt : p.options.values[0]) : "";
    const key = `${p.id}|${opt}`;
    const existing = out.find((x) => x.key === key);
    if (existing) existing.q = Math.min(99, existing.q + q);
    else out.push({ key, id: p.id, opt, q });
  }
  return out;
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    try {
      setLines(sanitize(JSON.parse(localStorage.getItem(KEY) || "[]")));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines.map(({ id, opt, q }) => ({ id, opt, q }))));
    } catch {}
  }, [lines, ready]);

  useEffect(() => {
    function onStorage(e) {
      if (e.key !== KEY) return;
      try {
        setLines(sanitize(JSON.parse(e.newValue || "[]")));
      } catch {}
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const addMany = useCallback((items, message) => {
    setLines((prev) => {
      const next = prev.map((l) => ({ ...l }));
      for (const { id, opt = "", q = 1 } of items) {
        const p = byId.get(id);
        if (!p) continue;
        const o = p.options ? (p.options.values.includes(opt) ? opt : p.options.values[0]) : "";
        const key = `${id}|${o}`;
        const found = next.find((l) => l.key === key);
        if (found) found.q = Math.min(99, found.q + q);
        else next.push({ key, id, opt: o, q: Math.min(99, q) });
      }
      return next;
    });
    setBump((b) => b + 1);
    if (message) setToast({ text: message, at: Date.now() });
  }, []);

  const add = useCallback(
    (id, opt = "", q = 1) => {
      const p = byId.get(id);
      addMany([{ id, opt, q }], p ? `${p.name} added to your cart` : "Added to your cart");
    },
    [addMany]
  );

  const setQty = useCallback((key, q) => {
    setLines((prev) =>
      prev.flatMap((l) => (l.key !== key ? [l] : q < 1 ? [] : [{ ...l, q: Math.min(99, q) }]))
    );
  }, []);

  const remove = useCallback((key) => setLines((prev) => prev.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const detailed = lines.map((l) => ({ ...l, product: byId.get(l.id) }));
    const count = detailed.reduce((s, l) => s + l.q, 0);
    const total = detailed.reduce((s, l) => s + l.product.price * l.q, 0);
    const wasTotal = detailed.reduce((s, l) => s + (l.product.was || l.product.price) * l.q, 0);
    return {
      lines: detailed,
      count,
      total,
      savings: Math.max(0, wasTotal - total),
      ready,
      open,
      toast,
      bump,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      dismissToast: () => setToast(null),
      add,
      addMany,
      setQty,
      remove,
      clear,
    };
  }, [lines, ready, open, toast, bump, add, addMany, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
