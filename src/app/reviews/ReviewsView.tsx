"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { site } from "@/config/site";
import { getProduct, products } from "@/data/products";
import { ratingSummary, reviews } from "@/data/reviews";
import { formMessages, useForm } from "@/lib/useForm";
import { Stars } from "@/components/Stars";
import { SampleNote } from "@/components/SampleNote";

export function ReviewsView() {
  const [product, setProduct] = useState("");
  const [sort, setSort] = useState<"recent" | "high" | "low">("recent");
  const { state, submit } = useForm(site.forms.review);

  // ?product=slug preselects the filter and the form (links from product pages).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("product");
    if (p && getProduct(p)) setProduct(p);
  }, []);

  const list = useMemo(() => {
    const l = reviews.filter((r) => !product || r.product === product);
    return [...l].sort((a, b) => (sort === "recent" ? b.date.localeCompare(a.date) : sort === "high" ? b.rating - a.rating : a.rating - b.rating));
  }, [product, sort]);
  const summary = ratingSummary(list);
  const reviewed = products.filter((p) => reviews.some((r) => r.product === p.slug));

  return (
    <div className="container">
      <div className="reviews">
        <div className="reviews__summary">
          {summary.count > 0 && (
            <>
              <p className="quotes__avg num">{summary.average.toFixed(1)}</p>
              <Stars value={summary.average} size={16} />
              <p className="quotes__count">from {summary.count} {summary.count === 1 ? "review" : "reviews"}</p>
              <ul className="bars" aria-label="Rating breakdown">
                {summary.breakdown.map((b) => (
                  <li key={b.stars}>
                    <span>{b.stars} star</span>
                    <span className="bars__track"><span className="bars__fill" style={{ transform: `scaleX(${b.count / summary.count})` }} /></span>
                    <span className="num">{b.count}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <SampleNote />
          <div className="select">
            <label htmlFor="rv-product">Product</label>
            <select id="rv-product" value={product} onChange={(e) => setProduct(e.target.value)}>
              <option value="">All products</option>
              {reviewed.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            </select>
          </div>
          <div className="select">
            <label htmlFor="rv-sort">Sort by</label>
            <select id="rv-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="recent">Most recent</option>
              <option value="high">Highest rated</option>
              <option value="low">Lowest rated</option>
            </select>
          </div>
        </div>

        {list.length ? (
          <ul className="reviews__list">
            {list.map((r) => (
              <li key={`${r.product}-${r.title}`} className="review">
                <Stars value={r.rating} />
                <h2 className="review__title">{r.title}</h2>
                <p>{r.body}</p>
                <p className="review__meta">
                  {r.author}, <time dateTime={r.date}>{new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</time>, on{" "}
                  <Link href={`/product/${r.product}/`}>{getProduct(r.product)?.name}</Link>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty"><p className="empty__title">No reviews for this one yet</p><p>Be the first to write one below.</p></div>
        )}
      </div>

      <section id="write" className="band" aria-labelledby="write-title">
        <h2 id="write-title" className="section-title">Write a review</h2>
        <p className="pagehead__line">Tell others how it burned, how far it carried and which room it suits.</p>
        {state === "sent" ? (
          <p className="empty__title" role="status">Thank you. Your review will appear once we've read it.</p>
        ) : (
          <form className="contact__form" noValidate onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}>
            <div className="field field--wide">
              <label htmlFor="w-product">Product</label>
              <select id="w-product" name="product" required value={product} onChange={(e) => setProduct(e.target.value)}>
                <option value="">Choose a product</option>
                {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
              <p className="field__error">Choose the product you're reviewing.</p>
            </div>
            <fieldset className="field field--wide variants">
              <legend>Rating</legend>
              <div className="variants__options">
                {[5, 4, 3, 2, 1].map((n) => (
                  <label key={n} className="variant">
                    <input type="radio" name="rating" value={n} required />
                    <span className="variant__label">{n} {n === 1 ? "star" : "stars"}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field field--wide">
              <label htmlFor="w-title">Headline</label>
              <input id="w-title" name="title" required maxLength={80} />
              <p className="field__error">Add a short headline.</p>
            </div>
            <div className="field field--wide">
              <label htmlFor="w-body">Your review</label>
              <textarea id="w-body" name="review" required minLength={20} maxLength={1200} rows={5} />
              <p className="field__error">Write at least 20 characters.</p>
            </div>
            <div className="field">
              <label htmlFor="w-name">Name, as shown</label>
              <input id="w-name" name="name" autoComplete="name" required />
              <p className="field__error">Add the name to show.</p>
            </div>
            <div className="field">
              <label htmlFor="w-email">Email, never shown</label>
              <input id="w-email" name="email" type="email" autoComplete="email" inputMode="email" required />
              <p className="field__error">Write it as name@example.com.</p>
            </div>
            <button type="submit" className="btn btn--primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit review"}</button>
            <p className={`form-status form-status--${state} field--wide`} aria-live="polite">
              {state === "error" || state === "not-connected" ? formMessages[state] : ""}
            </p>
          </form>
        )}
      </section>
    </div>
  );
}
