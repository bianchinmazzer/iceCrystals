"use client";

import { useCartStore } from "@/store/cart";
import type { Product } from "@/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCartStore();

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images?.[0] ?? "",
    });
  };

  if (product.stock === 0) {
    return (
      <button
        disabled
        className="w-full py-4 border border-white/10 text-white/30 text-sm font-medium tracking-widest uppercase cursor-not-allowed"
      >
        Sin Stock
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className="w-full py-4 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-sky-100 transition-colors active:scale-[0.99]"
    >
      Agregar al Carrito
    </button>
  );
}
