"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, families, hours, products } from "@/data/products";
import { filterProducts, sortOptions, sortProducts, type SortKey } from "@/lib/search";
import { formatMoney } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { SearchIcon } from "@/components/Icons";

const priceCaps = [50, 75, 100, 150];

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const hour = params.get("hour") ?? "";
  const family = params.get("family") ?? "";
  const max = params.get("max");
  const maxPrice = max && !Number.isNaN(Number(max)) ? Number(max) : null;
  const sort = (sortOptions.some((s) => s.id === params.get("sort")) ? params.get("sort") : "featured") as SortKey;

  // Local input state so typing doesn't push a URL per keystroke.
  const [query, setQuery] = useState(q);
  useEffect(() => setQuery(q), [q]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const s = next.toString();
    router.replace(`${pathname}${s ? `?${s}` : ""}`, { scroll: false });
  };

  const results = useMemo(
    () => sortProducts(filterProducts(products, { q, category, hour, family, maxPrice }), sort),
    [q, category, hour, family, maxPrice, sort],
  );
  const activeCount = [q, category, hour, family, max].filter(Boolean).length;
  const cat = categories.find((c) => c.id === category);

  return (
    <>
      <header className="pagehead container">
        <h1 className="pagehead__title">{cat ? cat.label : "The collection"}</h1>
        <p className="pagehead__line">{cat ? cat.blurb : "Every scent, every vessel, sorted by the hour it belongs to."}</p>
      </header>

      <div className="container shop">
        <form className="shop__search" role="search" onSubmit={(e) => { e.preventDefault(); set("q", query.trim()); }}>
          <label htmlFor="shop-q" className="visually-hidden">Search the collection</label>
          <SearchIcon size={18} />
          <input id="shop-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, note or mood" />
          <button type="submit" className="btn btn--small btn--quiet">Search</button>
        </form>

        <div className="filters" aria-label="Filters" role="group">
          <ChipRow label="Type" value={category} onChange={(v) => set("category", v)} options={categories.map((c) => ({ id: c.id, label: c.label }))} />
          <ChipRow label="Hour" value={hour} onChange={(v) => set("hour", v)} options={hours.map((h) => ({ id: h.id, label: h.label }))} />
          <div className="filters__selects">
            <Select label="Scent family" value={family} onChange={(v) => set("family", v)} options={[{ id: "", label: "All families" }, ...families]} />
            <Select label="Price" value={max ?? ""} onChange={(v) => set("max", v)} options={[{ id: "", label: "Any price" }, ...priceCaps.map((p) => ({ id: String(p), label: `Up to ${formatMoney(p)}` }))]} />
            <Select label="Sort by" value={sort === "featured" ? "" : sort} onChange={(v) => set("sort", v)} options={sortOptions.map((s) => ({ id: s.id === "featured" ? "" : s.id, label: s.label }))} />
          </div>
        </div>

        <div className="shop__status">
          <p aria-live="polite">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
            {q && <> matching “{q}”</>}
          </p>
          {activeCount > 0 && (
            <button type="button" className="textlink textlink--quiet" onClick={() => router.replace(pathname, { scroll: false })}>
              Clear all filters
            </button>
          )}
        </div>

        {results.length ? (
          <div className="grid grid--3">
            {results.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 3} />)}
          </div>
        ) : (
          <div className="empty empty--page">
            <p className="empty__title">Nothing matches these filters</p>
            <p>Try fewer filters, or search for a single note such as cedar or citrus.</p>
            <button type="button" className="btn btn--primary" onClick={() => router.replace(pathname, { scroll: false })}>Clear all filters</button>
          </div>
        )}
      </div>
    </>
  );
}

function ChipRow({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[] }) {
  return (
    <fieldset className="chiprow">
      <legend>{label}</legend>
      <ul className="chips">
        <li><button type="button" className="chip" aria-pressed={!value} onClick={() => onChange("")}>All</button></li>
        {options.map((o) => (
          <li key={o.id}>
            <button type="button" className="chip" aria-pressed={value === o.id} onClick={() => onChange(value === o.id ? "" : o.id)}>{o.label}</button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[] }) {
  const id = `f-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="select">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </div>
  );
}
