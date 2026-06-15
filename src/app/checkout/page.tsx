"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/formatters";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CheckoutPage() {
  const { items, total } = useCartStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cartTotal = total();

  // Redirigir al carrito si está vacío (en un efecto, nunca durante el render)
  useEffect(() => {
    if (items.length === 0) {
      router.replace("/carrito");
    }
  }, [items.length, router]);

  if (items.length === 0) {
    return null;
  }

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al iniciar el pago");
      window.location.href = data.init_point;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 py-16">
          <div className="mb-10">
            <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-2">Paso final</p>
            <h1 className="text-3xl font-light tracking-wider">Checkout</h1>
          </div>

          {/* Order summary */}
          <div className="bg-[#0a0a0a] border border-white/8 p-6 space-y-4 mb-8">
            <h2 className="text-xs tracking-widest uppercase text-white/40">
              Resumen del pedido
            </h2>
            <div className="divide-y divide-white/5">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex justify-between text-sm">
                  <span className="text-white/70">
                    {item.name}{" "}
                    <span className="text-white/30">×{item.quantity}</span>
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex justify-between border-t border-white/8">
              <span className="text-xs tracking-widest uppercase text-white/40">Total</span>
              <span className="text-lg font-light">{formatPrice(cartTotal)}</span>
            </div>
          </div>

          {/* Info */}
          <div className="bg-white/3 border border-white/8 p-4 mb-8 space-y-1">
            <p className="text-xs text-white/50 leading-relaxed">
              Al continuar, serás redirigido a{" "}
              <span className="text-sky-300">Mercado Pago</span> para completar tu pago de forma
              segura. Una vez confirmado, te contactaremos por WhatsApp para coordinar el envío
              o la entrega.
            </p>
          </div>

          {error && (
            <p className="text-red-400 text-xs mb-4 tracking-wide">{error}</p>
          )}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full py-4 bg-white text-black text-sm font-medium tracking-[0.2em] uppercase hover:bg-sky-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Redirigiendo..." : "Pagar con Mercado Pago"}
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
