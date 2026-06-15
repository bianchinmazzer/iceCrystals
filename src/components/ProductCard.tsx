import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/formatters";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0] ?? null;

  return (
    <Link href={`/tienda/${product.slug}`} className="group block">
      {/* Imagen */}
      <div
        className="ice-hover relative aspect-square overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0c1422 0%, #070a12 100%)",
          border: "1px solid rgba(125,211,252,0.1)",
        }}
      >
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-gothic text-5xl" style={{ color: "rgba(255,255,255,0.06)" }}>
              IC
            </span>
          </div>
        )}

        {product.stock === 0 && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.65)" }}
          >
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/60">
              Sin stock
            </span>
          </div>
        )}

        {/* Hover overlay con "Ver producto" */}
        <div
          className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
        >
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-white">
            Ver producto →
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1.5">
        <h3 className="text-[14px] font-medium text-white leading-tight group-hover:text-sky-200 transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-[14px] font-light" style={{ color: "#7dd3fc" }}>
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
