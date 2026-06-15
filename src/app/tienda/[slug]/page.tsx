import { notFound } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/formatters";
import type { Product } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*, categories(name, slug)")
    .eq("slug", slug)
    .eq("active", true)
    .single();

  if (!product) notFound();
  const p = product as Product & { categories: { name: string; slug: string } | null };
  const categoryName = p.categories?.name ?? p.category;

  return (
    <>
      <Header />
      <main style={{ paddingTop: "64px" }}>
        <div className="max-w-6xl mx-auto px-6 py-16">

          {/* Breadcrumb */}
          <nav className="mb-10">
            <span className="text-[11px] font-medium tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>
              Tienda / {p.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

            {/* Imágenes */}
            <div className="space-y-3">
              <div className="relative aspect-square overflow-hidden" style={{ background: "#0d0d0d" }}>
                {p.images?.[0] ? (
                  <Image src={p.images[0]} alt={p.name} fill className="object-cover" priority />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-gothic text-7xl" style={{ color: "rgba(255,255,255,0.06)" }}>IC</span>
                  </div>
                )}
              </div>
              {p.images && p.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {p.images.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden" style={{ background: "#0d0d0d" }}>
                      <Image src={img} alt={`${p.name} ${i + 2}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-start pt-2 space-y-8">

              {/* Categoría + nombre */}
              <div className="space-y-3">
                <p className="text-[11px] font-medium tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
                  {categoryName}
                </p>
                <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white leading-tight">
                  {p.name}
                </h1>
                <p className="text-2xl font-light" style={{ color: "#7dd3fc" }}>
                  {formatPrice(p.price)}
                </p>
              </div>

              {/* Descripción */}
              {p.description && (
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "28px" }}>
                  <p className="text-[14px] leading-relaxed font-light" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {p.description}
                  </p>
                </div>
              )}

              {/* Stock warning */}
              {p.stock > 0 && p.stock <= 5 && (
                <p className="text-[12px] font-medium tracking-widest uppercase" style={{ color: "#fbbf24" }}>
                  ⚡ Últimas {p.stock} unidades
                </p>
              )}

              {/* Botones */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "28px" }} className="space-y-3">
                <AddToCartButton product={p} />
                <a
                  href={`https://wa.me/4917622738005?text=${encodeURIComponent(`Hola! Me interesa la ${p.name}. ¿Podés darme más información?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-colors hover:text-white"
                  style={{ border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)" }}
                >
                  Consultar por WhatsApp
                </a>
              </div>

              {/* Info adicional */}
              <div className="space-y-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "20px" }}>
                {[
                  "Envío coordinado por WhatsApp",
                  "Pago seguro con Mercado Pago",
                  "Stock confirmado antes del envío",
                ].map((txt) => (
                  <div key={txt} className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full" style={{ background: "#7dd3fc" }} />
                    <span className="text-[12px] font-light" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {txt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
