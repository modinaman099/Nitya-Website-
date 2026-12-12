/**
 * SAMPLE reviews so the layout can be judged. They are not real customers.
 * Replace with genuine reviews (or connect a reviews service) before launch,
 * then set `sampleReviews: false` in src/config/site.ts.
 */
export type Review = {
  product: string; // product slug
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string; // ISO date
  title: string;
  body: string;
};

export const reviews: Review[] = [
  { product: "ember-and-oud", author: "Sample reviewer A.", rating: 5, date: "2026-10-02", title: "The scent of our winter evenings", body: "Smoky without being harsh. It fills the living room within the hour and lingers the next morning." },
  { product: "ember-and-oud", author: "Sample reviewer B.", rating: 5, date: "2026-09-14", title: "Bought a second one", body: "The Grand size burns evenly across all three wicks. Beautiful vessel, too." },
  { product: "ember-and-oud", author: "Sample reviewer C.", rating: 4, date: "2026-08-21", title: "Strong, in a good way", body: "A little intense for a small room, perfect for the lounge." },
  { product: "amber-hour", author: "Sample reviewer D.", rating: 5, date: "2026-10-11", title: "Warm, not sweet", body: "I avoid vanilla candles but this one is dry and golden. Exactly as described." },
  { product: "amber-hour", author: "Sample reviewer E.", rating: 5, date: "2026-07-30", title: "Gift that landed", body: "Gave it to my sister and she has already asked where to reorder." },
  { product: "linen-morning", author: "Sample reviewer F.", rating: 5, date: "2026-09-03", title: "Like freshly washed sheets", body: "Clean and soft. I light it while I make coffee." },
  { product: "linen-morning", author: "Sample reviewer G.", rating: 4, date: "2026-06-18", title: "Subtle", body: "Lovely in the bathroom; a bit quiet for a large room." },
  { product: "smoked-cedar", author: "Sample reviewer H.", rating: 5, date: "2026-10-20", title: "My study smells like a library", body: "Cedar and smoke in perfect balance. The throw is excellent." },
  { product: "smoked-cedar", author: "Sample reviewer I.", rating: 4, date: "2026-08-05", title: "Lovely, burned slightly unevenly", body: "Tunnelled a little on the first burn because I blew it out too early. My fault, not the candle's." },
  { product: "fig-leaf", author: "Sample reviewer J.", rating: 5, date: "2026-09-27", title: "Green and fresh", body: "Smells like an actual fig tree, not a fruity fig. Rare." },
  { product: "bergamot-salon", author: "Sample reviewer K.", rating: 4, date: "2026-10-08", title: "Bright with depth", body: "The tea and leather keep it from being just another citrus." },
  { product: "terre-ceramic", author: "Sample reviewer L.", rating: 5, date: "2026-10-15", title: "Keeping the cup", body: "The glaze is gorgeous and the scent carries further than I expected." },
  { product: "amber-diffuser", author: "Sample reviewer M.", rating: 5, date: "2026-09-09", title: "Hallway transformed", body: "Every time I come home it smells warm. Flipping the reeds weekly keeps it going." },
  { product: "discovery-trio", author: "Sample reviewer N.", rating: 5, date: "2026-10-01", title: "Best way to start", body: "Tried all three before committing to a large candle. Night was my favourite." },
  { product: "discovery-trio", author: "Sample reviewer O.", rating: 4, date: "2026-08-12", title: "Beautifully boxed", body: "Lovely presentation for a gift. I wish the candles were a little bigger." },
  { product: "brass-snuffer", author: "Sample reviewer P.", rating: 5, date: "2026-07-22", title: "No more smoke", body: "Weighty and elegant. I didn't realise how much smoke I was making before." },
];

export const reviewsFor = (slug: string) => reviews.filter((r) => r.product === slug);

export function ratingSummary(list: Review[]) {
  const count = list.length;
  const average = count ? list.reduce((s, r) => s + r.rating, 0) / count : 0;
  const breakdown = [5, 4, 3, 2, 1].map((stars) => ({ stars, count: list.filter((r) => r.rating === stars).length }));
  return { count, average, breakdown };
}
