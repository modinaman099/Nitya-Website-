"use client";

import Link from "next/link";
import { useState } from "react";
import { hours, type Hour } from "@/data/products";
import { Img } from "./Img";

// One photograph per hour. Swap these for your own campaign images.
const pictures: Record<Hour, { src: string; alt: string }> = {
  morning: { src: "/images/editorial/ritual.jpg", alt: "A hand lighting a small white candle on a marble table in morning light" },
  afternoon: { src: "/images/editorial/window.jpg", alt: "A reed diffuser on a windowsill in soft afternoon light" },
  dusk: { src: "/images/editorial/dusk.jpg", alt: "Pillar candles glowing by a window at dusk" },
  night: { src: "/images/editorial/night.jpg", alt: "Lit pillar candles in a dark room at night" },
};

/** The homepage hero: the day as a timetable. Hovering or focusing an hour changes the picture. */
export function HeroHours() {
  const [active, setActive] = useState<Hour>("morning");

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <div className="hero__intro">
        <h1 id="hero-title" className="hero__title">Scent, set to the hour</h1>
        <p className="hero__line">Candles composed for the moment you strike the match.</p>
        <div className="hero__actions">
          <Link href="/shop/" className="btn btn--primary">Shop candles</Link>
          <Link href="/scent-finder/" className="textlink">Find your scent</Link>
        </div>
        </div>
        <ol className="hours" aria-label="Shop by the hour">
          {hours.map((h) => (
            <li key={h.id}>
              <Link
                href={`/shop/?hour=${h.id}`}
                className="hours__row"
                data-active={active === h.id || undefined}
                onMouseEnter={() => setActive(h.id)}
                onFocus={() => setActive(h.id)}
              >
                <span className="hours__time num">{h.time}</span>
                <span className="hours__name">{h.label}</span>
                <span className="hours__mood">{h.mood}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <div className="hero__media">
        {hours.map((h, i) => (
          <div key={h.id} className="hero__frame" data-active={active === h.id || undefined}>
            <Img src={pictures[h.id].src} alt={pictures[h.id].alt} priority={i === 0} sizes="(min-width: 60rem) 45vw, 100vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
