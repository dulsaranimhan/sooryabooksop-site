"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { products } from "@/lib/products";
import { categoryBySlug } from "@/lib/categories";
import { productSrc } from "@/lib/images";
import { money } from "@/lib/format";
import Photo from "./Photo";
import { SearchIcon } from "./Icons";

export default function SearchBox({ autoFocus = false }) {
  const router = useRouter();
  const id = useId();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef(null);

  const results = useMemo(() => {
    const words = value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return products
      .filter((p) => {
        const hay = `${p.name} ${categoryBySlug.get(p.category)?.label || ""}`.toLowerCase();
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 6);
  }, [value]);

  useEffect(() => {
    function onDown(e) {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function submit(e) {
    e.preventDefault();
    setOpen(false);
    if (active >= 0 && results[active]) {
      router.push(`/product/${results[active].slug}`);
      return;
    }
    const q = value.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  const listId = `${id}-list`;
  return (
    <div className="search" ref={wrap}>
      <form role="search" onSubmit={submit}>
        <label htmlFor={`${id}-input`} className="sr-only">
          Search products
        </label>
        <SearchIcon className="search__icon" size={18} />
        <input
          id={`${id}-input`}
          type="search"
          value={value}
          autoFocus={autoFocus}
          autoComplete="off"
          placeholder="Search pens, bags, calculators"
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls={listId}
          aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
      </form>
      {open && value.trim() && (
        <div className="search__panel">
          {results.length > 0 ? (
            <ul id={listId} role="listbox">
              {results.map((p, i) => (
                <li key={p.id} id={`${id}-opt-${i}`} role="option" aria-selected={i === active}>
                  <a
                    href={`/product/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      router.push(`/product/${p.slug}`);
                    }}
                    className={i === active ? "is-active" : ""}
                  >
                    <span className="search__thumb ph">
                      <Photo src={productSrc(p.image)} alt="" sizes="44px" />
                    </span>
                    <span className="search__name">{p.name}</span>
                    <span className="search__price">{money(p.price)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="search__none">No products match &ldquo;{value.trim()}&rdquo;.</p>
          )}
          <button
            type="button"
            className="search__all"
            onClick={() => {
              setOpen(false);
              router.push(`/shop?q=${encodeURIComponent(value.trim())}`);
            }}
          >
            See all results for &ldquo;{value.trim()}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}
