export interface SampleOrder {
  id: string;
  customerName: string;
  location: string;
  itemsCount: number;
  subtotal: number;
  status: "Awaiting Dispatch Quote" | "Confirmed" | "Dispatched" | "Delivered";
  channel: "WhatsApp";
  date: string;
}

export interface SampleCustomer {
  id: string;
  name: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  lastOrder: string;
}

export interface SampleNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export const ADMIN_SAMPLE_KPI = {
  totalOrders: 148,
  monthlyRevenue: 4820000,
  activeCustomers: 94,
  lowStockItems: 2,
};

export const ADMIN_SAMPLE_ORDERS: SampleOrder[] = [
  {
    id: "AE-DEMO-1048",
    customerName: "Chidinma Okafor",
    location: "Lekki Phase 1, Lagos",
    itemsCount: 2,
    subtotal: 81000,
    status: "Awaiting Dispatch Quote",
    channel: "WhatsApp",
    date: "Today, 1:45 PM",
  },
  {
    id: "AE-DEMO-1047",
    customerName: "Amina Bello",
    location: "Wuse II, Abuja",
    itemsCount: 3,
    subtotal: 103500,
    status: "Confirmed",
    channel: "WhatsApp",
    date: "Today, 11:20 AM",
  },
  {
    id: "AE-DEMO-1046",
    customerName: "Toluwanimi Adeyemi",
    location: "Bodija, Ibadan",
    itemsCount: 1,
    subtotal: 42000,
    status: "Dispatched",
    channel: "WhatsApp",
    date: "Yesterday, 4:10 PM",
  },
  {
    id: "AE-DEMO-1045",
    customerName: "Zainab Musa",
    location: "GRA, Port Harcourt",
    itemsCount: 2,
    subtotal: 73500,
    status: "Delivered",
    channel: "WhatsApp",
    date: "2 days ago",
  },
];

export const ADMIN_SAMPLE_CUSTOMERS: SampleCustomer[] = [
  {
    id: "CUST-01",
    name: "Chidinma Okafor",
    phone: "+234 803 *** 4192",
    city: "Lagos",
    ordersCount: 4,
    totalSpent: 215000,
    lastOrder: "Today",
  },
  {
    id: "CUST-02",
    name: "Amina Bello",
    phone: "+234 809 *** 7710",
    city: "Abuja",
    ordersCount: 3,
    totalSpent: 178500,
    lastOrder: "Today",
  },
  {
    id: "CUST-03",
    name: "Toluwanimi Adeyemi",
    phone: "+234 812 *** 3308",
    city: "Ibadan",
    ordersCount: 2,
    totalSpent: 66000,
    lastOrder: "Yesterday",
  },
  {
    id: "CUST-04",
    name: "Zainab Musa",
    phone: "+234 706 *** 9041",
    city: "Port Harcourt",
    ordersCount: 5,
    totalSpent: 312000,
    lastOrder: "2 days ago",
  },
];

export const ADMIN_SAMPLE_NOTIFICATIONS: SampleNotification[] = [
  {
    id: "notif-1",
    title: "New WhatsApp Order Inquiry (Sample)",
    detail: "Chidinma Okafor requested dispatch quote for Lekki Phase 1.",
    time: "12 mins ago",
    unread: true,
  },
  {
    id: "notif-2",
    title: "Low Stock Alert (Sample)",
    detail: "Adunni's Signature Luxury Gift Box has 3 units remaining.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Dispatch Rider Assigned (Sample)",
    detail: "Order AE-DEMO-1046 handed over to dispatch partner.",
    time: "Yesterday",
    unread: false,
  },
];

export const ADMIN_SAMPLE_SALES_BY_CATEGORY = [
  { category: "Women's Fashion", revenue: 1680000, percentage: 35 },
  { category: "Accessories & Gifts", revenue: 1060000, percentage: 22 },
  { category: "Home Décor", revenue: 770000, percentage: 16 },
  { category: "Home Essentials", revenue: 580000, percentage: 12 },
  { category: "Kids' Essentials", revenue: 430000, percentage: 9 },
  { category: "Lifestyle Products", revenue: 300000, percentage: 6 },
];

export const ADMIN_SAMPLE_BANNERS = [
  {
    id: "ban-1",
    title: "New Season Luxury Kaftans & Gift Boxes",
    placement: "Home Hero",
    active: true,
  },
  {
    id: "ban-2",
    title: "Join Our WhatsApp VIP Community for First-Access Drops",
    placement: "Announcement Bar",
    active: true,
  },
  {
    id: "ban-3",
    title: "Curated Gift Hampers — Custom Notes Available",
    placement: "Home Mid-Page Promo",
    active: true,
  },
];
