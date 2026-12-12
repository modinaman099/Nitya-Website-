# NITYA — candle shop website

A static Next.js site for a luxury candle brand. The idea that runs through it: every scent belongs to an hour of the day, and each page moves from morning ivory to night espresso as you scroll.

The brand name, NITYA, is set in `src/config/site.ts`. Everything brand-specific lives in a handful of data files, listed below.

## Run it

```bash
npm install
npm run dev      # http://localhost:5001 while editing
npm run build    # writes the finished static site to /out
npm test         # cart maths tests
```

`/out` is plain HTML, CSS and JS. You can upload it to any static host: Netlify, Vercel, Cloudflare Pages, S3 or similar.

## Where to change things

| What | File |
| --- | --- |
| Brand name, currency, delivery rates, gift wrap price, contact details, social links, form endpoints | `src/config/site.ts` |
| Products, prices, sizes, scent notes, ingredients, categories, hours | `src/data/products.ts` |
| Reviews (currently **samples**) | `src/data/reviews.ts`, then set `sampleReviews: false` in `site.ts` |
| FAQ | `src/data/faqs.ts` |
| Shipping, returns, privacy and terms text | `src/data/policies.ts` (template text, have it reviewed) |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| All other styling | `src/styles/site.css` |
| Photos | `public/images/products` and `public/images/editorial` |

### Placeholders

Any text written in `[square brackets]` in the data files appears on the site as a dashed "to fill" marker. Nothing unconfirmed passes as a real claim. Search the project for `[` to find them all. They include:
- wax, wick, fragrance and vessel details
- burn times
- the founder story
- curing time
- return window
- countries you ship to
- company details

### Replacing photos

Keep the same file names, or update the paths in `products.ts` and the page files. Then regenerate the size map so every image keeps its correct proportions:

```bash
cd public && for f in images/*/*.jpg; do sips -g pixelWidth -g pixelHeight "$f"; done
```

Copy the sizes into `src/data/images.ts`. The current photos are Unsplash stand-ins, credited at `/credits` and in `public/images/CREDITS.md`.

### Forms (contact, newsletter, reviews)

1. Create free forms at [formspree.io](https://formspree.io).
2. Paste each form URL into `site.forms` in `src/config/site.ts`.

Until you do, the forms still validate input, but they say plainly that nothing was sent. They never show a fake success.

### Checkout and payments

The bag, wishlist, delivery options, gift wrap and checkout all work in the browser, and the bag and wishlist are saved on the visitor's device. Checkout is labelled as a **demo**: it validates the form and shows a confirmation, but it takes no payment.

To sell for real, connect Stripe Checkout or Shopify (Storefront API or Buy Button) in `src/app/checkout/page.tsx`.

## Structure

```
src/
  app/            one folder per page (shop, product/[slug], cart, checkout, wishlist,
                  about, craftsmanship, reviews, faq, contact, scent-finder, gifting,
                  care, policies/[slug], credits)
  components/     header, footer, bag drawer, product card, newsletter, shared pieces
  config/site.ts  brand settings
  data/           catalogue, reviews, FAQ, policies, image sizes, credits
  lib/            cart maths (tested), store (bag + wishlist), search/sort, forms
  styles/         tokens.css (design tokens), base.css, site.css
tests/            cart.test.ts
```
