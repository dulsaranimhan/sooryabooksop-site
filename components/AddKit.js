"use client";

import { useState, useEffect } from "react";
import { useCart } from "./CartProvider";
import { CheckIcon, PlusIcon } from "./Icons";

export default function AddKit({ kit }) {
  const { addMany, openCart } = useCart();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <button
      type="button"
      className="btn btn--primary"
      onClick={() => {
        addMany(kit.lines.map((l) => ({ id: l.product.id, opt: l.opt, q: l.qty })), `${kit.title} kit added to your cart`);
        setDone(true);
        openCart();
      }}
    >
      {done ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
      {done ? "Added" : "Add kit to cart"}
    </button>
  );
}
