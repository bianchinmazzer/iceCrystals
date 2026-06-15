"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart";
import Link from "next/link";

export function ClearCartAndWhatsApp() {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <Link
      href="/tienda"
      className="text-xs tracking-widest uppercase text-white/30 hover:text-white/60 transition-colors"
    >
      Seguir comprando
    </Link>
  );
}
