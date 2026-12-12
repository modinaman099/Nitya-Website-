import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Img } from "@/components/Img";

export const metadata: Metadata = { title: "Candle care", description: "How to burn a candle well, from the first light to the last centimetre." };

const steps = [
  { title: "The first burn", body: "Let the melted wax reach the edge of the vessel before you put it out, usually two to three hours. Wax remembers its first melt pool; a short first burn leaves a tunnel." },
  { title: "Trim the wick", body: "Trim to about 5 mm before every light, once the wax has cooled. A long wick smokes, flickers and blackens the glass." },
  { title: "Burn in sessions", body: "Up to four hours at a time. Longer and the wick mushrooms, the flame grows and the vessel gets too hot." },
  { title: "Snuff, don't blow", body: "A snuffer puts the flame out without smoke or splashed wax, and keeps the scent of the room clean. Dip the wick and straighten it to finish." },
  { title: "Stop at a centimetre", body: "When about 1 cm of wax remains, the candle is finished. Burning lower can overheat the base of the vessel." },
  { title: "Reuse the vessel", body: "Pour boiling water into the vessel, let the wax float and set, lift it out and wash. It makes a good pot for brushes, matches or a small plant." },
];

export default function CarePage() {
  return (
    <>
      <PageHead title="How to burn a candle well" line="Six habits that make a candle last longer and smell truer." />
      <section className="band band--morning" aria-label="Care guide">
        <div className="container split split--flip">
          <figure className="split__media">
            <Img src="/images/products/snuffer-2.jpg" alt="A single flame in a dark room" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band band--night" aria-labelledby="safe-title">
        <div className="container ritual">
          <h2 id="safe-title" className="section-title">Always, every time</h2>
          <ol className="ritual__steps">
            <li><strong>Stay in the room.</strong> Never leave a burning candle unattended.</li>
            <li><strong>Give it space.</strong> Away from curtains, shelves, draughts, children and pets.</li>
            <li><strong>Stand it on something solid.</strong> A flat, heat-resistant surface, never directly on wood.</li>
          </ol>
          <Link href="/shop/?category=accessories" className="textlink">Shop the snuffer</Link>
        </div>
      </section>
    </>
  );
}
