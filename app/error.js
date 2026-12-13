"use client";

export default function Error({ reset }) {
  return (
    <div className="container page notfound">
      <p className="eyebrow">Something went wrong</p>
      <h1>This page did not load</h1>
      <p>Please try again. If it keeps happening, message us on WhatsApp and we will help with your order.</p>
      <div className="hero__cta">
        <button type="button" className="btn btn--primary btn--lg" onClick={() => reset()}>Try again</button>
      </div>
    </div>
  );
}
