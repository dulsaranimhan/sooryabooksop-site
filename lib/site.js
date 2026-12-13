export const SITE = {
  name: "Soorya Bookshop & Gift Center",
  short: "Soorya Bookshop",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sooryabookshop.com.lk",
  phone: "071 190 5625",
  phoneIntl: "+94711905625",
  whatsapp: "94711905625",
  email: "sooryabookshop@gmail.com",
  branches: ["Radawana", "Ambagaspitiya"],
  country: "Sri Lanka",
  tagline: "School, office and gift essentials in Radawana and Ambagaspitiya",
};

export function waLink(text) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
