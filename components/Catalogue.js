import Link from "next/link";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { CATEGORIES, GROUPS } from "@/lib/categories";
import { SORT_OPTIONS, categoryCounts, products, queryProducts, str, num } from "@/lib/products";
import { SITE, waLink } from "@/lib/site";
import { WhatsappIcon } from "./Icons";

const counts = categoryCounts();

/**
 * Server-rendered catalogue: category sidebar, filter form (plain GET, so every view has a shareable URL),
 * product grid and pagination.
 */
export default function Catalogue({ category, searchParams = {} }) {
  const q = str(searchParams.q);
  const sort = str(searchParams.sort) || "featured";
  const min = num(searchParams.min);
  const max = num(searchParams.max);
  const sale = str(searchParams.sale) === "1";

  const result = queryProducts({ category: category?.slug, q, sort, min, max, sale, page: searchParams.page });
  const basePath = category ? `/shop/${category.slug}` : "/shop";
  const params = { q: q || "", sort: sort !== "featured" ? sort : "", min: min ?? "", max: max ?? "", sale: sale ? "1" : "" };
  const hasFilters = Boolean(q || min !== null || max !== null || sale);

  return (
    <div className="catalogue">
      <aside className="catalogue__side" aria-label="Categories">
        <Link href="/shop" className={`side-link${!category ? " is-current" : ""}`}>
          All products <small>{products.length}</small>
        </Link>
        {GROUPS.map((g) => (
          <div key={g.id} className="side-group">
            <h2>{g.label}</h2>
            <ul>
              {CATEGORIES.filter((c) => c.group === g.id).map((c) => (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}`} className={`side-link${category?.slug === c.slug ? " is-current" : ""}`} aria-current={category?.slug === c.slug ? "page" : undefined}>
                    {c.label} <small>{counts[c.slug]}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <div className="catalogue__main">
        <form className="filters" action={basePath} method="get">
          <label className="field field--inline filters__search">
            <span>Search</span>
            <input type="search" name="q" defaultValue={q} placeholder={category ? `Search ${category.label}` : "Search all products"} />
          </label>
          <label className="field field--inline">
            <span>Sort</span>
            <select name="sort" defaultValue={sort}>
              {SORT_OPTIONS.map(([v, label]) => (
                <option key={v} value={v}>{label}</option>
              ))}
            </select>
          </label>
          <label className="field field--inline filters__price">
            <span>Min Rs.</span>
            <input type="number" name="min" min="0" step="10" inputMode="numeric" defaultValue={min ?? ""} />
          </label>
          <label className="field field--inline filters__price">
            <span>Max Rs.</span>
            <input type="number" name="max" min="0" step="10" inputMode="numeric" defaultValue={max ?? ""} />
          </label>
          <label className="check">
            <input type="checkbox" name="sale" value="1" defaultChecked={sale} /> On offer
          </label>
          <button type="submit" className="btn btn--dark btn--sm">Apply</button>
          {hasFilters && (
            <Link href={basePath} className="link-btn">Clear</Link>
          )}
        </form>

        <p className="catalogue__count" aria-live="polite">
          {result.total} product{result.total === 1 ? "" : "s"}
          {q ? <> for &ldquo;{q}&rdquo;</> : null}
          {result.pages > 1 ? <> · page {result.page} of {result.pages}</> : null}
        </p>

        {result.items.length > 0 ? (
          <div className="grid">
            {result.items.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 4} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>No products match</h2>
            <p>Try fewer words or a wider price range. If you cannot find an item, ask us. We often have more in the shop than we list online.</p>
            <a
              className="btn btn--whatsapp"
              href={waLink(`Hello Soorya Bookshop! Do you have: ${q || "an item I could not find on the website"}?`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappIcon /> Ask on WhatsApp ({SITE.phone})
            </a>
          </div>
        )}

        <Pagination basePath={basePath} params={params} page={result.page} pages={result.pages} />
      </div>
    </div>
  );
}
