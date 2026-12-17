import { CategoryInfo, ProductCategory } from "@/types";

export const BRAND = {
  name: "Adunni's Essentials",
  tagline: "Your one-stop shop for everything beautiful & essential.",
  location: "Nigeria",
  whatsappNumber: "+2349015353198",
  whatsappUrl: "https://wa.me/2349015353198",
  tiktokUrl: "https://www.tiktok.com/@wealth98_",
  tiktokHandle: "@wealth98_",
  whatsappCommunityUrl:
    "https://chat.whatsapp.com/CnNdlYsEEv8AWwH5xBO0qa?mode=gi_t",
  logoPath: "/images/logo.jpg",
  colors: {
    blushPink: "#F4D6D5",
    dustyRose: "#DDAEAD",
    champagneGold: "#C6A064",
    warmCream: "#FFF8F2",
    white: "#FFFFFF",
    darkBrown: "#352521",
  },
  bankDetails: {
    bankName: "OPay",
    accountName: "Adigun Hiqmat Omobolaji",
    accountNumber: "9138695033",
  },
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    name: "Women's Fashion",
    slug: "womens-fashion",
    tagline: "Effortless elegance for every occasion",
    image: "/images/cat-fashion.png",
  },
  {
    name: "Kids' Essentials",
    slug: "kids-essentials",
    tagline: "Soft, stylish comfort for little ones",
    image: "/images/cat-kids.png",
  },
  {
    name: "Home Décor",
    slug: "home-decor",
    tagline: "Refined accents that elevate your space",
    image: "/images/cat-decor.png",
  },
  {
    name: "Home Essentials",
    slug: "home-essentials",
    tagline: "Everyday luxury for modern Nigerian homes",
    image: "/images/cat-home.png",
  },
  {
    name: "Lifestyle Products",
    slug: "lifestyle-products",
    tagline: "Thoughtful pieces for daily rituals",
    image: "/images/cat-lifestyle.png",
  },
  {
    name: "Accessories and Gifts",
    slug: "accessories-and-gifts",
    tagline: "Curated finishing touches & gift sets",
    image: "/images/cat-accessories.png",
  },
];

export const CATEGORY_NAMES: ProductCategory[] = CATEGORIES.map((c) => c.name);

export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT - Abuja",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
] as const;

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Chidinma O.",
    location: "Lekki, Lagos",
    category: "Women's Fashion",
    quote:
      "The silk kaftan I ordered arrived neatly packaged and the fabric feels genuinely luxurious. Ordering via WhatsApp was effortless and delivery was swift.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Amina B.",
    location: "Wuse II, Abuja",
    category: "Home Décor",
    quote:
      "I furnished my living room console with the ceramic vase set and gold candle holders from Adunni's Essentials. Every guest asks where I got them!",
    rating: 5,
  },
  {
    id: "t3",
    name: "Toluwanimi A.",
    location: "Bodija, Ibadan",
    category: "Kids' Essentials",
    quote:
      "Finally a store where I can shop for myself, my daughter, and my home in one place. The kids' linen sets are so soft and durable.",
    rating: 5,
  },
];
