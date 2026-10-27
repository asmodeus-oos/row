import { Client } from 'pg';

const connectionString = 'postgres://postgres.aobqxnqiyosbqnbojqkv:oGaQP9CsH9krA2QD@aws-1-us-east-1.pooler.supabase.com:5432/postgres';

const migrationSql = `
-- 1. RAWIYA CATEGORIES
CREATE TABLE IF NOT EXISTS public.rawiya_categories (
  id text PRIMARY KEY,
  name jsonb NOT NULL,
  icon text,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. RAWIYA BRANCHES
CREATE TABLE IF NOT EXISTS public.rawiya_branches (
  id text PRIMARY KEY,
  name jsonb NOT NULL,
  short_name jsonb,
  city jsonb NOT NULL,
  district jsonb NOT NULL,
  address jsonb NOT NULL,
  phone text NOT NULL,
  is_open boolean NOT NULL DEFAULT true,
  opening_hours text,
  features jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. RAWIYA MENU ITEMS
CREATE TABLE IF NOT EXISTS public.rawiya_menu_items (
  id text PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name jsonb NOT NULL,
  description jsonb NOT NULL,
  story jsonb NOT NULL,
  chef_notes jsonb,
  pairing_recommendation jsonb,
  origin jsonb,
  heritage_era jsonb,
  price numeric NOT NULL,
  category text NOT NULL,
  image text NOT NULL,
  calories int NOT NULL DEFAULT 0,
  nutrition jsonb,
  prep_time_minutes int NOT NULL DEFAULT 20,
  dietary text[] NOT NULL DEFAULT '{}',
  allergens text[] NOT NULL DEFAULT '{}',
  station text NOT NULL DEFAULT 'grill',
  is_available boolean NOT NULL DEFAULT true,
  is_chef_pick boolean NOT NULL DEFAULT false,
  rating numeric NOT NULL DEFAULT 4.9,
  review_count int NOT NULL DEFAULT 0,
  modifiers jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. RAWIYA ORDERS
CREATE TABLE IF NOT EXISTS public.rawiya_orders (
  id text PRIMARY KEY,
  order_no text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'placed',
  order_type text NOT NULL DEFAULT 'delivery',
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  subtotal numeric NOT NULL DEFAULT 0,
  delivery_fee numeric NOT NULL DEFAULT 0,
  vat_amount numeric NOT NULL DEFAULT 0,
  tip numeric NOT NULL DEFAULT 0,
  discount numeric NOT NULL DEFAULT 0,
  total numeric NOT NULL DEFAULT 0,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text,
  branch_id text NOT NULL,
  branch_name jsonb NOT NULL,
  estimated_minutes int NOT NULL DEFAULT 35,
  driver jsonb,
  payment_method text NOT NULL DEFAULT 'card',
  zatca_invoice_no text,
  zatca_qr_payload text,
  pickup_code text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. RAWIYA TABLE RESERVATIONS
CREATE TABLE IF NOT EXISTS public.rawiya_reservations (
  id text PRIMARY KEY,
  branch_id text NOT NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  guests_count int NOT NULL DEFAULT 2,
  date date NOT NULL,
  time_slot text NOT NULL,
  seating_area text NOT NULL DEFAULT 'indoor',
  status text NOT NULL DEFAULT 'confirmed',
  special_requests text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. RAWIYA INVENTORY
CREATE TABLE IF NOT EXISTS public.rawiya_inventory (
  id text PRIMARY KEY,
  name jsonb NOT NULL,
  sku text NOT NULL,
  category text NOT NULL,
  current_stock numeric NOT NULL DEFAULT 0,
  unit text NOT NULL DEFAULT 'kg',
  reorder_threshold numeric NOT NULL DEFAULT 10,
  cost_per_unit numeric NOT NULL DEFAULT 0,
  supplier text,
  associated_dish_ids text[] NOT NULL DEFAULT '{}',
  last_restocked timestamptz NOT NULL DEFAULT now()
);

-- 7. RAWIYA NEWSLETTER
CREATE TABLE IF NOT EXISTS public.rawiya_newsletter (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Enable Row Level Security (RLS)
ALTER TABLE public.rawiya_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rawiya_newsletter ENABLE ROW LEVEL SECURITY;

-- 9. Create Permissive Policies for Web Storefront
DROP POLICY IF EXISTS "Public can view categories" ON public.rawiya_categories;
CREATE POLICY "Public can view categories" ON public.rawiya_categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can view branches" ON public.rawiya_branches;
CREATE POLICY "Public can view branches" ON public.rawiya_branches FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can view menu items" ON public.rawiya_menu_items;
CREATE POLICY "Public can view menu items" ON public.rawiya_menu_items FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can view orders" ON public.rawiya_orders;
CREATE POLICY "Public can view orders" ON public.rawiya_orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can create orders" ON public.rawiya_orders;
CREATE POLICY "Public can create orders" ON public.rawiya_orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can update orders" ON public.rawiya_orders;
CREATE POLICY "Public can update orders" ON public.rawiya_orders FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Public can view reservations" ON public.rawiya_reservations;
CREATE POLICY "Public can view reservations" ON public.rawiya_reservations FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can create reservations" ON public.rawiya_reservations;
CREATE POLICY "Public can create reservations" ON public.rawiya_reservations FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can view inventory" ON public.rawiya_inventory;
CREATE POLICY "Public can view inventory" ON public.rawiya_inventory FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public can subscribe newsletter" ON public.rawiya_newsletter;
CREATE POLICY "Public can subscribe newsletter" ON public.rawiya_newsletter FOR INSERT WITH CHECK (true);
`;

async function runMigration() {
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('Connecting to Supabase PostgreSQL...');
    await client.connect();
    console.log('Running Rawiya schema migration...');
    await client.query(migrationSql);
    console.log('Migration completed successfully!');
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();
