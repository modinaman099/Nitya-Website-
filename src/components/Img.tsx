"use client";

import { useEffect, useRef, useState } from "react";
import { imageSizes } from "@/data/images";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Plain <img> with real width/height (from src/data/images.ts) and a graceful
 * fallback: if the file fails to load, a tinted panel with the alt text shows instead.
 */
export function Img({ src, alt, className, priority, sizes }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const [w, h] = imageSizes[src] ?? [1200, 1500];

  useEffect(() => {
    // Catch errors that happened before React attached its handler.
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) {
    return (
      <span className={`img-fallback ${className ?? ""}`} role="img" aria-label={alt}>
        <span aria-hidden="true">{alt}</span>
      </span>
    );
  }
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      width={w}
      height={h}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  );
}
