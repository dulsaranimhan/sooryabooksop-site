import { products } from "./products";

const byName = new Map(products.map((p) => [p.name, p]));

// Each item: [product name, quantity, option]. Names must match data/products.json.
const RAW = [
  {
    id: "primary-starter",
    title: "Primary starter",
    blurb: "Books, a pencil set and the basics for a new term.",
    items: [
      ["Atlas EX 80 Pages – Single Rule", 5],
      ["Atlas Master Writer HB Yellow Pencil", 3],
      ["Atlas Big Mistakes Eraser Small", 1],
      ["Standard Pencil Sharpener", 1],
      ["Atlas 12-inch Ruler", 1],
      ["Atlas Glue Stick", 1],
      ["CR Transparent Book Cover", 5],
    ],
  },
  {
    id: "exam-day",
    title: "Exam day",
    blurb: "Everything to sit an exam with confidence.",
    items: [
      ["Atlas Glyde", 2, "Blue"],
      ["Atlas Master Writer HB Yellow Pencil", 2],
      ["Homerun Exam Compass", 1],
      ["Atlas Arrow A1 Mathematical Box 9 Pieces", 1],
      ["Atlas Pocket Calculator AT-207-K 8 Digit", 1],
      ["Atlas Exam Answer Sheets A4 100", 1],
    ],
  },
  {
    id: "art-class",
    title: "Art class",
    blurb: "Colour, clay and brushes for art lessons and projects.",
    items: [
      ["Atlas Pastels 24 Colours", 1],
      ["Atlas Water Colour Palette with Brush 12 Colours", 1],
      ["Painting Brush", 2],
      ["Atlas Full Size Colour Pencils 12 Colours", 1],
      ["Atlas Kidz Clay 100g", 1],
    ],
  },
  {
    id: "birthday-pack",
    title: "Birthday pack",
    blurb: "A banner, candles and gifts for a birthday.",
    items: [
      ["Birthday Banner", 1],
      ["Happy Birthday Letter Candles", 1],
      ["Party Popper Small", 1],
      ["Gift Bags", 2],
      ["Birthday Cards", 1],
      ["Snow Spray", 1],
    ],
  },
];

export const KITS = RAW.map((k) => {
  const lines = k.items
    .map(([name, qty, opt]) => {
      const product = byName.get(name);
      if (!product) return null;
      return { product, qty, opt: opt || (product.options ? product.options.values[0] : "") };
    })
    .filter(Boolean);
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  return { id: k.id, title: k.title, blurb: k.blurb, lines, total };
});
