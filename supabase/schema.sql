-- ================================
-- ICE CRYSTALS — Supabase Schema
-- ================================

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text NOT NULL,
  slug        text UNIQUE NOT NULL,
  image       text,
  created_at  timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text NOT NULL,
  slug        text UNIQUE NOT NULL,
  description text,
  price       numeric(10, 2) NOT NULL,
  images      text[] DEFAULT '{}',
  stock       integer DEFAULT 0,
  category    text DEFAULT 'cadenas',
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  active      boolean DEFAULT true,
  featured    boolean DEFAULT false,
  created_at  timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id                uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  product_names     text NOT NULL,
  total             numeric(10, 2) NOT NULL,
  mp_preference_id  text,
  mp_payment_id     text,
  status            text DEFAULT 'pending',
  created_at        timestamptz DEFAULT now()
);

-- ================================
-- Row Level Security
-- ================================

ALTER TABLE products   ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders     ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Categories: anyone can read
CREATE POLICY "Public read categories"
  ON categories FOR SELECT
  USING (true);

-- Categories: authenticated users (admin) can do everything
CREATE POLICY "Admin full access categories"
  ON categories FOR ALL
  USING (auth.role() = 'authenticated');

-- Products: anyone can read active products
CREATE POLICY "Public read active products"
  ON products FOR SELECT
  USING (active = true);

-- Products: authenticated users (admin) can do everything
CREATE POLICY "Admin full access products"
  ON products FOR ALL
  USING (auth.role() = 'authenticated');

-- Orders: only authenticated users can read/write
CREATE POLICY "Admin full access orders"
  ON orders FOR ALL
  USING (auth.role() = 'authenticated');

-- Orders: allow insert from server (service role bypasses RLS)
-- The API route uses service role key so this is handled automatically.

-- ================================
-- Storage bucket
-- ================================
-- Create a public bucket called "product-images" in the Supabase dashboard.
-- Storage → New bucket → Name: "product-images" → Public: ON
-- Then add this policy for uploads (authenticated users only):
--
-- Policy name: "Authenticated users can upload"
-- Allowed operation: INSERT
-- Target roles: authenticated
-- USING expression: (auth.role() = 'authenticated')
