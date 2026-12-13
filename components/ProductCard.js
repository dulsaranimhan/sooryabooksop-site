import Link from "next/link";
import Photo from "./Photo";
import QuickAdd from "./QuickAdd";
import { productSrc } from "@/lib/images";
import { categoryBySlug } from "@/lib/categories";
import { money, percentOff } from "@/lib/format";

export default function ProductCard({ product: p, priority = false }) {
  const cat = categoryBySlug.get(p.category);
  const off = percentOff(p.price, p.was);
  return (
    <article className="card">
      <Link href={`/product/${p.slug}`} className="card__photo ph" aria-label={p.name} tabIndex={-1}>
        <Photo src={productSrc(p.image)} alt={p.name} priority={priority} />
        {p.was ? <span className="badge badge--sale">Save {money(p.was - p.price)}</span> : null}
      </Link>
      <div className="card__body">
        <Link href={`/shop/${p.category}`} className="card__cat">
          {cat?.label}
        </Link>
        <h3 className="card__title">
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
        </h3>
        {p.options && (
          <p className="card__opts">
            {p.options.values.length} {p.options.label.toLowerCase()} options
          </p>
        )}
        <div className="card__foot">
          <p className="price">
            <strong>{money(p.price)}</strong>
            {p.was ? <s>{money(p.was)}</s> : null}
            {off > 0 ? <span className="price__off">{off}% off</span> : null}
          </p>
          <QuickAdd product={p} />
        </div>
      </div>
    </article>
  );
}
