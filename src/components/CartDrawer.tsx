"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";
import { totals } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { priceOf, useStore } from "@/lib/store";
import { CloseIcon } from "./Icons";
import { CartLines } from "./CartLines";

export const rates = { ...site.shipping, giftWrap: site.giftWrapPrice };

/** Slide-in bag. A native <dialog> gives focus trapping and Esc-to-close for free. */
export function CartDrawer() {
  const { lines, cartOpen, setCartOpen, count } = useStore();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (cartOpen && !d.open) d.showModal();
    if (!cartOpen && d.open) d.close();
  }, [cartOpen]);

  const t = totals(lines, priceOf, rates);

  return (
    <dialog
      ref={ref}
      className="sheet sheet--right"
      aria-label="Your bag"
      onClose={() => setCartOpen(false)}
      onClick={(e) => e.target === e.currentTarget && setCartOpen(false)} // click on backdrop
    >
      <div className="sheet__head">
        <h2 className="sheet__title">Your bag{count ? ` (${count})` : ""}</h2>
        <button type="button" className="icon-btn" aria-label="Close bag" onClick={() => setCartOpen(false)}>
          <CloseIcon />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="sheet__body empty">
          <p className="empty__title">Your bag is empty</p>
          <p>Start with the hour you light candles most.</p>
          <Link href="/shop/" className="btn btn--primary" onClick={() => setCartOpen(false)}>Shop candles</Link>
        </div>
      ) : (
        <>
          <div className="sheet__body">
            {t.toFreeShipping > 0 ? (
              <p className="ship-note">
                Add {formatMoney(t.toFreeShipping)} more for complimentary delivery.
              </p>
            ) : (
              <p className="ship-note">Your order ships free.</p>
            )}
            <CartLines compact onNavigate={() => setCartOpen(false)} />
          </div>
          <div className="sheet__foot">
            <dl className="sums">
              <div><dt>Subtotal</dt><dd className="num">{formatMoney(t.subtotal)}</dd></div>
            </dl>
            <p className="fine">Delivery and gift wrapping are added at checkout.</p>
            <Link href="/checkout/" className="btn btn--primary btn--block" onClick={() => setCartOpen(false)}>Checkout</Link>
            <Link href="/cart/" className="textlink sheet__alt" onClick={() => setCartOpen(false)}>View bag</Link>
          </div>
        </>
      )}
    </dialog>
  );
}
