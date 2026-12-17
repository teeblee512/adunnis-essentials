import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-01",
    slug: "adunni-burgundy-silk-kaftan",
    name: "Adunni Burgundy Silk Boubou Kaftan",
    category: "Women's Fashion",
    price: 48500,
    compareAtPrice: 58000,
    shortDescription:
      "Fluid luxury silk-blend boubou with delicate champagne-gold neckline embroidery.",
    description:
      "Crafted for effortless grace from brunch to evening celebrations, the Adunni Burgundy Silk Boubou Kaftan drapes softly over every silhouette. Finished with fine champagne-gold trim along the neckline and wide sleeves for breathable Nigerian luxury.",
    images: ["/images/cat-fashion.png", "/images/hero-banner.png"],
    sizes: ["S", "M", "L", "XL", "Free Size"],
    colors: [
      { name: "Burgundy", hex: "#6E1D2A" },
      { name: "Champagne", hex: "#C6A064" },
      { name: "Blush Rose", hex: "#DDAEAD" },
    ],
    stockStatus: "In Stock",
    stockCount: 14,
    isFeatured: true,
    isBestSeller: true,
    isFlashDeal: true,
    rating: 4.9,
    soldCount: 184,
    details: [
      "Breathable premium satin-silk blend",
      "Hand-finished champagne-gold trim",
      "Relaxed, flattering floor-length drape",
      "Gentle hand wash or dry clean recommended",
    ],
    sku: "AE-WF-001",
  },
  {
    id: "prod-02",
    slug: "champagne-drape-two-piece-set",
    name: "Champagne Drape Luxe Two-Piece Set",
    category: "Women's Fashion",
    price: 38000,
    compareAtPrice: 44000,
    shortDescription:
      "Tailored relaxed tunic and wide-leg trousers in warm champagne crepe.",
    description:
      "Elevate your everyday wardrobe with this refined two-piece lounge and outing set. Designed with a fluid drape, concealed side pockets, and an elasticated back waistband for all-day comfort.",
    images: ["/images/hero-banner.png", "/images/cat-fashion.png"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Warm Cream", hex: "#F5E6D8" },
      { name: "Dusty Rose", hex: "#DDAEAD" },
    ],
    stockStatus: "In Stock",
    stockCount: 9,
    isNewArrival: true,
    rating: 4.8,
    soldCount: 96,
    details: [
      "Soft non-crease luxury crepe fabric",
      "Relaxed fit with tailored collar",
      "Deep functional trouser pockets",
    ],
    sku: "AE-WF-002",
  },
  {
    id: "prod-03",
    slug: "little-royalty-linen-set",
    name: "Little Royalty Cotton-Linen Two-Piece Set",
    category: "Kids' Essentials",
    price: 18500,
    compareAtPrice: 22500,
    shortDescription:
      "Ultra-soft breathable cotton-linen outfit designed for playful comfort.",
    description:
      "Made from gentle, skin-friendly organic cotton-linen blend, this charming two-piece set keeps little ones cool and stylish for family outings, birthdays, and weekend playdates.",
    images: ["/images/cat-kids.png"],
    sizes: ["2-3 Yrs", "4-5 Yrs", "6-7 Yrs", "8-9 Yrs"],
    colors: [
      { name: "Soft Blush", hex: "#F4D6D5" },
      { name: "Oatmeal Cream", hex: "#EAE0D5" },
    ],
    stockStatus: "In Stock",
    stockCount: 18,
    isFeatured: true,
    isNewArrival: true,
    isFlashDeal: true,
    rating: 4.9,
    soldCount: 127,
    details: [
      "100% breathable cotton-linen blend",
      "Gentle elasticated waistband",
      "Pre-washed for extra softness",
    ],
    sku: "AE-KE-001",
  },
  {
    id: "prod-04",
    slug: "junior-weekend-comfort-bundle",
    name: "Junior Weekend Comfort Outfit & Sandal Set",
    category: "Kids' Essentials",
    price: 24000,
    compareAtPrice: 28000,
    shortDescription:
      "Coordinated breathable linen set paired with soft woven kids' sandals.",
    description:
      "A complete ready-to-wear outfit bundle curated for busy parents. Combines our signature soft linen set with cushioned woven sandals that support active little feet.",
    images: ["/images/cat-kids.png"],
    sizes: ["2-3 Yrs", "4-5 Yrs", "6-7 Yrs"],
    colors: [{ name: "Warm Beige", hex: "#DECBB7" }],
    stockStatus: "Low Stock",
    stockCount: 4,
    isBestSeller: true,
    rating: 4.9,
    soldCount: 83,
    details: [
      "Includes 2-piece linen outfit + woven sandals",
      "Soft non-slip sole for indoor & outdoor wear",
      "Gift-ready presentation",
    ],
    sku: "AE-KE-002",
  },
  {
    id: "prod-05",
    slug: "travertine-ribbed-ceramic-vase-trio",
    name: "Ribbed Matte Ceramic Vase & Gold Taper Set",
    category: "Home Décor",
    price: 32500,
    compareAtPrice: 39000,
    shortDescription:
      "Sculptural matte cream ceramic vases paired with a brushed champagne-gold candle holder.",
    description:
      "Transform your console table, dining centerpiece, or bedside nook with this timeless minimalist décor set. Each ceramic piece is finished in a tactile matte glaze that complements warm neutral interiors.",
    images: ["/images/cat-decor.png"],
    stockStatus: "In Stock",
    stockCount: 11,
    isFeatured: true,
    isBestSeller: true,
    isFlashDeal: true,
    rating: 5.0,
    soldCount: 152,
    details: [
      "Set includes 2 ribbed ceramic vases + 1 gold candle holder",
      "Waterproof interior for fresh or dried florals",
      "Carefully foam-packed for safe nationwide dispatch",
    ],
    sku: "AE-HD-001",
  },
  {
    id: "prod-06",
    slug: "waffle-weave-luxury-towel-linen-set",
    name: "Organic Waffle-Weave Bath & Linen Set",
    category: "Home Essentials",
    price: 29000,
    compareAtPrice: 34500,
    shortDescription:
      "Plush, fast-drying organic cotton waffle towels in warm cream and dusty rose.",
    description:
      "Bring spa-level serenity to your bathroom with our heavyweight organic waffle-weave towel set. Designed to absorb effortlessly while drying quickly in humid climates, tied with a signature champagne ribbon.",
    images: ["/images/cat-home.png"],
    colors: [
      { name: "Warm Cream", hex: "#FFF8F2" },
      { name: "Dusty Rose", hex: "#DDAEAD" },
    ],
    stockStatus: "In Stock",
    stockCount: 16,
    isFeatured: true,
    isNewArrival: true,
    rating: 4.8,
    soldCount: 114,
    details: [
      "Set of 2 bath sheets + 2 hand towels",
      "550 GSM combed organic cotton",
      "Retains softness wash after wash",
    ],
    sku: "AE-HE-001",
  },
  {
    id: "prod-07",
    slug: "blush-ritual-tumbler-planner-bundle",
    name: "Daily Ritual Tumbler, Planner & Soy Candle Set",
    category: "Lifestyle Products",
    price: 26500,
    compareAtPrice: 32000,
    shortDescription:
      "Insulated matte blush tumbler, gold-foil daily planner, and vanilla-amber soy candle.",
    description:
      "Curated for the modern woman who balances ambition with intentional self-care. Keep drinks chilled for 18 hours, organize your week in style, and unwind with our hand-poured warm vanilla & amber candle.",
    images: ["/images/cat-lifestyle.png"],
    colors: [
      { name: "Blush Pink", hex: "#F4D6D5" },
      { name: "Champagne Gold", hex: "#C6A064" },
    ],
    stockStatus: "In Stock",
    stockCount: 12,
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: true,
    rating: 4.9,
    soldCount: 209,
    details: [
      "900ml double-wall stainless steel insulated tumbler",
      "Undated 180-page linen-bound daily planner",
      "220g hand-poured scented soy wax candle",
    ],
    sku: "AE-LP-001",
  },
  {
    id: "prod-08",
    slug: "adunni-structured-mini-handbag-gift-set",
    name: "Structured Blush Mini Bag & Pearl Accessory Set",
    category: "Accessories and Gifts",
    price: 42000,
    compareAtPrice: 49500,
    shortDescription:
      "Structured vegan-leather mini handbag with champagne-gold clasp, silk scarf, and pearl drops.",
    description:
      "An unforgettable gift for yourself or someone special. This curated ensemble features our structured blush mini bag with detachable crossbody strap, paired with lustrous freshwater-inspired pearl drop earrings and a printed silk neck scarf.",
    images: ["/images/cat-accessories.png", "/images/promo-gift.png"],
    colors: [
      { name: "Blush Pink", hex: "#F4D6D5" },
      { name: "Espresso Brown", hex: "#352521" },
    ],
    stockStatus: "In Stock",
    stockCount: 7,
    isFeatured: true,
    isBestSeller: true,
    rating: 5.0,
    soldCount: 165,
    details: [
      "Structured pebble-grain vegan leather with gold hardware",
      "Includes detachable adjustable crossbody strap",
      "Comes with matching silk scarf & pearl drop earrings",
    ],
    sku: "AE-AG-001",
  },
  {
    id: "prod-09",
    slug: "signature-luxury-hamper-gift-box",
    name: "Adunni's Signature Luxury Gift Box",
    category: "Accessories and Gifts",
    price: 55000,
    compareAtPrice: 65000,
    shortDescription:
      "Bespoke keepsake gift box filled with silk scarf, artisanal candle, and gold-toned accents.",
    description:
      "Thoughtfully assembled for birthdays, bridal showers, Mother's Day, and corporate gifting. Presented in our signature blush-and-gold keepsake box with a personalized message card included upon request.",
    images: ["/images/promo-gift.png", "/images/cat-accessories.png"],
    stockStatus: "Low Stock",
    stockCount: 3,
    isNewArrival: true,
    rating: 5.0,
    soldCount: 78,
    details: [
      "Signature rigid magnetic keepsake box",
      "Includes silk scarf, scented candle & gold jewelry tray",
      "Complimentary handwritten note card via WhatsApp request",
    ],
    sku: "AE-AG-002",
  },
  {
    id: "prod-10",
    slug: "rose-gold-silk-evening-wrap-dress",
    name: "Rose Gold Satin Wrap Evening Dress",
    category: "Women's Fashion",
    price: 44000,
    compareAtPrice: 52000,
    shortDescription:
      "Luminous satin wrap dress with cinched waist tie and graceful midi silhouette.",
    description:
      "Designed to turn heads at dinners, weddings, and celebrations. Features an adjustable waist wrap tie and fluid satin finish that flatters effortlessly.",
    images: ["/images/hero-banner.png", "/images/cat-fashion.png"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Dusty Rose", hex: "#DDAEAD" },
      { name: "Champagne", hex: "#C6A064" },
    ],
    stockStatus: "In Stock",
    stockCount: 10,
    rating: 4.8,
    soldCount: 64,
    details: [
      "Silky matte-sheen satin fabric",
      "Adjustable wrap waist for custom fit",
      "Lined bodice for confident coverage",
    ],
    sku: "AE-WF-003",
  },
  {
    id: "prod-11",
    slug: "nordic-pampas-console-styling-kit",
    name: "Nordic Pampas & Gold Accent Console Kit",
    category: "Home Décor",
    price: 27500,
    compareAtPrice: 33000,
    shortDescription:
      "Curated dried pampas stems paired with a ribbed matte cream vessel for instant warmth.",
    description:
      "Effortlessly style your entryway or living room shelf with our curated dried pampas bouquet and sculptural ceramic vase.",
    images: ["/images/cat-decor.png"],
    stockStatus: "In Stock",
    stockCount: 15,
    rating: 4.9,
    soldCount: 91,
    details: [
      "Long-lasting naturally dried pampas stems",
      "Includes matte ceramic vase",
      "Zero maintenance required",
    ],
    sku: "AE-HD-002",
  },
  {
    id: "prod-12",
    slug: "hotel-collection-cotton-bedding-bundle",
    name: "Hotel Collection 4-Piece Cotton Sheet Set",
    category: "Home Essentials",
    price: 46000,
    compareAtPrice: 54000,
    shortDescription:
      "Crisp, breathable 400-thread-count cotton bedding in warm cream for restful Nigerian nights.",
    description:
      "Upgrade your bedroom with hotel-grade softness. Breathable, cool to the touch, and tailored with deep-pocket fitted sheets.",
    images: ["/images/cat-home.png"],
    sizes: ["6x6 (Queen)", "6x7 (King)"],
    colors: [
      { name: "Warm Cream", hex: "#FFF8F2" },
      { name: "Blush Pink", hex: "#F4D6D5" },
    ],
    stockStatus: "In Stock",
    stockCount: 8,
    rating: 4.9,
    soldCount: 118,
    details: [
      "Includes 1 duvet cover, 1 fitted sheet, 2 pillowcases",
      "100% breathable combed cotton",
      "Deep 16-inch mattress pockets",
    ],
    sku: "AE-HE-002",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getFlashDeals(): Product[] {
  return PRODUCTS.filter((p) => p.isFlashDeal);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((p) => p.isNewArrival);
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller);
}
