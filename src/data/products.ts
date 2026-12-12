/**
 * The catalogue. Add, remove or edit products here; every page reads from this list.
 * Names, notes, copy and prices are placeholders. Values in [brackets] render as
 * visible "to fill" markers (wax, wick, burn times) until you supply the real facts.
 */

export type Category = "candles" | "travel" | "diffusers" | "gift-sets" | "accessories";
export type Hour = "morning" | "afternoon" | "dusk" | "night";
export type Family = "woody" | "floral" | "citrus" | "amber" | "green";
export type Room = "living" | "bedroom" | "bathroom" | "study";

export type Variant = {
  id: string;
  label: string; // shown on the selector, e.g. "Classic"
  detail: string; // e.g. "220 g, single wick"
  price: number;
  burnTime?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  hour?: Hour;
  family?: Family;
  rooms: Room[];
  tagline: string;
  description: string;
  notes?: { top: string; heart: string; base: string };
  ingredients: { label: string; value: string }[];
  images: string[];
  variants: Variant[];
  option?: string; // what the variants differ by; defaults to "Size"
  alts?: string[]; // alt text per image, when the stand-in photo does not show the product itself
  bestseller?: boolean;
  isNew?: boolean;
};

export const categories: { id: Category; label: string; blurb: string }[] = [
  { id: "candles", label: "Candles", blurb: "Our signature vessels, poured for each hour of the day." },
  { id: "travel", label: "Travel candles", blurb: "The same scents in a tin small enough for a suitcase." },
  { id: "diffusers", label: "Reed diffusers", blurb: "Scent without a flame, for rooms you pass through." },
  { id: "gift-sets", label: "Gift sets", blurb: "Boxed together and ready to give." },
  { id: "accessories", label: "Accessories", blurb: "Tools for a cleaner, longer burn." },
];

export const hours: { id: Hour; label: string; time: string; mood: string }[] = [
  { id: "morning", label: "Morning", time: "7 am", mood: "Clean linen, citrus peel, open windows." },
  { id: "afternoon", label: "Afternoon", time: "2 pm", mood: "Green leaves, warm clay, a slow lunch." },
  { id: "dusk", label: "Dusk", time: "6 pm", mood: "Amber light, cedar shelves, the kettle on." },
  { id: "night", label: "Night", time: "10 pm", mood: "Smoke, oud and the last of the fire." },
];

export const families: { id: Family; label: string }[] = [
  { id: "woody", label: "Woody" },
  { id: "floral", label: "Floral" },
  { id: "citrus", label: "Citrus" },
  { id: "amber", label: "Amber and spice" },
  { id: "green", label: "Green" },
];

