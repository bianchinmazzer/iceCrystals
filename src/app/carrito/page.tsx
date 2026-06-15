"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/formatters";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="mb-10">
            <p className="text-xs tracking-[0.4em] uppercase text-white/30 mb-2">Tu pedido</p>
            <h1 className="text-3xl font-light tracking-wider">Carrito</h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-24 space-y-6">
              <p className="text-white/30 text-sm tracking-widest uppercase">
                Tu carrito está vacío
              </p>
              <Link
                href="/tienda"
                className="inline-block px-8 py-3 border border-white/20 text-xs tracking-widest uppercase text-white/60 hover:border-white/50 hover:text-white transition-colors"
              >
                Ir a la tienda
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items */}
              <div className="divide-y divide-white/8">
                {items.map((item) => (
                  <div key={item.id} className="py-6 flex gap-6">
                    <div className="relative w-24 h-24 bg-[#0d0d0d] flex-shrink-0 overflow-hidden">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-gothic text-2xl text-white/10">IC</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-sm">{item.name}</h3>
                          <p className="text-sm text-sky-300 mt-1">{formatPrice(item.price)}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-white/25 hover:text-white/60 transition-colors text-xs tracking-widest uppercase"
                        >
                          Eliminar
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 border border-white/20 flex items-center justify-center text-sm hover:border-white/50 transition-colors"
                        >
                          −
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 border border-white/20 flex items-center justify-center text-sm hover:border-white/50 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="border-t border-white/8 pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/50 tracking-widest uppercase">Total</span>
                  <span className="text-xl font-light">{formatPrice(cartTotal)}</span>
                </div>
                <Link
                  href="/checkout"
                  className="block w-full py-4 bg-white text-black text-sm font-medium tracking-[0.2em] uppercase text-center hover:bg-sky-100 transition-colors"
                >
                  Proceder al Pago
                </Link>
                <Link
                  href="/tienda"
                  className="block text-center text-xs tracking-widest uppercase text-white/30 hover:text-white/60 transition-colors"
                >
                  Seguir comprando
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
