import Link from "next/link";
import Photo from "@/components/Photo";
import Si from "@/components/Si";
import ProductCard from "@/components/ProductCard";
import ProductRail from "@/components/ProductRail";
import AddKit from "@/components/AddKit";
import { ArrowRight, PinIcon, PrinterIcon, StoreIcon, TagIcon, WhatsappIcon, PhoneIcon, MailIcon } from "@/components/Icons";
import { CATEGORIES } from "@/lib/categories";
import { categoryCounts, coverFor, inCategory, onOffer, products } from "@/lib/products";
import { KITS } from "@/lib/kits";
import { SERVICES } from "@/lib/services";
import { heroSrc, productSrc } from "@/lib/images";
import { money } from "@/lib/format";
import { SITE, waLink } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/" },
};

const counts = categoryCounts();

function SectionHead({ eyebrow, title, href, linkText, children }) {
  return (
    <div className="section__head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {children}
      </div>
      {href && (
        <Link href={href} className="more-link">
          {linkText} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

function Rail({ label, items }) {
  return (
    <ProductRail label={label}>
      {items.map((p) => (
        <div className="rail__item" key={p.id}>
          <ProductCard product={p} />
        </div>
      ))}
    </ProductRail>
  );
}

export default function HomePage() {
  const offers = onOffer().slice(0, 14);
  const writing = [...inCategory("pens").slice(0, 7), ...inCategory("pencils").slice(0, 4), ...inCategory("highlighters")];
  const carry = [...inCategory("school-bags").slice(0, 5), ...inCategory("water-bottles").slice(0, 4), ...inCategory("lunch-boxes").slice(0, 3)];
  const gifts = [...inCategory("gift-items").slice(0, 6), ...inCategory("toys").slice(0, 4), ...inCategory("birthday-party").slice(0, 3)];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">{SITE.branches.join(" and ")} · Back to school</p>
            <h1>
              School supplies, <em>ordered from home.</em>
            </h1>
            <Si as="p" className="hero__si">
              දැන් ඔබට අවශ්‍ය පාසල් පොත් ගෙදර සිටම මිලදී ගන්න.
            </Si>
            <p className="hero__lead">
              Exercise books, pens, art supplies, bags, gifts and toys from two neighbourhood branches. Add items to your cart and send the order to us on WhatsApp.
            </p>
            <div className="hero__cta">
              <Link href="/shop" className="btn btn--primary btn--lg">
                Shop all products <ArrowRight size={18} />
              </Link>
              <a href={waLink("Hello Soorya Bookshop!")} className="btn btn--outline btn--lg" target="_blank" rel="noopener noreferrer">
                <WhatsappIcon /> Order on WhatsApp
              </a>
            </div>
            <dl className="hero__stats">
              <div><dt>Products</dt><dd>{products.length}</dd></div>
              <div><dt>Categories</dt><dd>{CATEGORIES.length}</dd></div>
              <div><dt>Branches</dt><dd>2</dd></div>
            </dl>
          </div>

          <div className="hero__art">
            <div className="hero__panel ph">
              <Photo src={heroSrc} alt="Atlas school books, pencils and stationery" sizes="(max-width: 900px) 90vw, 560px" priority />
            </div>
            <Link href="/shop?sale=1" className="hero__badge">
              <strong>20%</strong>
              <span>Atlas book offers</span>
              <Si>වට්ටමක්</Si>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="strip" aria-label="Why shop with us">
        <div className="container strip__grid">
          <div><StoreIcon /><p><strong>Two branches</strong><span>Radawana and Ambagaspitiya</span></p></div>
          <div><WhatsappIcon /><p><strong>Order on WhatsApp</strong><span>Send your cart in one tap</span></p></div>
          <div><TagIcon /><p><strong>Atlas book offers</strong><span>Special prices on CR and EX books</span></p></div>
          <div><PrinterIcon /><p><strong>Print, copy, bind</strong><span>Laminating and Duplo too</span></p></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Shop by category" title="Everything on the shelf" href="/shop" linkText="All products">
            <p className="section__lead">{CATEGORIES.length} categories, from CR books to toys.</p>
          </SectionHead>
          <ul className="cat-grid">
            {CATEGORIES.map((c) => {
              const cover = coverFor(c.slug);
              return (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}`} className="cat-tile">
                    <span className="cat-tile__photo ph">
                      <Photo src={productSrc(cover?.image)} alt="" sizes="(max-width: 700px) 45vw, 200px" />
                    </span>
                    <span className="cat-tile__text">
                      <strong>{c.label}</strong>
                      <small>{counts[c.slug]} items</small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Offers */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="Offers" title="Atlas books and more, for less" href="/shop?sale=1" linkText="All offers">
            <p className="section__lead">CR and EX books at special prices, plus 10% off school bags, sport bags and the carrom board.</p>
          </SectionHead>
          <Rail label="Offers" items={offers} />
        </div>
      </section>

      {/* Kits */}
      <section className="section section--dark" id="kits">
        <div className="container">
          <SectionHead eyebrow="School kits" title="Ready-made bundles, one tap">
            <p className="section__lead">Add a whole kit to your cart, then change quantities or remove anything you do not need.</p>
          </SectionHead>
          <div className="kit-grid">
            {KITS.map((kit) => (
              <article className="kit" key={kit.id}>
                <div className="kit__photos" aria-hidden="true">
                  {kit.lines.slice(0, 4).map((l) => (
                    <span key={l.product.id} className="ph">
                      <Photo src={productSrc(l.product.image)} alt="" sizes="90px" />
                    </span>
                  ))}
                </div>
                <h3>{kit.title}</h3>
                <p className="kit__blurb">{kit.blurb}</p>
                <ul className="kit__list">
                  {kit.lines.map((l) => (
                    <li key={l.product.id + l.opt}>
                      {l.qty} × {l.product.name}
                      {l.opt ? ` (${l.opt})` : ""}
                    </li>
                  ))}
                </ul>
                <div className="kit__foot">
                  <strong>{money(kit.total)}</strong>
                  <AddKit kit={kit} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Rails */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Writing" title="Pens, pencils and highlighters" href="/shop/pens" linkText="All pens" />
          <Rail label="Pens and pencils" items={writing} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Carry" title="Bags, bottles and lunch boxes" href="/shop/school-bags" linkText="All bags" />
          <Rail label="Bags, bottles and lunch boxes" items={carry} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gifts" title="Gifts, party items and toys" href="/shop/gift-items" linkText="All gifts" />
          <Rail label="Gifts, party items and toys" items={gifts} />
        </div>
      </section>

      {/* Services */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="Services" title="Print, copy and bind" href="/services" linkText="Make a request">
            <p className="section__lead">Send your file on WhatsApp and we get the job ready.</p>
          </SectionHead>
          <ul className="svc-grid">
            {SERVICES.map(([name, text]) => (
              <li key={name} className="svc">
                <PrinterIcon size={26} />
                <strong>{name}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About + visit */}
      <section className="section">
        <div className="container about">
          <div>
            <p className="eyebrow">About us</p>
            <h2>Your neighbourhood shop for school, office and gifts</h2>
            <p>
              Soorya Bookshop &amp; Gift Center serves Radawana and Ambagaspitiya with books, stationery, art supplies, gifts, toys and sports items in one place. From preparing for a new school term to finding the right birthday present, we keep shopping simple and affordable.
            </p>
            <p>We also offer printouts, photocopying, colour printing, laminating, binding and Duplo services.</p>
          </div>
          <div className="visit">
            <h3>Visit or get in touch</h3>
            <ul>
              <li><PinIcon size={18} /><span>{SITE.branches.join(" and ")}, {SITE.country}</span></li>
              <li><PhoneIcon size={18} /><a href={`tel:${SITE.phoneIntl}`}>{SITE.phone}</a></li>
              <li><WhatsappIcon size={18} /><a href={waLink("Hello Soorya Bookshop!")} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>
              <li><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <Link href="/contact" className="btn btn--dark">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
