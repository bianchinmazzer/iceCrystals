"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart";

export function Header() {
  const count = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.openCart);

  return (
    <header
      className="fixed top-0 inset-x-0 z-40"
      style={{
        background: "linear-gradient(180deg, rgba(8,13,24,0.92) 0%, rgba(5,7,14,0.88) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(125,211,252,0.12)",
      }}
    >
      {/* Wrapper que centra (margin auto) */}
      <div className="mx-auto px-6" style={{ maxWidth: "1280px", width: "100%" }}>
        {/* Grid de 3 columnas */}
        <div
          className="h-16"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
          }}
        >
          {/* Izquierda */}
          <nav className="flex items-center gap-8">
            <Link
              href="/tienda"
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/55 hover:text-white transition-colors duration-200"
            >
              Tienda
            </Link>
            <Link
              href="/tienda"
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/55 hover:text-white transition-colors duration-200 hidden md:block"
            >
              Colección
            </Link>
          </nav>

          {/* Centro — Logo */}
          <Link href="/" className="flex items-center justify-center">
            <span className="font-gothic text-[26px] text-white whitespace-nowrap" style={{ letterSpacing: "0.04em" }}>
              Ice Crystals
            </span>
          </Link>

          {/* Derecha */}
          <div className="flex items-center justify-end gap-8">
            <a
              href="https://wa.me/4917622738005"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/55 hover:text-white transition-colors duration-200 hidden md:block"
            >
              Contacto
            </a>
            <button
              onClick={openCart}
              className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-white/55 hover:text-white transition-colors duration-200"
            >
              Carrito
              {count > 0 && (
                <span className="w-[18px] h-[18px] rounded-full bg-sky-400 text-black text-[9px] font-bold flex items-center justify-center leading-none">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
