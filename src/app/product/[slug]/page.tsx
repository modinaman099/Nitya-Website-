import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getProduct, hours, products } from "@/data/products";
import { ratingSummary, reviewsFor } from "@/data/reviews";
import { ProductView } from "./ProductView";
import { ProductCard } from "@/components/ProductCard";
import { Stars } from "@/components/Stars";
import { SampleNote } from "@/components/SampleNote";

export const dynamicParams = false; // only the slugs below exist; anything else is the 404 page

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: `${p.tagline} ${p.description}`.slice(0, 160), openGraph: { images: [p.images[0]] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  const list = reviewsFor(p.slug);
  const summary = ratingSummary(list);
  const category = categories.find((c) => c.id === p.category)!;
  const hour = hours.find((h) => h.id === p.hour);
  const related = products
    .filter((x) => x.slug !== p.slug && (x.hour === p.hour || x.category === p.category))
    .sort((a, b) => Number(b.hour === p.hour) - Number(a.hour === p.hour))
    .slice(0, 4);

  return (
    <>
      <nav className="crumbs container" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/shop/">Shop</Link></li>
          <li><Link href={`/shop/?category=${category.id}`}>{category.label}</Link></li>
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>

      <ProductView product={p} hourLabel={hour?.label} rating={summary} />

      <section id="reviews" className="band band--afternoon" aria-labelledby="rev-title">
        <div className="container reviews">
          <div className="reviews__summary">
            <h2 id="rev-title" className="section-title">Reviews</h2>
            {summary.count > 0 ? (
              <>
                <p className="quotes__avg num">{summary.average.toFixed(1)}</p>
                <Stars value={summary.average} size={16} />
                <p className="quotes__count">from {summary.count} {summary.count === 1 ? "review" : "reviews"}</p>
                <ul className="bars" aria-label="Rating breakdown">
                  {summary.breakdown.map((b) => (
                    <li key={b.stars}>
                      <span>{b.stars} star</span>
                      <span className="bars__track"><span className="bars__fill" style={{ transform: `scaleX(${summary.count ? b.count / summary.count : 0})` }} /></span>
                      <span className="num">{b.count}</span>
                    </li>
                  ))}
                </ul>
                <SampleNote />
              </>
            ) : (
              <p>No reviews yet. Burned this candle? Tell us how it went.</p>
            )}
            <Link href={`/reviews/?product=${p.slug}#write`} className="textlink">Write a review</Link>
          </div>
          {summary.count > 0 && (
            <ul className="reviews__list">
              {list.map((r) => (
                <li key={r.title} className="review">
                  <Stars value={r.rating} />
                  <h3 className="review__title">{r.title}</h3>
                  <p>{r.body}</p>
                  <p className="review__meta">{r.author}, <time dateTime={r.date}>{new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</time></p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="band band--morning" aria-labelledby="rel-title">
          <div className="container">
            <div className="band__head">
              <h2 id="rel-title" className="section-title">{hour ? `More for the ${hour.label.toLowerCase()}` : "You may also like"}</h2>
            </div>
            <div className="grid grid--4">
              {related.map((r) => <ProductCard key={r.slug} product={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
