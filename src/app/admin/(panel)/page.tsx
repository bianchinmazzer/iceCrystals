import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { DeleteProductButton } from "./DeleteProductButton";
import { formatPrice } from "@/lib/formatters";
import type { Product } from "@/types";

export const revalidate = 0;

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs tracking-widest uppercase text-white/30 mb-1">Gestión</p>
          <h1 className="text-2xl font-light tracking-wide">Productos</h1>
        </div>
        <Link
          href="/admin/productos/nuevo"
          className="px-6 py-2.5 bg-white text-black text-xs font-medium tracking-widest uppercase hover:bg-sky-100 transition-colors"
        >
          + Nuevo Producto
        </Link>
      </div>

      {!products || products.length === 0 ? (
        <div className="text-center py-24 border border-white/8">
          <p className="text-white/30 text-sm tracking-widest uppercase mb-4">
            No hay productos aún
          </p>
          <Link
            href="/admin/productos/nuevo"
            className="text-xs tracking-widest uppercase text-sky-400 hover:text-sky-300 transition-colors"
          >
            Crear el primero →
          </Link>
        </div>
      ) : (
        <div className="border border-white/8 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8 bg-[#0a0a0a]">
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">
                  Producto
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal hidden md:table-cell">
                  Precio
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal hidden md:table-cell">
                  Stock
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">
                  Estado
                </th>
                <th className="text-right px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(products as Product[]).map((product) => (
                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 bg-[#0d0d0d] flex-shrink-0 overflow-hidden">
                        {product.images?.[0] ? (
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white/10 text-xs font-gothic">IC</span>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-white/30">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className="text-sm text-sky-300">{formatPrice(product.price)}</span>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className={`text-sm ${product.stock === 0 ? "text-red-400/70" : "text-white/60"}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${product.active ? "bg-green-400" : "bg-white/20"}`} />
                      <span className="text-xs text-white/50">
                        {product.active ? "Activo" : "Oculto"}
                      </span>
                      {product.featured && (
                        <span className="text-xs text-sky-400/70 ml-1">★</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-4">
                      <Link
                        href={`/admin/productos/${product.id}`}
                        className="text-xs tracking-widest uppercase text-white/40 hover:text-white transition-colors"
                      >
                        Editar
                      </Link>
                      <DeleteProductButton id={product.id} name={product.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
