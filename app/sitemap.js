import { CATEGORIES } from "@/lib/categories";
import { products } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function sitemap() {
  const now = new Date();
  const fixed = ["", "/shop", "/services", "/contact"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now }));
  const cats = CATEGORIES.map((c) => ({ url: `${SITE.url}/shop/${c.slug}`, lastModified: now }));
  const items = products.map((p) => ({ url: `${SITE.url}/product/${p.slug}`, lastModified: now }));
  return [...fixed, ...cats, ...items];
}
