import fs from "fs";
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

interface StoreDatabase {
  products: Product[];
  orders: StoredOrder[];
  customers: StoredCustomer[];
  subscribers: StoredSubscriber[];
  campaigns: PromoCampaign[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function ensureStore(): StoreDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreDatabase = {
      products: PRODUCTS,
      orders: [],
      customers: [],
      subscribers: [],
      campaigns: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, "utf-8");
  return JSON.parse(raw) as StoreDatabase;
}

export function readStore(): StoreDatabase {
  return ensureStore();
}

export function writeStore(db: StoreDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(db, null, 2), "utf-8");
}
