import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ProductCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Product } from "@/types";

export const revalidate = 60;

export default async function TiendaPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  return (
    <>
      <Header />
      <main style={{ paddingTop: "64px" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="mb-14">
            <p className="text-[11px] font-medium tracking-[0.35em] uppercase mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>
              Colección completa
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white">Tienda</h1>
          </div>

          {!products || products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-sm font-light tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>
                Próximamente nuevos productos
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
              {(products as Product[]).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
