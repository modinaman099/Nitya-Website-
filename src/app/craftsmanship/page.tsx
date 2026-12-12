import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Img } from "@/components/Img";
import { Text } from "@/components/Text";

export const metadata: Metadata = { title: "Craftsmanship", description: "From the first sketch of a scent to the last check before a candle leaves the studio." };

// Each step: what happens and the detail only the brand can confirm (in brackets).
const steps = [
  { title: "Compose", body: "A scent is drafted against a moment of the day, then tested cold and burning until it fits.", fact: "[Who composes the scents, and with which perfumer or supplier]" },
  { title: "Blend", body: "Fragrance is folded into the melted wax at a set temperature so it binds evenly and throws well across the room.", fact: "[Wax blend and fragrance load]" },
  { title: "Pour", body: "Wicks are centred and held while the wax is poured in a slow, single stream to avoid air pockets.", fact: "[Pouring method: by hand or in small batches]" },
  { title: "Cure", body: "Poured candles rest before they are sold. Curing lets the scent settle into the wax so the first burn is as strong as the last.", fact: "[Curing time in days]" },
  { title: "Check", body: "Before boxing, a candle should show an even surface, a centred wick and a clean label.", fact: "[Quality checks and test burns]" },
];

export default function CraftPage() {
  return (
    <>
      <PageHead title="How a candle is made" line="Five steps between the idea of an hour and a candle you can light." />

      <section className="band band--morning" aria-label="The process">
        <div className="container split">
          <figure className="split__media">
            <Img src="/images/editorial/wicks.jpg" alt="Rows of wicked candle tins waiting to be filled" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                  <p className="fine"><Text>{s.fact}</Text></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--late" aria-labelledby="mat-title">
        <div className="container">
          <div className="band__head"><h2 id="mat-title" className="section-title">What goes into each one</h2></div>
          <dl className="facts">
            <div><dt>Wax</dt><dd><Text>[Wax type, origin and why it was chosen]</Text></dd></div>
            <div><dt>Wick</dt><dd><Text>[Wick material and how it is sized per vessel]</Text></dd></div>
            <div><dt>Fragrance</dt><dd><Text>[Fragrance sourcing and safety standard]</Text></dd></div>
            <div><dt>Vessel</dt><dd><Text>[Vessel makers and materials]</Text></dd></div>
          </dl>
        </div>
      </section>

      <section className="band band--evening" aria-labelledby="pour-title">
        <div className="container split split--flip">
          <figure className="split__media split__media--wide">
            <Img src="/images/editorial/pour.jpg" alt="Wax being poured into a steel jug with a thermometer" sizes="(min-width: 60rem) 50vw, 100vw" />
          </figure>
          <div className="split__text">
            <h2 id="pour-title" className="section-title">Made to be burned well</h2>
            <p>A candle is only as good as its burn. The care guide covers the first light, the wick and the last centimetre.</p>
            <Link href="/care/" className="btn btn--light">Read the care guide</Link>
          </div>
        </div>
      </section>
    </>
  );
}
