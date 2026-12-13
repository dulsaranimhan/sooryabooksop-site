import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Catalogue from "@/components/Catalogue";
import { CATEGORIES, categoryBySlug } from "@/lib/categories";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const { category } = await params;
  const sp = await searchParams;
  const cat = categoryBySlug.get(category);
  if (!cat) return {};
  return {
    title: cat.label,
    description: `${cat.blurb} Shop ${cat.label} at Soorya Bookshop & Gift Center.`,
    alternates: { canonical: `/shop/${cat.slug}` },
    robots: Object.keys(sp || {}).length > 0 ? { index: false, follow: true } : undefined,
  };
}

export default async function CategoryPage({ params, searchParams }) {
  const { category } = await params;
  const sp = await searchParams;
  const cat = categoryBySlug.get(category);
  if (!cat) notFound();
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: cat.label }]} />
      <header className="page__head">
        <h1>{cat.label}</h1>
        <p>{cat.blurb}</p>
      </header>
      <Catalogue category={cat} searchParams={sp || {}} />
    </div>
  );
}
