import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { PageHead } from "@/components/PageHead";
import { Img } from "@/components/Img";
import { Text } from "@/components/Text";

export const metadata: Metadata = { title: "About", description: `Why ${site.name} composes every candle for an hour of the day.` };

export default function AboutPage() {
  return (
    <>
      <PageHead title="A house built around the hour" line="Most candles are named for a place or a flower. Ours are named for a time of day." />

      <section className="band band--morning" aria-labelledby="why-title">
        <div className="container split">
          <figure className="split__media">
            <Img src="/images/editorial/tealights.jpg" alt="Rows of lit tea lights in a dark room" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <div className="split__text">
            <h2 id="why-title" className="section-title">Why the hour</h2>
            <p className="lede">A room smells different at seven in the morning than at ten at night, and so do we.</p>
            <p>So we begin each candle with a moment rather than a list of notes: the window opened before breakfast, the lamp switched on at six, the fire left to settle after guests leave. Then we compose the scent that belongs to it.</p>
          </div>
        </div>
      </section>

      <section className="band band--afternoon" aria-labelledby="believe-title">
        <div className="container">
          <div className="band__head"><h2 id="believe-title" className="section-title">What we hold to</h2></div>
          <dl className="facts">
            <div><dt>Fewer scents</dt><dd>A short collection, each scent with a reason to exist and an hour to belong to.</dd></div>
            <div><dt>A vessel to keep</dt><dd>Glass and ceramic worth cleaning and using again once the wax is gone.</dd></div>
            <div><dt>Chosen by the hour</dt><dd>Every scent is named for a moment of the day, so choosing one starts with when you light it.</dd></div>
            <div><dt>Your principle</dt><dd><Text>[A fourth principle the house stands by]</Text></dd></div>
          </dl>
        </div>
      </section>

      <section className="band band--late" aria-labelledby="origin-title">
        <div className="container split split--flip">
          <figure className="split__media split__media--wide">
            <Img src="/images/editorial/smoke.jpg" alt="Smoke curling from freshly extinguished pillar candles" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <div className="split__text">
            <h2 id="origin-title" className="section-title">Where it started</h2>
            <p><Text>[Founder story: who started the house, when, where, and why]</Text></p>
            <p><Text>[The studio today: where candles are made and by how many people]</Text></p>
            <Link href="/craftsmanship/" className="textlink">How a candle is made</Link>
          </div>
        </div>
      </section>
    </>
  );
}
