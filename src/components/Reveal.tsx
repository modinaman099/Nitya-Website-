"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One reveal for the whole site: elements marked data-reveal rise 8px into place.
 * Content is visible without JS (the hidden state only applies under html.js)
 * and under prefers-reduced-motion (handled in CSS).
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
