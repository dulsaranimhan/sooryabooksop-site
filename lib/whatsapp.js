import { money } from "./format";

/** Builds the plain-text order message that is sent to the shop on WhatsApp. */
export function orderMessage({ lines, name, phone, mode, note }) {
  let total = 0;
  const rows = lines.map((l) => {
    const sub = l.product.price * l.q;
    total += sub;
    return `${l.q} x ${l.product.name}${l.opt ? ` (${l.opt})` : ""} - ${money(sub)}`;
  });
  return [
    "Hello Soorya Bookshop! I would like to order:",
    "",
    ...rows,
    "",
    `Total: ${money(total)}`,
    mode === "delivery" ? "Delivery request" : "Pick up from the shop",
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    note ? `Note: ${note}` : null,
  ]
    .filter((x) => x !== null)
    .join("\n");
}
