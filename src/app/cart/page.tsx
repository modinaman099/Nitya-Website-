"use client";

import Link from "next/link";
import { totals } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { priceOf, useStore } from "@/lib/store";
import { CartLines } from "@/components/CartLines";
import { rates } from "@/components/CartDrawer";
import { PageHead } from "@/components/PageHead";

export default function CartPage() {
  const { lines, ready, count } = useStore();
  const t = totals(lines, priceOf, rates);

  if (!ready) return <div className="container"><PageHead title="Your bag" /><div className="skeleton skeleton--row" aria-busy="true" aria-label="Loading your bag" /></div>;

  if (!lines.length) {
    return (
      <div className="container">
        <PageHead title="Your bag" />
        <div className="empty empty--page">
          <p className="empty__title">Your bag is empty</p>
          <p>Anything you add stays here, even if you close the page.</p>
          <div className="empty__actions">
            <Link href="/shop/" className="btn btn--primary">Shop candles</Link>
            <Link href="/wishlist/" className="textlink">See your wishlist</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <PageHead title="Your bag" line={`${count} ${count === 1 ? "piece" : "pieces"}, saved on this device.`} />
      <div className="checkout">
        <div className="checkout__main">
          <CartLines />
        </div>
        <aside className="summary" aria-label="Order summary">
          <dl className="sums">
            <div><dt>Subtotal</dt><dd className="num">{formatMoney(t.subtotal)}</dd></div>
            <div><dt>Standard delivery</dt><dd className="num">{t.shipping ? formatMoney(t.shipping) : "Free"}</dd></div>
            <div className="sums__total"><dt>Estimated total</dt><dd className="num">{formatMoney(t.total)}</dd></div>
          </dl>
          {t.toFreeShipping > 0 && <p className="ship-note">Add {formatMoney(t.toFreeShipping)} more for complimentary delivery.</p>}
          <Link href="/checkout/" className="btn btn--primary btn--block">Checkout</Link>
          <Link href="/shop/" className="textlink">Keep browsing</Link>
        </aside>
      </div>
    </div>
  );
}
