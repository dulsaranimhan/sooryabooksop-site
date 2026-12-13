import "./globals.css";
import { Bricolage_Grotesque, Hanken_Grotesk, Noto_Sans_Sinhala } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer, { Toast } from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const sinhala = Noto_Sans_Sinhala({ subsets: ["sinhala"], variable: "--font-sinhala", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Soorya Bookshop & Gift Center | Radawana & Ambagaspitiya",
    template: "%s | Soorya Bookshop",
  },
  description:
    "School books, stationery, art supplies, gifts, toys and sports items from Soorya Bookshop & Gift Center in Radawana and Ambagaspitiya, Sri Lanka. Order online and send your order on WhatsApp.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_LK",
    title: "Soorya Bookshop & Gift Center",
    description: SITE.tagline,
  },
  alternates: { canonical: "/" },
};

export const viewport = {
  themeColor: "#f08a1c",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneIntl,
  email: SITE.email,
  areaServed: SITE.branches.map((b) => `${b}, ${SITE.country}`),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${sinhala.variable}`}>
      <body>
        <CartProvider>
          <a href="#main" className="skip-link">Skip to content</a>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
        </CartProvider>
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
