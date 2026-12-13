import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "@/components/Icons";
import { SITE, waLink } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email Soorya Bookshop & Gift Center in Radawana and Ambagaspitiya.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <header className="page__head">
        <h1>Contact us</h1>
        <p>Questions about a product, a price or an order? Reach us the way that suits you.</p>
      </header>
      <div className="contact">
        <ul className="contact__cards">
          <li>
            <a href={waLink("Hello Soorya Bookshop!")} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon size={24} />
              <small>WhatsApp</small>
              <strong>Message us</strong>
            </a>
          </li>
          <li>
            <a href={`tel:${SITE.phoneIntl}`}>
              <PhoneIcon size={24} />
              <small>Phone</small>
              <strong>{SITE.phone}</strong>
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`}>
              <MailIcon size={24} />
              <small>Email</small>
              <strong>{SITE.email}</strong>
            </a>
          </li>
          <li>
            <div>
              <PinIcon size={24} />
              <small>Find us</small>
              <strong>{SITE.branches.join(" and ")}, {SITE.country}</strong>
            </div>
          </li>
        </ul>
        <ContactForm />
      </div>
    </div>
  );
}
