"use client";

import Link from "next/link";
import { getProduct, type Product } from "@/data/products";
import { useStore } from "@/lib/store";
import { PageHead } from "@/components/PageHead";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, ready } = useStore();
  const items = wishlist.map(getProduct).filter((p): p is Product => !!p);

  return (
    <div className="container shop">
      <PageHead title="Your wishlist" line={ready && items.length ? "Saved on this device. Tap the heart again to remove a piece." : undefined} />
      {!ready ? (
        <div className="grid grid--4" aria-busy="true" aria-label="Loading your wishlist">
          {Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton" />)}
        </div>
      ) : items.length ? (
        <div className="grid grid--4">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      ) : (
        <div className="empty empty--page">
          <p className="empty__title">Nothing saved yet</p>
          <p>Tap the heart on any candle to keep it here for later.</p>
          <div className="empty__actions">
            <Link href="/shop/" className="btn btn--primary">Browse the collection</Link>
            <Link href="/scent-finder/" className="textlink">Find your scent</Link>
          </div>
        </div>
      )}
    </div>
  );
}
