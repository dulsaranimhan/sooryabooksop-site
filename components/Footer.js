import Link from "next/link";
import Logo from "./Logo";
import { SITE, waLink } from "@/lib/site";
import { CATEGORIES } from "@/lib/categories";
import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "./Icons";

export default function Footer() {
  const featured = CATEGORIES.slice(0, 8);
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>{SITE.tagline}.</p>
          <a className="btn btn--whatsapp btn--sm" href={waLink("Hello Soorya Bookshop!")} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon size={16} /> Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="Shop">
          <h2>Shop</h2>
          <ul>
            {featured.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`}>{c.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/shop">All products</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            <li><Link href="/services">Printouts</Link></li>
            <li><Link href="/services">Photocopying</Link></li>
            <li><Link href="/services">Colour printing</Link></li>
            <li><Link href="/services">Laminating</Link></li>
            <li><Link href="/services">Binding</Link></li>
            <li><Link href="/services">Duplo</Link></li>
          </ul>
        </nav>

        <div>
          <h2>Visit and contact</h2>
          <ul className="footer__contact">
            <li><PinIcon size={16} /> {SITE.branches.join(" and ")}, {SITE.country}</li>
            <li><PhoneIcon size={16} /> <a href={`tel:${SITE.phoneIntl}`}>{SITE.phone}</a></li>
            <li><MailIcon size={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>&copy; {new Date().getFullYear()} {SITE.name}. Prices are in Sri Lankan Rupees. Stock is confirmed when we reply to your order.</p>
      </div>
    </footer>
  );
}
