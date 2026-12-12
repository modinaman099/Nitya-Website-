import { site } from "@/config/site";
import { formatMoney } from "@/lib/format";

/**
 * Policy pages. This is template text, not legal advice: have it reviewed for
 * your country before launch. [Brackets] render as "to fill" markers.
 */
export type Policy = { slug: string; title: string; sections: { heading: string; body: string }[] };

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping",
    sections: [
      { heading: "Rates", body: `Standard delivery is ${formatMoney(site.shipping.standard)}, free on orders over ${formatMoney(site.shipping.freeOver)}. Express delivery is ${formatMoney(site.shipping.express)}.` },
      { heading: "Timing", body: `Standard orders arrive in ${site.shipping.standardTime} and express orders in ${site.shipping.expressTime} after dispatch. [Dispatch cut-off time]` },
      { heading: "Where we ship", body: "[Countries and regions you deliver to]" },
      { heading: "Packaging", body: "[Packaging materials and recyclability]" },
    ],
  },
  {
    slug: "returns",
    title: "Returns",
    sections: [
      { heading: "Your window", body: "[Number of days customers have to return unused items]" },
      { heading: "Condition", body: "For safety reasons we can only accept candles that have not been lit. Diffusers must be unopened." },
      { heading: "How to return", body: "Write to us through the contact page with your order number and we will send return instructions." },
      { heading: "Refunds", body: "[How and when refunds are issued]" },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy",
    sections: [
      { heading: "What we collect", body: "When you order, subscribe or write to us we keep the details you give: name, email, delivery address and order history." },
      { heading: "Why", body: "To deliver orders, answer questions and, if you opted in, send our newsletter. We do not sell your data." },
      { heading: "On this device", body: "Your bag and wishlist are saved in your browser's local storage so they are there when you return. Clearing site data removes them." },
      { heading: "Contact", body: "[Data controller name and privacy contact]" },
    ],
  },
  {
    slug: "terms",
    title: "Terms of sale",
    sections: [
      { heading: "Who we are", body: "[Registered company name, number and address]" },
      { heading: "Prices", body: `Prices are shown in ${site.currency} and include [taxes]. We may change prices, but the price at the time you order is the one you pay.` },
      { heading: "Candle safety", body: "Never leave a burning candle unattended, keep it away from children, pets and anything that can catch fire, and burn it on a heat-resistant surface." },
      { heading: "Governing law", body: "[Jurisdiction]" },
    ],
  },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
