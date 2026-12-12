"use client";

import { useStore } from "@/lib/store";

export function AddToBag({ slug, variantId, label = "Add to bag", qty = 1, className = "btn btn--primary" }: { slug: string; variantId: string; label?: string; qty?: number; className?: string }) {
  const { add } = useStore();
  return (
    <button type="button" className={className} onClick={() => add(slug, variantId, qty)}>
      {label}
    </button>
  );
}
