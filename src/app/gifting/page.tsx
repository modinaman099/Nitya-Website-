import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { fromPrice, products } from "@/data/products";
import { formatMoney } from "@/lib/format";
import { PageHead } from "@/components/PageHead";
import { ProductCard } from "@/components/ProductCard";
import { Img } from "@/components/Img";

export const metadata: Metadata = { title: "Gifting", description: "Gift sets, wrapping and a written card, ready to send." };

const SMALL_GIFT = 50;

export default function GiftingPage() {
  const sets = products.filter((p) => p.category === "gift-sets");
  const small = products.filter((p) => p.category !== "gift-sets" && fromPrice(p) <= SMALL_GIFT).slice(0, 4);

  return (
    <>
      <PageHead title="Gifts that light up a room" line="Boxed sets, small things for the post, and wrapping with a written card." />

      <section className="band band--morning" aria-labelledby="sets-title">
        <div className="container">
          <div className="band__head"><h2 id="sets-title" className="section-title">Boxed and ready</h2></div>
          <div className={`grid ${sets.length <= 2 ? "grid--2" : "grid--4"}`}>
            {sets.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      <section className="band band--late" aria-labelledby="wrap-title">
        <div className="container split">
          <figure className="split__media split__media--wide">
            <Img src="/images/products/evening-set-2.jpg" alt="Tea lights glowing in the dark" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <div className="split__text">
            <h2 id="wrap-title" className="section-title">Wrapped, with a card</h2>
            <p>Add gift wrapping at checkout for {formatMoney(site.giftWrapPrice)}. We write your message on a card, tuck it inside and leave the prices off the packing slip.</p>
            <Link href="/shop/" className="textlink">Choose a candle to wrap</Link>
          </div>
        </div>
      </section>

      {small.length > 0 && (
        <section className="band band--afternoon" aria-labelledby="small-title">
          <div className="container">
            <div className="band__head">
              <h2 id="small-title" className="section-title">Under {formatMoney(SMALL_GIFT)}</h2>
              <Link href={`/shop/?max=${SMALL_GIFT}`} className="textlink">See them all</Link>
            </div>
            <div className="grid grid--4">
              {small.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="band band--evening" aria-labelledby="unsure-title">
        <div className="container split__text">
          <h2 id="unsure-title" className="section-title">Not sure which scent?</h2>
          <p>Answer three questions about their evenings and we'll suggest a match.</p>
          <Link href="/scent-finder/" className="btn btn--light" style={{ justifySelf: "start" }}>Use the scent finder</Link>
        </div>
      </section>
    </>
  );
}
