"use client";

import { useRef, useState } from "react";
import { families, hours, products, rooms, type Family, type Hour, type Product, type Room } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type Answers = { hour?: Hour; family?: Family; room?: Room };

/** Scores each scented product: the hour matters most, then the family, then the room. */
export function recommend(a: Answers, list: Product[] = products): Product[] {
  return list
    .filter((p) => p.family && p.category !== "accessories")
    .map((p) => ({ p, score: (p.hour === a.hour ? 3 : 0) + (p.family === a.family ? 2 : 0) + (a.room && p.rooms.includes(a.room) ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || Number(!!y.p.bestseller) - Number(!!x.p.bestseller))
    .slice(0, 3)
    .map((x) => x.p);
}

const familyHints: Record<Family, string> = {
  woody: "Cedar, oud, smoke",
  floral: "Tuberose, jasmine",
  citrus: "Bergamot, neroli",
  amber: "Benzoin, tonka, vanilla",
  green: "Fig leaf, tea, moss",
};

export function Finder() {
  const [a, setA] = useState<Answers>({});
  const [shown, setShown] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const complete = !!(a.hour && a.family && a.room);
  const picks = shown ? recommend(a) : [];

  return (
    <div className="container finder">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!complete) return;
          setShown(true);
          requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
        }}
      >
        <Question n={1} title="When will you light it?" name="hour" value={a.hour}
          options={hours.map((h) => ({ id: h.id, label: h.label, hint: h.mood }))}
          onChange={(v) => { setA({ ...a, hour: v as Hour }); setShown(false); }} />
        <Question n={2} title="Which scents do you reach for?" name="family" value={a.family}
          options={families.map((f) => ({ id: f.id, label: f.label, hint: familyHints[f.id] }))}
          onChange={(v) => { setA({ ...a, family: v as Family }); setShown(false); }} />
        <Question n={3} title="Where will it burn?" name="room" value={a.room}
          options={rooms.map((r) => ({ id: r.id, label: r.label, hint: "" }))}
          onChange={(v) => { setA({ ...a, room: v as Room }); setShown(false); }} />
        <div className="hero__actions">
          <button type="submit" className="btn btn--primary" disabled={!complete} aria-disabled={!complete}>
            Show my scents
          </button>
          {!complete && <p className="fine">Answer all three to see your match.</p>}
          {(a.hour || a.family || a.room) && (
            <button type="button" className="textlink textlink--quiet" onClick={() => { setA({}); setShown(false); }}>Start again</button>
          )}
        </div>
      </form>

      <div ref={resultRef} className="finder__result" aria-live="polite">
        {shown && (
          <section className="band" aria-labelledby="match-title">
            <div className="band__head">
              <h2 id="match-title" className="section-title">{picks.length ? "Your scents" : "No close match"}</h2>
            </div>
            {picks.length ? (
              <div className="grid grid--3">{picks.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
            ) : (
              <p>Nothing fits all three answers. Try a different hour or family.</p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function Question({ n, title, name, value, options, onChange }: {
  n: number; title: string; name: string; value?: string;
  options: { id: string; label: string; hint: string }[]; onChange: (v: string) => void;
}) {
  return (
    <fieldset className="finder__q">
      <legend><span className="num">{n} of 3</span>{title}</legend>
      <div className="finder__opts">
        {options.map((o) => (
          <label key={o.id} className="finder__opt">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <strong>{o.label}</strong>
            {o.hint && <span>{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
