import fs from "fs";
import os from "os";
import path from "path";
import { PRODUCTS } from "@/data/products";
import { CartItem, Product } from "@/types";

export type OrderStatus =
  | "New"
  | "Dispatch Quoted"
  | "Confirmed"
  | "Dispatched"
  | "Delivered";

export interface StoredOrder {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  state: string;
  city: string;
  address: string;
  landmark: string;
  instructions?: string;
  items: CartItem[];
  subtotal: number;
  status: OrderStatus;
  createdAt: string;
}

export interface StoredCustomer {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  state: string;
  city: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderAt: string;
}

export interface StoredSubscriber {
  id: string;
  email?: string;
  phone?: string;
  channel: "email" | "whatsapp" | "both";
  createdAt: string;
}

export interface PromoCampaign {
  id: string;
  title: string;
  message: string;
  channel: "email" | "whatsapp" | "both";
  audienceCount: number;
  status: "Sent (Local Log)" | "Queued";
  createdAt: string;
}

export interface StoreLocation {
  id: string;
  label: string; // e.g. "Headquarters" | "Branch"
  title: string;
  address: string;
  state: string;
}

export const DEFAULT_LOCATIONS: StoreLocation[] = [
  {
    id: "loc-hq",
    label: "Headquarters",
    title: "Ogun State Headquarters (Mowe-Ibafo)",
    address:
      "2, Al-Hassan Close, Teribiya, Alafia Estate, Aseese Bus Stop, Mowe-Ibafo",
    state: "Ogun State",
  },
  {
    id: "loc-oou",
    label: "Branch",
    title: "Ago-Iwoye / OOU Campus Branch",
    address:
      "Mariam Awa Axis, Psalm 121 Transformer, Ago-Iwoye (Olabisi Onabanjo University — OOU)",
    state: "Ogun State",
  },
  {
    id: "loc-berger",
    label: "Branch",
    title: "Berger Branch",
    address: "Berger Axis, Lagos",
    state: "Lagos State",
  },
];

interface StoreDatabase {
  products: Product[];
  orders: StoredOrder[];
  customers: StoredCustomer[];
  subscribers: StoredSubscriber[];
  campaigns: PromoCampaign[];
  locations: StoreLocation[];
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "adunnis-data")
  : path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function ensureStore(): StoreDatabase {
  const fallback: StoreDatabase = {
    products: PRODUCTS,
    orders: [],
    customers: [],
    subscribers: [],
    campaigns: [],
    locations: DEFAULT_LOCATIONS,
  };
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), "utf-8");
      return fallback;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoreDatabase>;
    return {
      products: parsed.products ?? PRODUCTS,
      orders: parsed.orders ?? [],
      customers: parsed.customers ?? [],
      subscribers: parsed.subscribers ?? [],
      campaigns: parsed.campaigns ?? [],
      locations:
        Array.isArray(parsed.locations) && parsed.locations.length > 0
          ? parsed.locations
          : DEFAULT_LOCATIONS,
    };
  } catch {
    return fallback;
  }
}

export function readStore(): StoreDatabase {
  return ensureStore();
}

export function writeStore(db: StoreDatabase): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Ignore read-only filesystem errors in serverless environments
  }
}
