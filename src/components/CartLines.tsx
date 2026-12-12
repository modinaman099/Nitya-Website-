"use client";

import Link from "next/link";
import { getProduct } from "@/data/products";
import { MAX_QTY } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Img } from "./Img";
import { MinusIcon, PlusIcon } from "./Icons";

/** The bag's line items, shared by the drawer, the bag page and checkout. */
export function CartLines({ compact, readOnly, onNavigate }: { compact?: boolean; readOnly?: boolean; onNavigate?: () => void }) {
  const { lines, update, remove } = useStore();

  return (
    <ul className={`lines${compact ? " lines--compact" : ""}`}>
      {lines.map((l) => {
        const p = getProduct(l.slug);
        const v = p?.variants.find((x) => x.id === l.variantId);
        if (!p || !v) return null;
        const href = `/product/${p.slug}/?v=${v.id}`;
        return (
          <li key={`${l.slug}-${l.variantId}`} className="line">
            <Link href={href} className="line__media" onClick={onNavigate} tabIndex={-1} aria-hidden="true">
              <Img src={p.images[0]} alt="" />
            </Link>
            <div className="line__info">
              <Link href={href} className="line__name" onClick={onNavigate}>{p.name}</Link>
              <p className="line__meta">{p.variants.length > 1 ? `${v.label}, ${v.detail}` : v.detail}</p>
              {readOnly ? (
                <p className="line__meta">Quantity {l.qty}</p>
              ) : (
                <div className="line__actions">
                  <div className="qty" role="group" aria-label={`Quantity of ${p.name}`}>
                    <button type="button" aria-label="Decrease quantity" onClick={() => update(l.slug, l.variantId, l.qty - 1)}>
                      <MinusIcon />
                    </button>
                    <output aria-live="polite" className="num">{l.qty}</output>
                    <button type="button" aria-label="Increase quantity" disabled={l.qty >= MAX_QTY} onClick={() => update(l.slug, l.variantId, l.qty + 1)}>
                      <PlusIcon />
                    </button>
                  </div>
                  <button type="button" className="textlink textlink--quiet" onClick={() => remove(l.slug, l.variantId)}>
                    Remove
                  </button>
                </div>
              )}
            </div>
            <p className="line__price num">{formatMoney(v.price * l.qty)}</p>
          </li>
        );
      })}
    </ul>
  );
}
