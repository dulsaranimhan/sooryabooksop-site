"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import SearchBox from "./SearchBox";
import { useCart } from "./CartProvider";
import { GROUPS, CATEGORIES } from "@/lib/categories";
import { categoryCounts } from "@/lib/products";
import { BagIcon, ChevronDown, CloseIcon, MenuIcon } from "./Icons";

const counts = categoryCounts();

function CategoryColumns({ onNavigate }) {
  return (
    <div className="mega__grid">
      {GROUPS.map((g) => (
        <div key={g.id} className="mega__col">
          <h3>{g.label}</h3>
          <ul>
            {CATEGORIES.filter((c) => c.group === g.id).map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`} onClick={onNavigate}>
                  {c.label} <small>{counts[c.slug]}</small>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { count, openCart, bump } = useCart();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [bumping, setBumping] = useState(false);
  const wrap = useRef(null);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    }
    function onDown(e) {
      if (wrap.current && !wrap.current.contains(e.target)) setMega(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  useEffect(() => {
    if (!bump) return;
    setBumping(true);
    const t = setTimeout(() => setBumping(false), 600);
    return () => clearTimeout(t);
  }, [bump]);

  const is = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="header" ref={wrap}>
      <div className="container header__bar">
        <button type="button" className="icon-btn header__menu" onClick={() => setMobile(true)} aria-label="Open menu">
          <MenuIcon />
        </button>
        <Logo />

        <nav className="nav" aria-label="Main">
          <Link href="/shop" aria-current={pathname === "/shop" ? "page" : undefined}>
            Shop all
          </Link>
          <button type="button" className="nav__drop" aria-expanded={mega} aria-controls="mega" onClick={() => setMega((v) => !v)}>
            Categories <ChevronDown size={16} />
          </button>
          <Link href="/shop?sale=1" aria-current={pathname === "/shop" ? undefined : undefined}>
            Offers
          </Link>
          <Link href="/services" aria-current={is("/services") ? "page" : undefined}>
            Print and copy
          </Link>
          <Link href="/contact" aria-current={is("/contact") ? "page" : undefined}>
            Contact
          </Link>
        </nav>

        <div className="header__search">
          <SearchBox />
        </div>

        <button type="button" className={`cart-btn${bumping ? " is-bump" : ""}`} onClick={openCart} aria-label={`Open cart, ${count} items`}>
          <BagIcon />
          <span className="cart-btn__label">Cart</span>
          <span className="cart-btn__count">{count}</span>
        </button>
      </div>

      <div id="mega" className={`mega${mega ? " is-on" : ""}`} hidden={!mega}>
        <div className="container">
          <CategoryColumns onNavigate={() => setMega(false)} />
        </div>
      </div>

      {mobile && (
        <div className="mobile" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile__head">
            <Logo />
            <button type="button" className="icon-btn" onClick={() => setMobile(false)} aria-label="Close menu">
              <CloseIcon />
            </button>
          </div>
          <div className="mobile__search">
            <SearchBox />
          </div>
          <nav className="mobile__links" aria-label="Mobile">
            <Link href="/shop">Shop all</Link>
            <Link href="/shop?sale=1">Offers</Link>
            <Link href="/services">Print and copy</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <CategoryColumns onNavigate={() => setMobile(false)} />
        </div>
      )}
    </header>
  );
}
