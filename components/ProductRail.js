"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";

/** Horizontal scroller with previous/next buttons. Cards are passed in as children. */
export default function ProductRail({ label, children }) {
  const ref = useRef(null);

  function scroll(dir) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <div className="rail">
      <div className="rail__buttons">
        <button type="button" className="icon-btn icon-btn--ring" onClick={() => scroll(-1)} aria-label={`Previous ${label}`}>
          <ChevronLeft />
        </button>
        <button type="button" className="icon-btn icon-btn--ring" onClick={() => scroll(1)} aria-label={`Next ${label}`}>
          <ChevronRight />
        </button>
      </div>
      <div
        className="rail__track"
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scroll(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            scroll(-1);
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