export const rooms: { id: Room; label: string }[] = [
  { id: "living", label: "Living room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "bathroom", label: "Bathroom" },
  { id: "study", label: "Study" },
];

// Shared placeholder facts. Replace once confirmed.
const candleIngredients = [
  { label: "Wax", value: "[Wax blend]" },
  { label: "Wick", value: "[Wick material]" },
  { label: "Fragrance", value: "[Fragrance oil and safety standard]" },
  { label: "Vessel", value: "[Vessel material, reuse or recycling]" },
];
const diffuserIngredients = [
  { label: "Base", value: "[Diffuser base]" },
  { label: "Reeds", value: "[Reed material]" },
  { label: "Fragrance", value: "[Fragrance oil and safety standard]" },
  { label: "Bottle", value: "[Bottle material, refill options]" },
];

const candleSizes = (classic: number, grand: number): Variant[] => [
  { id: "classic", label: "Classic", detail: "220 g, single wick", price: classic, burnTime: "[Burn time]" },
  { id: "grand", label: "Grand", detail: "600 g, three wicks", price: grand, burnTime: "[Burn time]" },
];
const diffuserSizes = (small: number, large: number): Variant[] => [
  { id: "100ml", label: "100 ml", detail: "8 reeds", price: small, burnTime: "[Diffusing time]" },
  { id: "200ml", label: "200 ml", detail: "10 reeds", price: large, burnTime: "[Diffusing time]" },
];

export const products: Product[] = [
  {
    slug: "ember-and-oud",
    name: "Ember & Oud",
    category: "candles",
    hour: "night",
    family: "woody",
    rooms: ["living", "study"],
    tagline: "The fire, an hour after the guests have gone.",
    description:
      "A dark, resinous candle for the end of the evening. Smoked oud and charred cedar sit over a warm base of labdanum, softened with a thread of black pepper.",
    notes: { top: "Black pepper, saffron", heart: "Oud, charred cedar", base: "Labdanum, smoked birch" },
    ingredients: candleIngredients,
    images: ["/images/products/ember-oud-1.jpg", "/images/products/ember-oud-2.jpg"],
    variants: candleSizes(72, 148),
    bestseller: true,
  },
  {
    slug: "amber-hour",
    name: "Amber Hour",
    category: "candles",
    hour: "dusk",
    family: "amber",
    rooms: ["living", "bedroom"],
    tagline: "The light that comes in sideways at six.",
    description:
      "Golden and round, like late sun across a wooden floor. Benzoin and tonka bean warm a heart of orange blossom, with a dry vanilla that never turns sweet.",
    notes: { top: "Bitter orange", heart: "Orange blossom, benzoin", base: "Tonka, dry vanilla" },
    ingredients: candleIngredients,
    images: ["/images/products/amber-hour-1.jpg", "/images/products/amber-hour-2.jpg"],
    variants: candleSizes(68, 142),
    bestseller: true,
  },
  {
    slug: "linen-morning",
    name: "Linen Morning",
    category: "candles",
    hour: "morning",
    family: "citrus",
    rooms: ["bedroom", "bathroom"],
    tagline: "Sheets drying by an open window.",
    description:
      "Clean, bright and quiet. Bergamot and neroli open onto white musk and a touch of iris, like cotton warmed by the first sun of the day.",
    notes: { top: "Bergamot, neroli", heart: "Iris, cotton flower", base: "White musk" },
    ingredients: candleIngredients,
    images: ["/images/products/linen-morning-1.jpg", "/images/products/linen-morning-2.jpg"],
    variants: candleSizes(64, 136),
    bestseller: true,
  },
  {
    slug: "fig-leaf",
    name: "Fig Leaf",
    category: "candles",
    hour: "afternoon",
    family: "green",
    rooms: ["living", "study"],
    tagline: "Shade under a fig tree in late summer.",
    description:
      "Green, milky and slightly bitter. Crushed fig leaves and blackcurrant bud over a soft base of coconut wood, with the warmth of sun on bark.",
    notes: { top: "Blackcurrant bud", heart: "Fig leaf, green sap", base: "Coconut wood, cedar" },
    ingredients: candleIngredients,
    images: ["/images/products/fig-leaf-1.jpg", "/images/products/fig-leaf-2.jpg"],
    variants: candleSizes(66, 138),
  },
  {
    slug: "bergamot-salon",
    name: "Bergamot Salon",
    category: "candles",
    hour: "morning",
    family: "citrus",
    rooms: ["living", "study"],
    tagline: "Coffee, newspapers and polished brass.",
    description:
      "A sparkling citrus with something serious underneath. Bergamot and grapefruit lift over black tea and a polished leather accord.",
    notes: { top: "Bergamot, pink grapefruit", heart: "Black tea, petitgrain", base: "Leather, vetiver" },
    ingredients: candleIngredients,
    images: ["/images/products/bergamot-salon-1.jpg", "/images/products/bergamot-salon-2.jpg"],
    variants: candleSizes(66, 138),
    isNew: true,
  },
  {
    slug: "smoked-cedar",
    name: "Smoked Cedar",
    category: "candles",
    hour: "dusk",
    family: "woody",
    rooms: ["living", "study"],
    tagline: "A library with the fire just lit.",
    description:
      "Dry cedar shelves, old paper and a curl of woodsmoke. Grounded with vetiver and a little sandalwood for a long, even throw.",
    notes: { top: "Cardamom", heart: "Atlas cedar, paper accord", base: "Vetiver, sandalwood, smoke" },
    ingredients: candleIngredients,
    images: ["/images/products/smoked-cedar-1.jpg", "/images/products/smoked-cedar-2.jpg"],
    variants: candleSizes(70, 146),
    bestseller: true,
  },
  {
    slug: "terre-ceramic",
    name: "Terre",
    category: "candles",
    hour: "afternoon",
    family: "green",
    rooms: ["living", "bathroom"],
    tagline: "Rain on warm terracotta.",
    description:
      "An earthy scent poured into a hand-glazed ceramic cup that stays on the shelf long after the wax is gone. Wet stone, clay and a soft green tea.",
    notes: { top: "Green tea", heart: "Petrichor, clay", base: "Patchouli, moss" },
    ingredients: [...candleIngredients.slice(0, 3), { label: "Vessel", value: "[Ceramic maker and glaze details]" }],
    option: "Glaze",
    images: ["/images/products/terre-ceramic-1.jpg", "/images/products/terre-ceramic-2.jpg"],
    variants: [
      { id: "chalk", label: "Chalk glaze", detail: "300 g", price: 84, burnTime: "[Burn time]" },
      { id: "ink", label: "Ink glaze", detail: "300 g", price: 84, burnTime: "[Burn time]" },
      { id: "clay", label: "Clay glaze", detail: "300 g", price: 84, burnTime: "[Burn time]" },
    ],
    isNew: true,
  },
  {
    slug: "nuit-blanche-pillar",
    name: "Nuit Blanche Pillar",
    category: "candles",
    hour: "night",
    family: "floral",
    rooms: ["bedroom", "living"],
    tagline: "White flowers in a dark room.",
    description:
      "An ivory pillar with a quiet floral heart. Tuberose and jasmine sambac drift over sandalwood when the room is almost dark.",
    notes: { top: "Pink pepper", heart: "Tuberose, jasmine sambac", base: "Sandalwood, ambrette" },
    ingredients: [...candleIngredients.slice(0, 3)],
    option: "Height",
    images: ["/images/products/nuit-pillar-1.jpg", "/images/products/nuit-pillar-2.jpg"],
    variants: [
      { id: "short", label: "Short", detail: "7.5 × 10 cm", price: 48, burnTime: "[Burn time]" },
      { id: "tall", label: "Tall", detail: "7.5 × 20 cm", price: 62, burnTime: "[Burn time]" },
    ],
  },
  {
    slug: "ember-travel",
    name: "Ember & Oud Travel",
    category: "travel",
    hour: "night",
    family: "woody",
    rooms: ["bedroom", "living"],
    tagline: "The night scent, folded into a tin.",
    description:
      "Our evening candle in a lidded travel tin. Light it in a hotel room and the night feels like yours again.",
    notes: { top: "Black pepper", heart: "Oud, cedar", base: "Labdanum" },
    ingredients: candleIngredients,
    images: ["/images/products/travel-ember-1.jpg", "/images/products/travel-ember-2.jpg"],
    variants: [{ id: "tin", label: "Travel tin", detail: "70 g, single wick", price: 32, burnTime: "[Burn time]" }],
  },
  {
    slug: "linen-travel",
    name: "Linen Morning Travel",
    category: "travel",
    hour: "morning",
    family: "citrus",
    rooms: ["bathroom", "bedroom"],
    tagline: "Clean sheets wherever you wake.",
    description: "The morning scent in a tin with a lid, sized for a weekend bag or a desk drawer.",
    notes: { top: "Bergamot", heart: "Iris", base: "White musk" },
    ingredients: candleIngredients,
    images: ["/images/products/travel-linen-1.jpg", "/images/products/travel-linen-2.jpg"],
    variants: [{ id: "tin", label: "Travel tin", detail: "70 g, single wick", price: 32, burnTime: "[Burn time]" }],
  },
  {
    slug: "amber-diffuser",
    name: "Amber Hour Diffuser",
    category: "diffusers",
    hour: "dusk",
    family: "amber",
    rooms: ["living", "bedroom"],
    tagline: "Late sun, all day long.",
    description:
      "Amber Hour without a flame. Reeds draw the scent up slowly so a hallway or a shelf smells of six o'clock from morning on.",
    notes: { top: "Bitter orange", heart: "Benzoin", base: "Tonka, vanilla" },
    ingredients: diffuserIngredients,
    images: ["/images/products/diffuser-noir-1.jpg", "/images/products/diffuser-noir-2.jpg"],
    variants: diffuserSizes(58, 92),
    bestseller: true,
  },
  {
    slug: "olive-grove-diffuser",
    name: "Olive Grove Diffuser",
    category: "diffusers",
    hour: "afternoon",
    family: "green",
    rooms: ["bathroom", "study"],
    tagline: "Shade under the olive trees.",
    description: "A green afternoon scent in amber glass, for bathrooms, studies and anywhere a candle can't burn.",
    notes: { top: "Bergamot", heart: "Olive leaf, fig leaf", base: "Cedar, moss" },
    ingredients: diffuserIngredients,
    images: ["/images/products/diffuser-vetiver-1.jpg", "/images/products/diffuser-vetiver-2.jpg"],
    variants: diffuserSizes(56, 90),
  },
  {
    slug: "ember-diffuser",
    name: "Ember & Oud Diffuser",
    category: "diffusers",
    hour: "night",
    family: "woody",
    rooms: ["living", "study"],
    tagline: "Smoke and resin, without the smoke.",
    description: "Our darkest scent in hand-blown glass with natural reeds. Deep enough for a large living room.",
    notes: { top: "Saffron", heart: "Oud", base: "Labdanum, birch" },
    ingredients: diffuserIngredients,
    images: ["/images/products/diffuser-amber-1.jpg", "/images/products/diffuser-amber-2.jpg"],
    variants: diffuserSizes(62, 98),
  },
  {
    slug: "discovery-trio",
    name: "The Discovery Trio",
    category: "gift-sets",
    family: "woody",
    rooms: ["living", "bedroom", "study"],
    tagline: "Morning, dusk and night in one box.",
    description:
      "Three smaller candles to learn the day by: Linen Morning, Amber Hour and Ember & Oud. Boxed with a note card for your message.",
    ingredients: candleIngredients,
    images: ["/images/products/discovery-set-1.jpg", "/images/products/discovery-set-2.jpg"],
    alts: ["Three wood-wick candles in glazed ceramic cups (stand-in photo)", "A lit candle beside autumn leaves (stand-in photo)"],
    variants: [{ id: "trio", label: "Trio", detail: "3 × 100 g", price: 120, burnTime: "[Burn time each]" }],
    bestseller: true,
  },
  {
    slug: "evening-ritual-set",
    name: "The Evening Ritual",
    category: "gift-sets",
    hour: "night",
    family: "woody",
    rooms: ["living", "bedroom"],
    tagline: "Everything for the last hour of the day.",
    description:
      "A Classic Ember & Oud candle, a brass snuffer and a matching travel tin, presented in our keepsake box.",
    ingredients: candleIngredients,
    images: ["/images/products/evening-set-1.jpg", "/images/products/evening-set-2.jpg"],
    variants: [{ id: "set", label: "Set", detail: "Candle, snuffer and travel tin", price: 165 }],
    alts: ["Lit pillar candles among dried leaves (stand-in photo; the set is not shown)", "Tea lights glowing in the dark (stand-in photo)"],
  },
  {
    slug: "brass-snuffer",
    name: "Brass Snuffer",
    category: "accessories",
    rooms: ["living", "bedroom", "bathroom", "study"],
    tagline: "Put the flame out without the smoke.",
    description:
      "Snuffing rather than blowing keeps wax from splashing and stops the trail of smoke that dulls a scent. Weighted, with a long handle.",
    ingredients: [{ label: "Material", value: "[Maker and finish details]" }],
    alts: ["Smoke rising from freshly snuffed pillar candles (stand-in photo; the snuffer is not shown)", "A single candle flame in a dark room (stand-in photo)"],
    option: "Finish",
    images: ["/images/products/snuffer-1.jpg", "/images/products/snuffer-2.jpg"],
    variants: [
      { id: "brass", label: "Polished brass", detail: "22 cm", price: 45 },
      { id: "black", label: "Blackened brass", detail: "22 cm", price: 45 },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));
