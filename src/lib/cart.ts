/** Pure cart maths: no React, no storage, so it can be unit-tested (tests/cart.test.ts). */

export type CartLine = { slug: string; variantId: string; qty: number };
export type PriceLookup = (slug: string, variantId: string) => number | undefined;
export type Rates = { freeOver: number; standard: number; express: number; giftWrap: number };
export type Delivery = "standard" | "express";

export const MAX_QTY = 10;

const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n)));
const same = (a: CartLine, slug: string, variantId: string) => a.slug === slug && a.variantId === variantId;

export function addLine(lines: CartLine[], slug: string, variantId: string, qty = 1): CartLine[] {
  const existing = lines.find((l) => same(l, slug, variantId));
  if (existing) return setQty(lines, slug, variantId, existing.qty + qty);
  const q = clamp(qty);
  return q > 0 ? [...lines, { slug, variantId, qty: q }] : lines;
}

/** Setting a quantity of 0 removes the line. */
export function setQty(lines: CartLine[], slug: string, variantId: string, qty: number): CartLine[] {
  const q = clamp(qty);
  return q === 0
    ? lines.filter((l) => !same(l, slug, variantId))
    : lines.map((l) => (same(l, slug, variantId) ? { ...l, qty: q } : l));
}

export const removeLine = (lines: CartLine[], slug: string, variantId: string) =>
  lines.filter((l) => !same(l, slug, variantId));

/** Drops lines whose product or variant no longer exists (e.g. after a catalogue edit). */
export const validLines = (lines: CartLine[], price: PriceLookup) =>
  lines.filter((l) => price(l.slug, l.variantId) !== undefined && l.qty > 0);

export const itemCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);

export const subtotal = (lines: CartLine[], price: PriceLookup) =>
  lines.reduce((sum, l) => sum + (price(l.slug, l.variantId) ?? 0) * l.qty, 0);

export function totals(lines: CartLine[], price: PriceLookup, rates: Rates, delivery: Delivery = "standard", giftWrap = false) {
  const sub = subtotal(lines, price);
  const empty = sub === 0;
  // Free standard delivery over the threshold; express is always charged.
  const shipping = empty ? 0 : delivery === "express" ? rates.express : sub >= rates.freeOver ? 0 : rates.standard;
  const wrap = giftWrap && !empty ? rates.giftWrap : 0;
  return { subtotal: sub, shipping, giftWrap: wrap, total: sub + shipping + wrap, toFreeShipping: Math.max(0, rates.freeOver - sub) };
}
