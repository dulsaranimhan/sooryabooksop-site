// Photos come from the shop's current website until they are downloaded into /public
// with `npm run photos` (which also sets NEXT_PUBLIC_LOCAL_PHOTOS=1 in .env.local).
const REMOTE = "https://sooryabookshop.com.lk";
const LOCAL = process.env.NEXT_PUBLIC_LOCAL_PHOTOS === "1";

export function productSrc(file) {
  if (!file) return null;
  return LOCAL ? `/products/${file}` : `${REMOTE}/products/${file}`;
}

export const heroSrc = LOCAL ? "/hero.png" : `${REMOTE}/atlas-stationery-hero.png`;
