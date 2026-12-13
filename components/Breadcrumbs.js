import Link from "next/link";
import { ChevronRight } from "./Icons";

/** items: [{ label, href? }]. The last item is the current page. */
export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${it.label}-${i}`}>
              {last || !it.href ? <span aria-current={last ? "page" : undefined}>{it.label}</span> : <Link href={it.href}>{it.label}</Link>}
              {!last && <ChevronRight size={14} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
