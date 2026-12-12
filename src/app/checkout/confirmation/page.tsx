"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatMoney } from "@/lib/format";
import { PageHead } from "@/components/PageHead";

type Order = {
  number: string; email: string; name: string; address: string; delivery: string; giftMessage: string;
  items: { name: string; variant: string; qty: number; price: number }[];
  subtotal: number; shipping: number; giftWrap: number; total: number;
};

export default function ConfirmationPage() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("mh-last-order");
      setOrder(raw ? JSON.parse(raw) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (order === undefined) return <div className="container"><PageHead title="Order confirmation" /><div className="skeleton skeleton--row" aria-busy="true" /></div>;

  if (!order) {
    return (
      <div className="container">
        <PageHead title="No recent order" line="There's no order to show from this browser session." />
        <div className="empty__actions container"><Link href="/shop/" className="btn btn--primary">Shop candles</Link></div>
      </div>
    );
  }

  return (
    <div className="container confirm">
      <PageHead title={`Thank you, ${order.name.split(" ")[0]}`} line={`Demo order ${order.number}. In the live shop a receipt would go to ${order.email}.`} />
      <p className="demo-note" role="note">This was a demo order: nothing was charged and nothing will be shipped.</p>
      <div className="checkout">
        <div className="checkout__main">
          <h2 className="sheet__title">What you ordered</h2>
          <ul className="lines lines--compact">
            {order.items.map((i) => (
              <li key={`${i.name}-${i.variant}`} className="line line--plain">
                <div className="line__info"><p className="line__name">{i.name}</p><p className="line__meta">{i.variant}, quantity {i.qty}</p></div>
                <p className="line__price num">{formatMoney(i.price)}</p>
              </li>
            ))}
          </ul>
          <dl className="pdp__spec">
            <div><dt>Deliver to</dt><dd>{order.address}</dd></div>
            <div><dt>Delivery</dt><dd>{order.delivery === "express" ? "Express" : "Standard"}</dd></div>
            {order.giftMessage && <div><dt>Gift card</dt><dd>“{order.giftMessage}”</dd></div>}
          </dl>
        </div>
        <aside className="summary" aria-label="Totals">
          <dl className="sums">
            <div><dt>Subtotal</dt><dd className="num">{formatMoney(order.subtotal)}</dd></div>
            <div><dt>Delivery</dt><dd className="num">{order.shipping ? formatMoney(order.shipping) : "Free"}</dd></div>
            {order.giftWrap > 0 && <div><dt>Gift wrapping</dt><dd className="num">{formatMoney(order.giftWrap)}</dd></div>}
            <div className="sums__total"><dt>Total</dt><dd className="num">{formatMoney(order.total)}</dd></div>
          </dl>
          <Link href="/shop/" className="btn btn--primary btn--block">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
