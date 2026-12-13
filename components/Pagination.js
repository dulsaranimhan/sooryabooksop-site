import Link from "next/link";
import { ChevronLeft, ChevronRight } from "./Icons";

function hrefFor(basePath, params, page) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  if (page > 1) sp.set("page", String(page));
  const qs = sp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

/** Windowed page list: 1 … 4 5 [6] 7 8 … 20 */
function windowed(current, pages) {
  const set = new Set([1, pages, current, current - 1, current + 1, current - 2, current + 2]);
  const nums = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap" + n);
    out.push(n);
  });
  return out;
}

export default function Pagination({ basePath, params, page, pages }) {
  if (pages <= 1) return null;
  return (
    <nav className="pager" aria-label="Pagination">
      {page > 1 ? (
        <Link href={hrefFor(basePath, params, page - 1)} className="pager__btn" aria-label="Previous page" rel="prev">
          <ChevronLeft size={18} />
        </Link>
      ) : (
        <span className="pager__btn is-disabled" aria-hidden="true"><ChevronLeft size={18} /></span>
      )}
      {windowed(page, pages).map((n) =>
        typeof n === "string" ? (
          <span key={n} className="pager__gap">…</span>
        ) : (
          <Link key={n} href={hrefFor(basePath, params, n)} className={`pager__btn${n === page ? " is-current" : ""}`} aria-current={n === page ? "page" : undefined}>
            {n}
          </Link>
        )
      )}
      {page < pages ? (
        <Link href={hrefFor(basePath, params, page + 1)} className="pager__btn" aria-label="Next page" rel="next">
          <ChevronRight size={18} />
        </Link>
      ) : (
        <span className="pager__btn is-disabled" aria-hidden="true"><ChevronRight size={18} /></span>
      )}
    </nav>
  );
}
