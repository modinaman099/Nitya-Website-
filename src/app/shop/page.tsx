import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./ShopView";

export const metadata: Metadata = { title: "Shop", description: "Candles, travel tins, reed diffusers and gift sets, sorted by the hour you light them." };

// Filters live in the URL (?category=, ?hour=, ?q=…), read on the client; the fallback shows while that loads.
export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopView />
    </Suspense>
  );
}

function ShopSkeleton() {
  return (
    <div className="container" aria-busy="true" aria-label="Loading the collection">
      <div className="pagehead"><p className="pagehead__title">The collection</p></div>
      <div className="grid grid--3">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton" />)}
      </div>
    </div>
  );
}
