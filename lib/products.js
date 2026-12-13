import data from "@/data/products.json";
import { CATEGORIES, categoryBySlug } from "./categories";

export const products = data;
export const bySlug = new Map(products.map((p) => [p.slug, p]));
export const byId = new Map(products.map((p) => [p.id, p]));

export function getProduct(slug) {
  return bySlug.get(slug) || null;
}

export function categoryCounts() {
  const counts = {};
  for (const p of products) counts[p.category] = (counts[p.category] || 0) + 1;
  return counts;
}

export function inCategory(slug) {
  return products.filter((p) => p.category === slug);
}

export function coverFor(slug) {
  return products.find((p) => p.category === slug) || null;
}

export function onOffer() {
  return products.filter((p) => p.was);
}

export function related(product, n = 8) {
  return products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, n);
}

const SORTS = {
  featured: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

export const SORT_OPTIONS = [
  ["featured", "Featured"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["name", "Name: A to Z"],
];

export const PER_PAGE = 24;

export function num(v) {
  const raw = Array.isArray(v) ? v[0] : v;
  if (raw === undefined || raw === null || String(raw).trim() === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function str(v) {
  return (Array.isArray(v) ? v[0] : v) || "";
}

/** Filters, sorts and pages the catalogue. All inputs are optional and validated. */
export function queryProducts({ category, q, sort, min, max, sale, page } = {}) {
  const needle = str(q).trim().toLowerCase();
  const lo = num(min);
  const hi = num(max);
  let list = products.filter((p) => {
    if (category && p.category !== category) return false;
    if (sale && !p.was) return false;
    if (lo !== null && p.price < lo) return false;
    if (hi !== null && p.price > hi) return false;
    if (needle) {
      const hay = `${p.name} ${categoryBySlug.get(p.category)?.label || ""}`.toLowerCase();
      if (!needle.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  const cmp = SORTS[str(sort)] || null;
  if (cmp) list = [...list].sort(cmp);
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const current = Math.min(Math.max(1, parseInt(str(page), 10) || 1), pages);
  return { items: list.slice((current - 1) * PER_PAGE, current * PER_PAGE), total, pages, page: current };
}

export { CATEGORIES };
