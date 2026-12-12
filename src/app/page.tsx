import Link from "next/link";
import { categories, getProduct, products } from "@/data/products";
import { ratingSummary, reviews } from "@/data/reviews";
import { formatMoney } from "@/lib/format";
import { HeroHours } from "@/components/HeroHours";
import { ProductCard } from "@/components/ProductCard";
import { Img } from "@/components/Img";
import { Stars } from "@/components/Stars";
import { AddToBag } from "@/components/AddToBag";
import { SampleNote } from "@/components/SampleNote";

// Lead image per category for the "ways to scent a room" row.
const categoryImage: Record<string, string> = {
  candles: "/images/products/amber-hour-1.jpg",
  travel: "/images/products/travel-ember-1.jpg",
  diffusers: "/images/products/diffuser-amber-1.jpg",
  "gift-sets": "/images/products/discovery-set-1.jpg",
  accessories: "/images/products/snuffer-1.jpg",
};

export default function Home() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);
  const trio = getProduct("discovery-trio")!;
  const summary = ratingSummary(reviews);
  const quotes = reviews.filter((r) => r.rating === 5).slice(0, 2);

  return (
    <>
      <div className="container">
        <HeroHours />
      </div>

      {/* Morning: the bestsellers */}
      <section className="band band--morning" aria-labelledby="best-title">
        <div className="container">
          <div className="band__head">
            <h2 id="best-title" className="section-title">Lit most often</h2>
            <Link href="/shop/" className="textlink">Shop every scent</Link>
          </div>
          <div className="grid grid--4">
            {bestsellers.map((p, i) => (
              <div key={p.slug} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Afternoon: the idea behind the house */}
      <section className="band band--afternoon" aria-labelledby="story-title">
        <div className="container story">
          <figure className="story__media">
            <Img src="/images/editorial/pour.jpg" alt="Wax being poured from a jug, a thermometer resting in it" sizes="(min-width: 60rem) 55vw, 100vw" />
          </figure>
          <div className="story__text">
            <h2 id="story-title" className="section-title">Every scent begins with an hour</h2>
            <p>We start with a moment, not a note: the open window at seven, the lamp at six, the last log at ten. Then we build the scent that belongs there.</p>
            <div className="story__links">
              <Link href="/about/" className="textlink">Our story</Link>
              <Link href="/craftsmanship/" className="textlink">How a candle is made</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Late afternoon: ways to scent a room */}
      <section className="band band--late" aria-labelledby="ways-title">
        <div className="container">
          <div className="band__head">
            <h2 id="ways-title" className="section-title">Five ways to scent a room</h2>
          </div>
          <ul className="ways">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={c.id === "gift-sets" ? "/gifting/" : `/shop/?category=${c.id}`} className="ways__item">
                  <span className="ways__media"><Img src={categoryImage[c.id]} alt="" /></span>
                  <span className="ways__name">{c.label}</span>
                  <span className="ways__count num">{products.filter((p) => p.category === c.id).length === 1 ? "1 piece" : `${products.filter((p) => p.category === c.id).length} pieces`}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dusk: the gift */}
      <section className="band band--dusk" aria-labelledby="gift-title">
        <div className="container offer">
          <figure className="offer__media">
            <Img src={trio.images[0]} alt="Three wood-wick candles in glazed ceramic cups" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <div className="offer__text">
            <h2 id="gift-title" className="section-title">The whole day, in one box</h2>
            <p>{trio.description}</p>
            <p className="offer__price num">{formatMoney(trio.variants[0].price)}</p>
            <div className="offer__actions">
              <AddToBag slug={trio.slug} variantId={trio.variants[0].id} label="Add the trio to bag" />
              <Link href="/gifting/" className="textlink">All gifts</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Evening: what people say */}
      <section className="band band--evening" aria-labelledby="reviews-title">
        <div className="container">
          <div className="band__head">
            <h2 id="reviews-title" className="section-title">Read by candlelight</h2>
            <Link href="/reviews/" className="textlink">All reviews</Link>
          </div>
          <div className="quotes">
            <div className="quotes__score">
              <p className="quotes__avg num">{summary.average.toFixed(1)}</p>
              <Stars value={summary.average} size={16} />
              <p className="quotes__count">from {summary.count} reviews</p>
              <SampleNote />
            </div>
            {quotes.map((r) => (
              <figure key={r.title} className="quote" data-reveal>
                <blockquote>
                  <p className="quote__title">{r.title}</p>
                  <p>{r.body}</p>
                </blockquote>
                <figcaption>{r.author} on <Link href={`/product/${r.product}/`}>{getProduct(r.product)?.name}</Link></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Night: the ritual */}
      <section className="band band--night" aria-labelledby="ritual-title">
        <div className="container ritual">
          <h2 id="ritual-title" className="section-title">The first burn sets every burn after</h2>
          <ol className="ritual__steps">
            <li><strong>Burn to the edge.</strong> Let the first melt reach the glass.</li>
            <li><strong>Trim to 5 mm.</strong> A short wick keeps the flame calm.</li>
            <li><strong>Snuff, don’t blow.</strong> No smoke, and the scent stays true.</li>
          </ol>
          <Link href="/care/" className="textlink">The full care guide</Link>
        </div>
      </section>
    </>
  );
}
