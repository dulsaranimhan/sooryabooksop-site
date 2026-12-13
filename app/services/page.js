import Breadcrumbs from "@/components/Breadcrumbs";
import PrintForm from "@/components/PrintForm";

export const metadata = {
  title: "Print, copy and bind",
  description: "Printouts, photocopying, colour printing, laminating, binding and Duplo at Soorya Bookshop & Gift Center. Send your request on WhatsApp.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Print and copy" }]} />
      <header className="page__head">
        <h1>Print, copy and bind</h1>
        <p>Choose the services you need, add the details and send the request on WhatsApp. Send your file in the same chat.</p>
      </header>
      <PrintForm />
    </div>
  );
}
