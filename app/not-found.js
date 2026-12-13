import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container page notfound">
      <p className="eyebrow">Error 404</p>
      <h1>We could not find that page</h1>
      <p>The link may be old, or the product may have been renamed. Try the shop or search for what you need.</p>
      <div className="hero__cta">
        <Link href="/shop" className="btn btn--primary btn--lg">Browse all products</Link>
        <Link href="/" className="btn btn--outline btn--lg">Back to home</Link>
      </div>
    </div>
  );
}
