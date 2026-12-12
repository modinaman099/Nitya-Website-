"use client";

import Link from "next/link";
import { fromPrice, type Product } from "@/data/products";
import { ratingSummary, reviewsFor } from "@/data/reviews";
import { formatMoney } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Img } from "./Img";
import { HeartIcon } from "./Icons";
import { Stars } from "./Stars";

export function ProductCard({ product: p, priority }: { product: Product; priority?: boolean }) {
  const { isWished, toggleWish, add, ready } = useStore();
  const wished = ready && isWished(p.slug);
  const rating = ratingSummary(reviewsFor(p.slug));
  const single = p.variants.length === 1;
  const samePrice = p.variants.every((v) => v.price === p.variants[0].price);
  const href = `/product/${p.slug}/`;

  return (
    <article className="card">
      <div className="card__media">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Img src={p.images[0]} alt="" className="card__img" priority={priority} />
          <Img src={p.images[1]} alt="" className="card__img card__img--alt" />
        </Link>
        {p.isNew && <span className="tag">New</span>}
        <button
          type="button"
          className="icon-btn card__wish"
          aria-pressed={wished}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          onClick={() => toggleWish(p.slug)}
        >
          <HeartIcon filled={wished} size={20} />
        </button>
      </div>
      <div className="card__body">
        <h3 className="card__name"><Link href={href}>{p.name}</Link></h3>
        <p className="card__line">{p.tagline}</p>
        <div className="card__foot">
          <p className="card__price num">
            {samePrice ? formatMoney(p.variants[0].price) : `From ${formatMoney(fromPrice(p))}`}
          </p>
          {rating.count > 0 && <Stars value={rating.average} size={12} />}
        </div>
        {single ? (
          <button type="button" className="card__add" onClick={() => add(p.slug, p.variants[0].id)}>
            Add to bag<span className="visually-hidden">: {p.name}</span>
          </button>
        ) : (
          <Link href={href} className="card__add">
            Choose {(p.option ?? "size").toLowerCase()}<span className="visually-hidden"> for {p.name}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
