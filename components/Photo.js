"use client";

import Image from "next/image";
import { useState } from "react";
import { BookIcon } from "./Icons";

/**
 * Fills its parent (which must be position: relative, see .ph in globals.css).
 * If the photo cannot load, a neutral placeholder is shown instead of a broken image.
 */
export default function Photo({ src, alt, sizes = "(max-width: 700px) 50vw, 25vw", priority = false, fit = "contain", className }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="photo-fallback" role="img" aria-label={alt}>
        <BookIcon size={36} />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: fit }}
      onError={() => setFailed(true)}
    />
  );
}
