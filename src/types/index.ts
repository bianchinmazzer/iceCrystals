export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  images: string[];
  stock: number;
  category: string;
  category_id: string | null;
  active: boolean;
  featured: boolean;
  created_at: string;
}

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  product_id: string | null;
  product_names: string;
  total: number;
  mp_preference_id: string | null;
  mp_payment_id: string | null;
  status: "pending" | "approved" | "rejected" | "in_process";
  created_at: string;
}
