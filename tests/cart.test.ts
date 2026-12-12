import { test } from "node:test";
import assert from "node:assert/strict";
import { addLine, setQty, removeLine, totals, itemCount, validLines, MAX_QTY, type CartLine } from "../src/lib/cart.ts";

const prices: Record<string, number> = { "a:classic": 70, "a:grand": 150, "b:tin": 30 };
const price = (s: string, v: string) => prices[`${s}:${v}`];
const rates = { freeOver: 150, standard: 12, express: 24, giftWrap: 8 };

test("adding the same variant merges, a different variant adds a line", () => {
  let c: CartLine[] = [];
  c = addLine(c, "a", "classic");
  c = addLine(c, "a", "classic", 2);
  c = addLine(c, "a", "grand");
  assert.deepEqual(c, [{ slug: "a", variantId: "classic", qty: 3 }, { slug: "a", variantId: "grand", qty: 1 }]);
  assert.equal(itemCount(c), 4);
});

test("quantities clamp to 0..MAX_QTY and 0 removes", () => {
  let c = addLine([], "b", "tin", 99);
  assert.equal(c[0].qty, MAX_QTY);
  c = setQty(c, "b", "tin", 0);
  assert.deepEqual(c, []);
  assert.deepEqual(removeLine(addLine([], "b", "tin"), "b", "tin"), []);
});

test("shipping: charged under threshold, free at it, express always charged", () => {
  const under = addLine([], "a", "classic"); // 70
  assert.deepEqual(totals(under, price, rates), { subtotal: 70, shipping: 12, giftWrap: 0, total: 82, toFreeShipping: 80 });
  const at = addLine([], "a", "grand"); // 150
  assert.equal(totals(at, price, rates).shipping, 0);
  assert.equal(totals(at, price, rates, "express").shipping, 24);
});

test("gift wrap adds once; empty cart totals zero", () => {
  const c = addLine(addLine([], "b", "tin", 2), "a", "classic"); // 130
  assert.equal(totals(c, price, rates, "standard", true).total, 130 + 12 + 8);
  assert.equal(totals([], price, rates, "express", true).total, 0);
});

test("stale lines are dropped", () => {
  assert.deepEqual(validLines([{ slug: "gone", variantId: "x", qty: 1 }, { slug: "b", variantId: "tin", qty: 1 }], price), [{ slug: "b", variantId: "tin", qty: 1 }]);
});
