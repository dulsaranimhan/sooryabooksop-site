import Breadcrumbs from "@/components/Breadcrumbs";
import Catalogue from "@/components/Catalogue";
import { str } from "@/lib/products";

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const filtered = Object.keys(sp || {}).length > 0;
  const sale = str(sp?.sale) === "1";
  return {
    title: sale ? "Offers" : "Shop all products",
    description: "Browse every product from Soorya Bookshop & Gift Center: books, pens, art supplies, bags, gifts and toys.",
    alternates: { canonical: "/shop" },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function ShopPage({ searchParams }) {
  const sp = await searchParams;
  const sale = str(sp?.sale) === "1";
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: sale ? "Offers" : "Shop" }]} />
      <header className="page__head">
        <h1>{sale ? "Offers" : "All products"}</h1>
        <p>{sale ? "Atlas books at special prices, plus 10% off bags and sports items." : "Filter by category, price or offers. Every view has its own link you can share."}</p>
      </header>
      <Catalogue searchParams={sp || {}} />
    </div>
  );
}
