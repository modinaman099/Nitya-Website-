import { categories, families, hours, fromPrice, type Product } from "@/data/products";
import { ratingSummary, reviewsFor } from "@/data/reviews";

/** Every word of the query must appear somewhere in the product's searchable text. */
export function searchProducts(list: Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter((p) => {
    const hay = [
      p.name, p.tagline, p.description,
      p.notes ? `${p.notes.top} ${p.notes.heart} ${p.notes.base}` : "",
      categories.find((c) => c.id === p.category)?.label,
      hours.find((h) => h.id === p.hour)?.label,
      families.find((f) => f.id === p.family)?.label,
    ].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "name";
export const sortOptions: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "rating", label: "Best reviewed" },
  { id: "name", label: "Name" },
];

export function sortProducts(list: Product[], key: SortKey): Product[] {
  const out = [...list];
  const rating = (p: Product) => ratingSummary(reviewsFor(p.slug)).average;
  switch (key) {
    case "price-asc": return out.sort((a, b) => fromPrice(a) - fromPrice(b));
    case "price-desc": return out.sort((a, b) => fromPrice(b) - fromPrice(a));
    case "rating": return out.sort((a, b) => rating(b) - rating(a));
    case "name": return out.sort((a, b) => a.name.localeCompare(b.name));
    default: return out.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller)); // stable: keeps catalogue order within groups
  }
}

export type Filters = { q: string; category: string; hour: string; family: string; maxPrice: number | null };

export function filterProducts(list: Product[], f: Filters): Product[] {
  return searchProducts(list, f.q).filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.hour || p.hour === f.hour) &&
      (!f.family || p.family === f.family) &&
      (f.maxPrice == null || fromPrice(p) <= f.maxPrice),
  );
}
