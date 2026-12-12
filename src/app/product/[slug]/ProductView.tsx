"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import type { Product } from "@/data/products";
import { MAX_QTY } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Img } from "@/components/Img";
import { HeartIcon, MinusIcon, PlusIcon } from "@/components/Icons";
import { Stars } from "@/components/Stars";
import { Text } from "@/components/Text";

type Props = { product: Product; hourLabel?: string; rating: { count: number; average: number } };

export function ProductView({ product: p, hourLabel, rating }: Props) {
  const { add, isWished, toggleWish, ready } = useStore();
  const [variantId, setVariantId] = useState(p.variants[0].id);
  const [qty, setQty] = useState(1);
  const variant = p.variants.find((v) => v.id === variantId) ?? p.variants[0];
  const wished = ready && isWished(p.slug);

  // Preselect the variant from ?v= (links from the bag point at the exact size).
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("v");
    if (v && p.variants.some((x) => x.id === v)) setVariantId(v);
  }, [p.variants]);

  const isCandle = p.category === "candles" || p.category === "travel" || p.category === "gift-sets";

  return (
    <div className="container pdp">
      <div className="pdp__gallery" aria-label={`${p.name} photographs`}>
        {p.images.map((src, i) => (
          <figure key={src} className="pdp__shot">
            <Img src={src} alt={p.alts?.[i] ?? (i === 0 ? p.name : `${p.name} in a room`)} priority={i === 0} sizes="(min-width: 60rem) 55vw, 90vw" />
          </figure>
        ))}
      </div>

      <div className="pdp__info">
        <div className="pdp__sticky">
          {hourLabel && <p className="pdp__hour">For the {hourLabel.toLowerCase()}</p>}
          <h1 className="pdp__name">{p.name}</h1>
          <p className="pdp__tagline">{p.tagline}</p>
          {rating.count > 0 && (
            <a href="#reviews" className="pdp__rating">
              <Stars value={rating.average} />
              <span>{rating.count} {rating.count === 1 ? "review" : "reviews"}</span>
            </a>
          )}
          <p className="pdp__price num" aria-live="polite">{formatMoney(variant.price * qty)}</p>

          {p.variants.length > 1 && (
            <fieldset className="variants">
              <legend>{p.option ?? "Size"}</legend>
              <div className="variants__options">
                {p.variants.map((v) => (
                  <label key={v.id} className="variant">
                    <input type="radio" name="variant" value={v.id} checked={v.id === variantId} onChange={() => setVariantId(v.id)} />
                    <span className="variant__label">{v.label}</span>
                    <span className="variant__detail">{formatMoney(v.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <dl className="pdp__spec">
            <div><dt>Format</dt><dd>{variant.detail}</dd></div>
            {variant.burnTime && <div><dt>{p.category === "diffusers" ? "Lasts" : "Burn time"}</dt><dd><Text>{variant.burnTime}</Text></dd></div>}
          </dl>

          <div className="pdp__buy">
            <div className="qty qty--large" role="group" aria-label="Quantity">
              <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}><MinusIcon /></button>
              <output className="num" aria-live="polite">{qty}</output>
              <button type="button" aria-label="Increase quantity" disabled={qty >= MAX_QTY} onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}><PlusIcon /></button>
            </div>
            <button type="button" className="btn btn--primary pdp__add" onClick={() => { add(p.slug, variant.id, qty); setQty(1); }}>
              Add to bag
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--framed"
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
              onClick={() => toggleWish(p.slug)}
            >
              <HeartIcon filled={wished} />
            </button>
          </div>
          <p className="fine">
            Complimentary standard delivery over {formatMoney(site.shipping.freeOver)}. Gift wrapping at checkout.
          </p>

          <p className="pdp__desc">{p.description}</p>

          {p.notes && (
            <dl className="notes" aria-label="Fragrance notes">
              <div><dt>Top</dt><dd>{p.notes.top}</dd></div>
              <div><dt>Heart</dt><dd>{p.notes.heart}</dd></div>
              <div><dt>Base</dt><dd>{p.notes.base}</dd></div>
            </dl>
          )}

          <div className="accordion">
            <details>
              <summary>Ingredients and materials</summary>
              <dl className="pdp__spec">
                {p.ingredients.map((i) => <div key={i.label}><dt>{i.label}</dt><dd><Text>{i.value}</Text></dd></div>)}
              </dl>
            </details>
            {isCandle && (
              <details>
                <summary>Burning it well</summary>
                <p>Let the first burn reach the edge of the vessel. Trim the wick to 5 mm before each light, burn for up to four hours at a time, and stop when 1 cm of wax remains. <Link href="/care/" className="textlink">The full care guide</Link></p>
              </details>
            )}
            <details>
              <summary>Delivery and returns</summary>
              <p>Standard delivery in {site.shipping.standardTime}, express in {site.shipping.expressTime}. <Link href="/policies/returns/" className="textlink">Returns policy</Link></p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
