import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Photo from "@/components/Photo";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import ProductRail from "@/components/ProductRail";
import JsonLd from "@/components/JsonLd";
import { CheckIcon } from "@/components/Icons";
import { categoryBySlug } from "@/lib/categories";
import { getProduct, products, related } from "@/lib/products";
import { productSrc } from "@/lib/images";
import { money, percentOff } from "@/lib/format";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const cat = categoryBySlug.get(p.category);
  const description = `${p.name} for ${money(p.price)} at Soorya Bookshop & Gift Center. ${cat?.label || ""} available in Radawana and Ambagaspitiya. Order online and send your order on WhatsApp.`;
  const img = productSrc(p.image);
  return {
    title: p.name,
    description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.name, description, type: "website", images: img ? [{ url: img }] : undefined },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = categoryBySlug.get(p.category);
  const off = percentOff(p.price, p.was);
  const more = related(p, 10);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    category: cat?.label,
    image: productSrc(p.image) ? [productSrc(p.image)] : undefined,
    brand: /^atlas/i.test(p.name) ? { "@type": "Brand", name: "Atlas" } : undefined,
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/product/${p.slug}`,
      priceCurrency: "LKR",
      price: p.price,
      seller: { "@type": "Organization", name: SITE.name },
    },
  };

  return (
    <div className="container page">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: cat?.label || "Category", href: `/shop/${p.category}` },
          { label: p.name },
        ]}
      />

      <div className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__photo ph">
            <Photo src={productSrc(p.image)} alt={p.name} sizes="(max-width: 900px) 92vw, 560px" priority />
            {p.was ? <span className="badge badge--sale">Save {money(p.was - p.price)}</span> : null}
          </div>
        </div>

        <div className="pdp__info">
          <Link href={`/shop/${p.category}`} className="card__cat">{cat?.label}</Link>
          <h1>{p.name}</h1>
          <p className="price price--lg">
            <strong>{money(p.price)}</strong>
            {p.was ? <s>{money(p.was)}</s> : null}
            {off > 0 ? <span className="price__off">{off}% off</span> : null}
          </p>

          <AddToCart product={p} />

          <ul className="ticks">
            <li><CheckIcon size={18} /> Pick up from Radawana or Ambagaspitiya</li>
            <li><CheckIcon size={18} /> Order sent to us on WhatsApp, no account needed</li>
            <li><CheckIcon size={18} /> We confirm stock and total before you pay</li>
          </ul>

          <dl className="specs">
            <div><dt>Category</dt><dd><Link href={`/shop/${p.category}`}>{cat?.label}</Link></dd></div>
            {p.options && <div><dt>{p.options.label}</dt><dd>{p.options.values.join(", ")}</dd></div>}
            <div><dt>Sold by</dt><dd>{SITE.name}</dd></div>
          </dl>
        </div>
      </div>

      {more.length > 0 && (
        <section className="section section--flush">
          <div className="section__head">
            <div>
              <p className="eyebrow">More like this</p>
              <h2>Also in {cat?.label}</h2>
            </div>
            <Link href={`/shop/${p.category}`} className="more-link">See all</Link>
          </div>
          <ProductRail label={`More in ${cat?.label}`}>
            {more.map((m) => (
              <div className="rail__item" key={m.id}>
                <ProductCard product={m} />
              </div>
            ))}
          </ProductRail>
        </section>
      )}
      <JsonLd data={ld} />
    </div>
  );
}
