"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { SITE, waLink } from "@/lib/site";
import { money } from "@/lib/format";
import { orderMessage } from "@/lib/whatsapp";
import { BagIcon, MinusIcon, PlusIcon, WhatsappIcon } from "./Icons";

export default function AddToCart({ product }) {
  const { add, openCart } = useCart();
  const [opt, setOpt] = useState(product.options ? product.options.values[0] : "");
  const [qty, setQty] = useState(1);

  const buyNow = waLink(
    orderMessage({
      lines: [{ product, q: qty, opt }],
      mode: "pickup",
    })
  );

  return (
    <div className="buybox">
      {product.options && (
        <fieldset className="options">
          <legend>
            {product.options.label}: <strong>{opt}</strong>
          </legend>
          <div className="options__list">
            {product.options.values.map((v) => (
              <label key={v} className={`chip${v === opt ? " is-on" : ""}`}>
                <input type="radio" name="option" value={v} checked={v === opt} onChange={() => setOpt(v)} />
                {v}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="buybox__row">
        <div className="stepper" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Fewer">
            <MinusIcon size={16} />
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="More">
            <PlusIcon size={16} />
          </button>
        </div>
        <button
          type="button"
          className="btn btn--primary btn--lg"
          onClick={() => {
            add(product.id, opt, qty);
          }}
        >
          <BagIcon /> Add to cart · {money(product.price * qty)}
        </button>
      </div>

      <div className="buybox__alt">
        <a className="btn btn--whatsapp" href={buyNow} target="_blank" rel="noopener noreferrer">
          <WhatsappIcon /> Order this on WhatsApp
        </a>
        <button type="button" className="link-btn" onClick={openCart}>
          View cart
        </button>
      </div>
      <p className="fine">Stock and the final total are confirmed when we reply on WhatsApp ({SITE.phone}).</p>
    </div>
  );
}
