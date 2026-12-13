"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import Photo from "./Photo";
import { productSrc } from "@/lib/images";
import { money } from "@/lib/format";
import { orderMessage } from "@/lib/whatsapp";
import { SITE, waLink } from "@/lib/site";
import { BagIcon, CheckIcon, CloseIcon, MinusIcon, PlusIcon, WhatsappIcon } from "./Icons";

export function Toast() {
  const { toast, dismissToast, openCart } = useCart();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite" key={toast.at}>
      <CheckIcon size={18} />
      <span>{toast.text}</span>
      <button
        type="button"
        className="toast__btn"
        onClick={() => {
          dismissToast();
          openCart();
        }}
      >
        View cart
      </button>
    </div>
  );
}

export default function CartDrawer() {
  const { open, closeCart, lines, count, total, savings, setQty, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState("pickup");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKey(e) {
      if (e.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, closeCart]);

  const hasItems = lines.length > 0;
  const message = hasItems ? orderMessage({ lines: lines.map((l) => ({ product: l.product, q: l.q, opt: l.opt })), name: name.trim(), phone: phone.trim(), mode, note: note.trim() }) : "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <>
      <div className={`scrim${open ? " is-on" : ""}`} onClick={closeCart} aria-hidden="true" />
      <aside className={`drawer${open ? " is-on" : ""}`} role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer__head">
          <h2>Your cart {count > 0 && <span className="drawer__count">{count}</span>}</h2>
          <button ref={closeRef} type="button" className="icon-btn" onClick={closeCart} aria-label="Close cart" tabIndex={open ? 0 : -1}>
            <CloseIcon />
          </button>
        </div>

        <div className="drawer__body">
          {!hasItems ? (
            <div className="drawer__empty">
              <BagIcon size={44} />
              <p>Your cart is empty.</p>
              <Link href="/shop" className="btn btn--primary" onClick={closeCart}>
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="cart-lines">
              {lines.map((l) => (
                <li key={l.key} className="cart-line">
                  <div className="cart-line__photo ph">
                    <Photo src={productSrc(l.product.image)} alt={l.product.name} sizes="72px" />
                  </div>
                  <div className="cart-line__main">
                    <Link href={`/product/${l.product.slug}`} onClick={closeCart} className="cart-line__name">
                      {l.product.name}
                    </Link>
                    {l.opt && (
                      <span className="cart-line__opt">
                        {l.product.options.label}: {l.opt}
                      </span>
                    )}
                    <div className="cart-line__row">
                      <div className="stepper stepper--sm">
                        <button type="button" onClick={() => setQty(l.key, l.q - 1)} aria-label={`Fewer ${l.product.name}`}>
                          <MinusIcon size={14} />
                        </button>
                        <output>{l.q}</output>
                        <button type="button" onClick={() => setQty(l.key, l.q + 1)} aria-label={`More ${l.product.name}`}>
                          <PlusIcon size={14} />
                        </button>
                      </div>
                      <strong>{money(l.product.price * l.q)}</strong>
                    </div>
                  </div>
                  <button type="button" className="cart-line__remove" onClick={() => remove(l.key)} aria-label={`Remove ${l.product.name}`}>
                    <CloseIcon size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hasItems && (
          <div className="drawer__foot">
            <div className="totals">
              <div>
                <span>Total</span>
                <strong>{money(total)}</strong>
              </div>
              {savings > 0 && <p className="totals__save">You save {money(savings)} with current offers</p>}
            </div>

            <div className="field-row">
              <label className="field">
                <span>Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label className="field">
                <span>Phone</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" />
              </label>
            </div>

            <div className="segmented" role="group" aria-label="Pick up or delivery">
              <button type="button" aria-pressed={mode === "pickup"} onClick={() => setMode("pickup")}>
                Pick up
              </button>
              <button type="button" aria-pressed={mode === "delivery"} onClick={() => setMode("delivery")}>
                Delivery request
              </button>
            </div>

            <label className="field">
              <span>Note (optional)</span>
              <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Grade, preferred colours, delivery address" />
            </label>

            <a className="btn btn--whatsapp btn--block" href={waLink(message)} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon /> Send order on WhatsApp
            </a>
            <p className="fine">
              Your order opens in WhatsApp as a message to {SITE.phone}. We reply to confirm stock, the total and pick up or delivery details.
            </p>
            <div className="drawer__links">
              <button type="button" className="link-btn" onClick={copy}>
                {copied ? "Copied" : "Copy order text"}
              </button>
              <button type="button" className="link-btn" onClick={clear}>
                Empty cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
