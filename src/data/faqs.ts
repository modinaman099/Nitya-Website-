import { site } from "@/config/site";

/** FAQ content. Answers in [brackets] are placeholders that render as "to fill" markers. */
export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "candles",
    title: "Candles and care",
    items: [
      { q: "How long should the first burn be?", a: "Let the melted wax reach the edge of the vessel before you put it out, usually two to three hours. This sets a memory ring and stops the candle tunnelling." },
      { q: "How often should I trim the wick?", a: "Trim it to about 5 mm before every burn. A short wick gives a calmer flame, less soot and a cleaner scent." },
      { q: "How long will my candle burn?", a: "Burn times are listed under each size on the product page. Burning in sessions of up to four hours gives the most even result." },
      { q: "What is the wax made from?", a: "[Wax blend and sourcing]" },
      { q: "Can I reuse the vessel?", a: "Once about 1 cm of wax remains, stop burning. Pour boiling water into the vessel, let the wax float and set, lift it out, then wash the vessel. [Refill or return programme, if offered]" },
    ],
  },
  {
    id: "orders",
    title: "Orders and delivery",
    items: [
      { q: "How much is delivery?", a: `Standard delivery is a flat rate and free on orders over the threshold shown in your bag. Express delivery is available at checkout.` },
      { q: "How long does delivery take?", a: `Standard delivery takes ${site.shipping.standardTime}; express takes ${site.shipping.expressTime}.` },
      { q: "Do you ship internationally?", a: "[Countries you ship to]" },
      { q: "Can I change or cancel my order?", a: "[How and until when customers can change an order]" },
    ],
  },
  {
    id: "returns",
    title: "Returns",
    items: [
      { q: "What is your returns policy?", a: "[Return window and condition, e.g. unused items within 30 days]" },
      { q: "My candle arrived damaged. What now?", a: "We're sorry. Send a photo of the damage and your order number through the contact page and we will put it right." },
    ],
  },
  {
    id: "gifting",
    title: "Gifting",
    items: [
      { q: "Can you gift wrap my order?", a: "Yes. Choose gift wrapping at checkout and add a handwritten-style message card. Prices are left off the packing slip." },
      { q: "Do you offer corporate gifting?", a: "[Corporate gifting details, or remove this question]" },
    ],
  },
];
