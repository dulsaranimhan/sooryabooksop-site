import Link from "next/link";

// A simple sun-over-open-book mark drawn in SVG. Replace with the shop's own logo file when ready.
export function LogoMark({ size = 44 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" focusable="false">
      <g stroke="#f08a1c" strokeWidth="2.4" strokeLinecap="round">
        <path d="M24 3v5M9 9l3.5 3.5M39 9l-3.5 3.5M3 22h5M45 22h-5" />
      </g>
      <path d="M13 24a11 11 0 0 1 22 0z" fill="#f08a1c" />
      <path d="M3 26c8-3 14-1 21 4 7-5 13-7 21-4v17c-8-3-14-1-21 4-7-5-13-7-21-4z" fill="#fff" stroke="#17120d" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 30v17" stroke="#17120d" strokeWidth="2.4" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo${light ? " logo--light" : ""}`} aria-label="Soorya Bookshop and Gift Center, home">
      <LogoMark />
      <span className="logo__text">
        <strong>SOORYA</strong>
        <small>BOOKSHOP &amp; GIFT CENTER</small>
      </span>
    </Link>
  );
}
