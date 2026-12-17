-- Adunni's Essentials & Fashion — Phase Two Supabase PostgreSQL Schema
-- Run this in Supabase SQL Editor when connecting your production database.

create table if not exists products (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  price integer not null,
  compare_at_price integer,
  short_description text not null default '',
  description text not null default '',
  images text[] not null default '{}',
  sizes text[],
  colors jsonb,
  stock_status text not null default 'In Stock',
  stock_count integer not null default 10,
  is_featured boolean default false,
  is_new_arrival boolean default false,
  is_best_seller boolean default false,
  is_flash_deal boolean default false,
  rating numeric(2,1) default 4.9,
  sold_count integer default 0,
  details text[] default '{}',
  sku text unique not null,
  created_at timestamptz default now()
);

create table if not exists customers (
  id text primary key,
  full_name text not null,
  phone text not null,
  email text,
  state text not null,
  city text not null,
  address text not null,
  landmark text,
  orders_count integer default 1,
  total_spent integer default 0,
  opted_in_alerts boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists orders (
  id text primary key,
  customer_id text references customers(id),
  customer_name text not null,
  phone text not null,
  email text,
  state text not null,
  city text not null,
  address text not null,
  landmark text,
  instructions text,
  items jsonb not null,
  subtotal integer not null,
  delivery_fee integer,
  status text not null default 'New',
  created_at timestamptz default now()
);

create table if not exists subscribers (
  id text primary key,
  email text,
  phone text,
  channel text not null default 'email',
  created_at timestamptz default now()
);

create table if not exists promo_campaigns (
  id text primary key,
  title text not null,
  message text not null,
  channel text not null,
  audience_count integer not null default 0,
  status text not null default 'Sent',
  created_at timestamptz default now()
);

-- Create public Storage bucket for uploaded product photos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;
