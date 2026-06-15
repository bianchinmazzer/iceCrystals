"use client";

import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/formatters";
import Image from "next/image";
import Link from "next/link";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50"
        style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
        onClick={closeCart}
      />

      <div
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-[380px] flex flex-col"
        style={{ background: "#0a0a0a", borderLeft: "1px solid rgba(255,255,255,0.07)" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
        >
          <h2 className="text-[13px] font-semibold tracking-[0.2em] uppercase text-white">
            Tu carrito
          </h2>
          <button
            onClick={closeCart}
            className="text-white/40 hover:text-white transition-colors text-2xl leading-none w-8 h-8 flex items-center justify-center"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <p className="text-sm font-light" style={{ color: "rgba(255,255,255,0.3)" }}>
                Tu carrito está vacío
              </p>
              <button
                onClick={closeCart}
                className="text-[11px] font-medium tracking-[0.2em] uppercase transition-colors hover:text-white"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Seguir comprando →
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-5"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div
                    className="relative w-[72px] h-[72px] flex-shrink-0 overflow-hidden"
                    style={{ background: "#111" }}
                  >
                    {item.image && (
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-white leading-tight">{item.name}</p>
                    <p className="text-[13px] font-light mt-1" style={{ color: "#7dd3fc" }}>
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-sm hover:text-white transition-colors"
                        style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}
                      >
                        −
                      </button>
                      <span className="text-[13px] text-white w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-sm hover:text-white transition-colors"
                        style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-[11px] tracking-widest uppercase transition-colors hover:text-white/70"
                        style={{ color: "rgba(255,255,255,0.25)" }}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-6 space-y-5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.5)" }}>
                Total
              </span>
              <span className="text-xl font-light text-white">{formatPrice(cartTotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full py-4 bg-white text-black text-[12px] font-semibold tracking-[0.2em] uppercase text-center hover:bg-sky-50 transition-colors"
            >
              Ir al Checkout →
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
