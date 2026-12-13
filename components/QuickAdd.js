"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { CheckIcon, PlusIcon } from "./Icons";

/** Adds a product in one tap. Products with options go to their page so the choice is explicit. */
export default function QuickAdd({ product }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1400);
    return () => clearTimeout(t);
  }, [done]);

  if (product.options) {
    return (
      <Link href={`/product/${product.slug}`} className="btn btn--sm btn--ghost">
        Choose
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={`btn btn--sm btn--primary${done ? " is-done" : ""}`}
      onClick={() => {
        add(product.id, "", 1);
        setDone(true);
      }}
      aria-label={`Add ${product.name} to cart`}
    >
      {done ? <CheckIcon size={16} /> : <PlusIcon size={16} />}
      {done ? "Added" : "Add"}
    </button>
  );
}
