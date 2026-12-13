export const GROUPS = [
  { id: "school", label: "School essentials" },
  { id: "art", label: "Art and craft" },
  { id: "office", label: "Office" },
  { id: "carry", label: "Bags and bottles" },
  { id: "gifts", label: "Gifts and fun" },
];

export const CATEGORIES = [
  { slug: "cr-books", label: "CR Books", group: "school", blurb: "Atlas CR books in single and square rule, from 40 to 200 pages." },
  { slug: "ex-books", label: "EX Books", group: "school", blurb: "Atlas EX exercise books in single and square rule, from 80 to 200 pages." },
  { slug: "pens", label: "Pens", group: "school", blurb: "Ball pens, gel pens and colour pen sets for school and exam use." },
  { slug: "pencils", label: "Pencils", group: "school", blurb: "HB writing pencils and graded drawing pencils." },
  { slug: "highlighters", label: "Highlighters", group: "school", blurb: "Highlighters for notes and revision." },
  { slug: "erasers-sharpeners", label: "Erasers and Sharpeners", group: "school", blurb: "Erasers and pencil sharpeners for every pencil case." },
  { slug: "math-instruments", label: "Math Instruments", group: "school", blurb: "Geometry boxes, compasses, rulers, protractors and abacus sets." },
  { slug: "calculators", label: "Calculators", group: "school", blurb: "Pocket and desktop calculators." },
  { slug: "book-covers", label: "Book Covers", group: "school", blurb: "Transparent book covers and cover rolls to protect school books." },
  { slug: "correction-supplies", label: "Correction Supplies", group: "school", blurb: "Correction tape, pens and bottles." },
  { slug: "glue-adhesives", label: "Glue and Adhesives", group: "school", blurb: "Glue sticks, binder glue, liquid glue and glue guns." },
  { slug: "paper-maps", label: "Paper and Maps", group: "school", blurb: "Exam sheets, writing paper, graph paper, colour sheets and maps." },
  { slug: "pencil-cases", label: "Pencil Cases", group: "school", blurb: "Pencil boxes and purses in many styles." },
  { slug: "clay-art", label: "Clay and Art", group: "art", blurb: "Clay, pastels, colour pencils, paints, brushes and craft supplies." },
  { slug: "office-stationery", label: "Office Stationery", group: "office", blurb: "Staplers, files, scissors, punches and paper cutters." },
  { slug: "school-bags", label: "School Bags", group: "carry", blurb: "School bags and sport bags for every age." },
  { slug: "water-bottles", label: "Water Bottles", group: "carry", blurb: "Plastic and stainless steel water bottles." },
  { slug: "lunch-boxes", label: "Lunch Boxes", group: "carry", blurb: "Lunch boxes in several sizes and colours." },
  { slug: "umbrellas", label: "Umbrellas", group: "carry", blurb: "Umbrellas for kids and adults." },
  { slug: "gift-items", label: "Gift Items", group: "gifts", blurb: "Bouquets, vases, wallets, gift bags and birthday cards." },
  { slug: "birthday-party", label: "Birthday and Party", group: "gifts", blurb: "Candles, banners, poppers and party supplies." },
  { slug: "toys", label: "Toys", group: "gifts", blurb: "Toy cars, trucks, trains and building boxes." },
  { slug: "sports-items", label: "Sports Items", group: "gifts", blurb: "Cricket, badminton, carrom and play equipment." },
];

export const categoryBySlug = new Map(CATEGORIES.map((c) => [c.slug, c]));
