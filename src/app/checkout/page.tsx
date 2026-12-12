"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/config/site";
import { getProduct } from "@/data/products";
import { totals, type Delivery } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { priceOf, useStore } from "@/lib/store";
import { CartLines } from "@/components/CartLines";
import { rates } from "@/components/CartDrawer";
import { PageHead } from "@/components/PageHead";

const ORDER_KEY = "mh-last-order";

/**
 * Demo checkout: validates details and produces an order confirmation, but takes
 * no payment and sends nothing. Connect Stripe or Shopify before launch.
 */
export default function CheckoutPage() {
  const { lines, ready, clear } = useStore();
  const router = useRouter();
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [gift, setGift] = useState(false);
  const [placing, setPlacing] = useState(false);
  const t = totals(lines, priceOf, rates, delivery, gift);

  if (!ready) return <div className="container"><PageHead title="Checkout" /><div className="skeleton skeleton--row" aria-busy="true" aria-label="Loading checkout" /></div>;

  if (!lines.length) {
    return (
      <div className="container">
        <PageHead title="Checkout" />
        <div className="empty empty--page">
          <p className="empty__title">There's nothing to check out yet</p>
          <p>Your bag is empty. Add a candle and come back here.</p>
          <Link href="/shop/" className="btn btn--primary">Shop candles</Link>
        </div>
      </div>
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    form.querySelectorAll<HTMLInputElement>("input, textarea, select").forEach((el) => el.setAttribute("aria-invalid", String(!el.checkValidity())));
    if (!form.checkValidity()) {
      form.querySelector<HTMLElement>("input:invalid, textarea:invalid, select:invalid")?.focus();
      return;
    }
    setPlacing(true);
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const order = {
      number: `DEMO-${Date.now().toString(36).toUpperCase()}`,
      email: data.email,
      name: `${data.firstName} ${data.lastName}`,
      address: [data.address, data.city, data.postcode, data.country].filter(Boolean).join(", "),
      delivery,
      giftMessage: gift ? data.giftMessage ?? "" : "",
      items: lines.map((l) => {
        const p = getProduct(l.slug)!;
        const v = p.variants.find((x) => x.id === l.variantId)!;
        return { name: p.name, variant: v.label, qty: l.qty, price: v.price * l.qty };
      }),
      ...t,
    };
    try { sessionStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch { /* confirmation will show a generic message */ }
    clear();
    router.push("/checkout/confirmation/");
  }

  return (
    <div className="container">
      <PageHead title="Checkout" />
      <p className="demo-note" role="note">
        Demo checkout: no payment is taken and no order is sent. Connect a payment provider before launch.
      </p>
      <form className="checkout" noValidate onSubmit={onSubmit}>
        <div className="checkout__main">
          <fieldset className="fields">
            <legend>Contact</legend>
            <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" required wide />
            <Field label="Phone, for delivery updates" name="phone" type="tel" autoComplete="tel" inputMode="tel" wide />
          </fieldset>

          <fieldset className="fields">
            <legend>Delivery address</legend>
            <Field label="First name" name="firstName" autoComplete="given-name" required />
            <Field label="Last name" name="lastName" autoComplete="family-name" required />
            <Field label="Address" name="address" autoComplete="street-address" required wide />
            <Field label="City" name="city" autoComplete="address-level2" required />
            <Field label="Postcode" name="postcode" autoComplete="postal-code" required />
            <Field label="Country" name="country" autoComplete="country-name" required wide />
          </fieldset>

          <fieldset className="fields">
            <legend>Delivery</legend>
            <div className="radios field--wide">
              <label className="radio">
                <input type="radio" name="delivery" value="standard" checked={delivery === "standard"} onChange={() => setDelivery("standard")} />
                <span>Standard, {site.shipping.standardTime}</span>
                <span className="num">{t.subtotal >= rates.freeOver ? "Free" : formatMoney(rates.standard)}</span>
              </label>
              <label className="radio">
                <input type="radio" name="delivery" value="express" checked={delivery === "express"} onChange={() => setDelivery("express")} />
                <span>Express, {site.shipping.expressTime}</span>
                <span className="num">{formatMoney(rates.express)}</span>
              </label>
            </div>
          </fieldset>

          <fieldset className="fields">
            <legend>Gifting</legend>
            <label className="check field--wide">
              <input type="checkbox" name="giftWrap" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span>Gift wrap this order and leave prices off the slip, {formatMoney(site.giftWrapPrice)}</span>
            </label>
            {gift && (
              <div className="field field--wide">
                <label htmlFor="giftMessage">Message for the card</label>
                <textarea id="giftMessage" name="giftMessage" rows={3} maxLength={240} placeholder="Up to 240 characters" />
              </div>
            )}
          </fieldset>

          <fieldset className="fields">
            <legend>Payment</legend>
            <p className="field--wide fine">
              Card payment appears here once a provider such as Stripe or Shopify is connected. Placing this demo order charges nothing.
            </p>
          </fieldset>
        </div>

        <aside className="summary" aria-label="Order summary">
          <CartLines compact readOnly />
          <dl className="sums">
            <div><dt>Subtotal</dt><dd className="num">{formatMoney(t.subtotal)}</dd></div>
            <div><dt>Delivery</dt><dd className="num">{t.shipping ? formatMoney(t.shipping) : "Free"}</dd></div>
            {gift && <div><dt>Gift wrapping</dt><dd className="num">{formatMoney(t.giftWrap)}</dd></div>}
            <div className="sums__total"><dt>Total</dt><dd className="num">{formatMoney(t.total)}</dd></div>
          </dl>
          <button type="submit" className="btn btn--primary btn--block" disabled={placing}>
            {placing ? "Placing order…" : "Place demo order"}
          </button>
          <Link href="/cart/" className="textlink">Edit bag</Link>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, name, wide, ...rest }: { label: string; name: string; wide?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`field${wide ? " field--wide" : ""}`}>
      <label htmlFor={name}>{label}{rest.required ? "" : " (optional)"}</label>
      <input id={name} name={name} type={rest.type ?? "text"} {...rest} />
      <p className="field__error">Please fill this in{rest.type === "email" ? " as name@example.com" : ""}.</p>
    </div>
  );
}
