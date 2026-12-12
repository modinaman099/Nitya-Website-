/**
 * Brand settings — the one file to edit when real brand details arrive.
 * Anything in [square brackets] is a placeholder that renders as a visible
 * "to fill" marker on the site, so nothing unconfirmed passes as a real claim.
 */
export const site = {
  name: "NITYA",
  description: "Candles composed for the hour you light them.",
  url: "https://example.com", // your live domain, used for metadata

  // Money. Change currency + locale together (e.g. "INR" + "en-IN", "GBP" + "en-GB").
  currency: "USD",
  locale: "en-US",

  // Delivery and gifting (placeholder values — set your real rates).
  shipping: {
    freeOver: 150,
    standard: 12,
    express: 24,
    standardTime: "3 to 5 working days",
    expressTime: "1 to 2 working days",
  },
  giftWrapPrice: 8,

  /**
   * Form endpoints. Create free forms at https://formspree.io and paste the
   * form URLs here (e.g. "https://formspree.io/f/abcdwxyz"). While empty, forms
   * validate input but say plainly that nothing was sent.
   */
  forms: {
    contact: "",
    newsletter: "",
    review: "",
  },

  contact: {
    email: "[hello@yourbrand.com]",
    phone: "[+00 0000 000000]",
    address: "[Studio address]",
    hours: "[Monday to Friday, 9 am to 5 pm]",
  },

  // Leave a URL empty to hide that icon.
  social: {
    instagram: "",
    pinterest: "",
    tiktok: "",
  },

  // Shows a note on review blocks while the reviews in src/data/reviews.ts are samples.
  sampleReviews: true,
} as const;
